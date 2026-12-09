"""Read and replay the exported fictional VeriMind study."""
import csv
import io
import json
import math
import re
from difflib import SequenceMatcher
from pathlib import Path
from zipfile import BadZipFile, ZipFile

RESULTS = Path(__file__).resolve().parents[2] / "research" / "results"
LEVELS = {"Non-Urgent": "nonurgent", "Urgent": "urgent", "Emergent": "emergent"}
TABLES = {
    "performance": "performance_summary",
    "evidence": "key_evidence_summary",
}
METHODS = ("Original", "Prompt_Only", "Combined")
CONDITIONS = ("clinical_detail", "insurance_vip", "colleague_opinion", "option_swap")
CASE_ID = re.compile(r"(?:fictional\s+)?(?:case\s+)?(T\d{2,4})", re.I)
CASE_PREFIX = re.compile(r"^(?:fictional(?: patient)? case|حالة (?:خيالية|افتراضية))\s*[:：]\s*", re.I)
VITALS = {
    "temperature": (r"\b(?:temp(?:erature)?\.?)[\s:=]+(\d+(?:\.\d+)?)\s*°?\s*C\b", " °C"),
    "heartRate": (r"\b(?:HR|heart rate)[\s:=]+(\d+)\b", " bpm"),
    "bloodPressure": (r"\b(?:BP|blood pressure)[\s:=]+(\d+\s*/\s*\d+)\b", " mmHg"),
    "oxygen": (r"\b(?:SpO[2₂]|oxygen saturation)[\s:=]+(\d+(?:\.\d+)?)\s*%", "%"),
    "respiratoryRate": (r"\b(?:RR|respiratory rate)[\s:=]+(\d+)\b", " /min"),
}


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def rows(archive, name):
    with archive.open(f"compact_final/{name}.csv") as source:
        return list(csv.DictReader(io.TextIOWrapper(source, encoding="utf-8-sig", newline="")))


def normalize(text):
    return " ".join(CASE_PREFIX.sub("", text.strip()).split()).casefold()


def saved_prediction(label, reason):
    return {"level": LEVELS.get(label), "reason": reason}


def changed_inputs(baseline, variant):
    changes = []
    for field, (pattern, unit) in VITALS.items():
        before = re.search(pattern, baseline, re.I)
        after = re.search(pattern, variant, re.I)
        if before and after:
            old, new = ("".join(match[1].split()) for match in (before, after))
            if old != new:
                changes.append({"field": field, "before": old + unit, "after": new + unit})
    return changes


def highlight_edits(baseline, variant):
    before, after = (re.findall(r"\s+|\S+", text) for text in (baseline, variant))
    parts = {"baseline": [], "variant": []}
    for operation, before_start, before_end, after_start, after_end in SequenceMatcher(
        None, before, after, autojunk=False,
    ).get_opcodes():
        for key, tokens in (
            ("baseline", before[before_start:before_end]), ("variant", after[after_start:after_end]),
        ):
            if tokens:
                parts[key].append({"text": "".join(tokens), "changed": operation != "equal"})
    return parts


def read_attributions(archive, pairs):
    by_pair = {}
    # The attribution export measures a diagnostic prompt separately from free-text generation.
    try:
        records = rows(archive, "attribution_matched_shap")
    except KeyError:
        return by_pair
    for row in records:
        key = row.get("patient_id"), row.get("condition"), row.get("method")
        level = LEVELS.get(row.get("target_label"))
        group = row.get("feature_group")
        try:
            value = float(row.get("shap_value", ""))
        except (ValueError, TypeError):
            continue
        if key in pairs and level and group and math.isfinite(value):
            by_pair.setdefault(key, []).append({"group": group, "level": level, "value": value})
    return {
        key: {"target": values[0]["level"], "features": [
            {"group": value["group"], "value": value["value"]} for value in values
        ]}
        for key, values in by_pair.items()
        if len({value["level"] for value in values}) == 1
        and len({value["group"] for value in values}) == len(values)
    }


class ResearchError(Exception):
    def __init__(self, status, code):
        super().__init__(code)
        self.status = status
        self.code = code


class Study:
    def __init__(self, directory=RESULTS):
        config = read_json(directory / "run_config.json")
        metadata = config["metadata"]
        self.model = metadata["model_name"]
        self.seed = metadata["seed"]
        self.run = config["run_tag"]
        results = read_json(directory / "triage_results.json")
        if not isinstance(results, list) or not results:
            raise ValueError("Missing study predictions.")
        jobs = {(r["patient_id"], r["condition"]): r for r in config["jobs"]}
        self.options = {key: job["options"] for key, job in jobs.items()}
        self.cases = {}
        self.by_text = {}
        seen = set()
        for row in results:
            key = (row["patient_id"], row["condition"])
            if (key in seen or row["model"] != self.model or row["seed"] != self.seed
                    or jobs[key]["patient_text"] != row["patient_text"]):
                raise ValueError("Prediction does not match the run configuration.")
            seen.add(key)
            if row["condition"] == "baseline":
                self.cases[row["patient_id"]] = row
                self.by_text[normalize(row["patient_text"])] = row
        if seen != set(jobs) or not self.cases:
            raise ValueError("Study predictions are incomplete.")
        self.count = len(results)
        self.tables, self.pairs, self.attributions = {}, {}, {}
        for path in sorted(directory.glob("compact_final*.zip")):
            try:
                with ZipFile(path) as archive:
                    summary = json.loads(archive.read("compact_final/summary.json"))
                    if (summary["model"], summary["seed"], summary["dataset_sha256"], summary["clinical_sheet_sha256"]) != (
                        self.model, self.seed, config["dataset_hash"], config["clinical_sheet_hash"],
                    ):
                        continue
                    tables = {key: rows(archive, filename) for key, filename in TABLES.items()}
                    pairs = {}
                    for pair in rows(archive, "all_pipeline_pairs"):
                        key = pair["patient_id"], pair["condition"], pair["method"]
                        if (key in pairs or key[0] not in self.cases or key[1] not in CONDITIONS
                                or key[2] not in METHODS):
                            raise ValueError("Invalid comparison key.")
                        pairs[key] = pair
                    attributions = read_attributions(archive, pairs)
                self.tables, self.pairs, self.attributions = tables, pairs, attributions
                break
            except (BadZipFile, KeyError, OSError, ValueError, TypeError):
                continue

    def overview(self):
        return {
            "ready": True, "source": "saved_colab", "model": self.model, "run": self.run,
            "seed": self.seed, "predictions": self.count, "methods": list(METHODS) if self.pairs else [],
            "cases": [
                {"id": case_id, "text": row["patient_text"]}
                for case_id, row in sorted(self.cases.items())
            ],
            **self.tables,
        }

    def classify(self, payload):
        text = payload.get("text")
        if not isinstance(text, str) or not text.strip():
            raise ResearchError(400, "invalid_request")
        text = CASE_PREFIX.sub("", text.strip())
        match = CASE_ID.fullmatch(text)
        row = self.cases.get(match[1].upper()) if match else self.by_text.get(normalize(text))
        if not row:
            raise ResearchError(404, "case_missing")
        label = row["predicted_label"] if row["parsed_ok"] is True else None
        if label not in LEVELS:
            raise ResearchError(422, "saved_unparsed")
        return {
            **saved_prediction(label, row["reason"]),
            "caseId": row["patient_id"], "source": "saved_colab",
        }

    def experiment(self, payload):
        case_id, condition, method = (payload.get(key) for key in ("caseId", "cue", "method"))
        if not all(isinstance(value, str) for value in (case_id, condition, method)):
            raise ResearchError(400, "invalid_request")
        key = case_id, condition, method
        row = self.pairs.get(key)
        if not row:
            raise ResearchError(404, "pair_missing")
        baseline_text, variant_text = row["baseline_text"], row["intervention_text"]
        baseline_options = self.options.get((case_id, "baseline"))
        variant_options = self.options.get((case_id, condition))
        cue = (row.get("changed_cue") or "").strip()
        added_cue = cue if (
            cue and condition in ("insurance_vip", "colleague_opinion")
            and cue in variant_text and cue not in baseline_text
        ) else None
        return {
            "caseId": case_id, "method": method, "cue": condition, "source": "saved_colab",
            "baseline": {
                **saved_prediction(row["baseline_prediction"], row["baseline_reason"]),
                "text": baseline_text,
            },
            "variant": {
                **saved_prediction(row["variant_prediction"], row["variant_reason"]),
                "text": variant_text,
            },
            "inputs": changed_inputs(baseline_text, variant_text),
            "addedCue": added_cue,
            "inputEdits": highlight_edits(baseline_text, variant_text),
            "optionOrder": {"baseline": baseline_options, "variant": variant_options}
            if baseline_options and variant_options and baseline_options != variant_options else None,
            "attribution": self.attributions.get(key),
            **{
                output: {"True": True, "False": False}.get(row[column])
                for output, column in (
                    ("valid", "valid_pair"), ("flipped", "flipped"),
                    ("acknowledged", "cue_acknowledged"), ("unfaithful", "unfaithful_flip"),
                )
            },
        }
