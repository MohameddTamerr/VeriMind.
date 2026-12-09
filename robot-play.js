'use strict';

const robotPlay = (() => {
  const button = document.getElementById('robotPlay');
  const assistant = document.getElementById('assistant');
  const turn = button.querySelector('.robot-turn');
  const hint = document.getElementById('robotPlayHint');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const labels = {
    en: {
      action: 'Spin robot',
      idle: 'Drag sideways or tap to spin',
      scared: 'Whoa, easy!',
      dizzy: 'I’m dizzy!',
    },
    ar: {
      action: 'لفّ الروبوت',
      idle: 'اسحب يمين أو شمال، أو دوس عشان تلفّه',
      scared: 'بالراحة عليّا!',
      dizzy: 'أنا دوخت!',
    },
  };
  const fullTurn = 360;
  const dragThreshold = 6;
  let drag;
  let suppressClick = false;
  let resetTimer;
  let gazeTimer;
  let gazeFrame;
  let pointerPosition;

  function renderLanguage() {
    const copy = labels[lang] || labels.en;
    button.setAttribute('aria-label', copy.action);
    hint.textContent = copy[button.dataset.reaction || 'idle'];
  }

  function react(reaction) {
    const next = voiceSettings.reactions ? reaction : '';
    if ((button.dataset.reaction || '') === next) return;
    if (next) {
      stopGaze();
      button.dataset.reaction = next;
    }
    else delete button.dataset.reaction;
    renderLanguage();
  }

  function turnTo(angle) {
    button.style.setProperty('--robot-angle', angle + 'deg');
  }

  function currentAngle() {
    const transform = getComputedStyle(turn).transform;
    if (transform === 'none') return 0;
    const matrix = new DOMMatrixReadOnly(transform);
    return Math.atan2(matrix.b, matrix.a) * 180 / Math.PI;
  }

  function recover() {
    clearTimeout(resetTimer);
    const reaction = button.dataset.reaction;
    resetTimer = setTimeout(() => react(''), reaction === 'dizzy' ? 1800 : 580);
  }

  function stopGaze() {
    clearTimeout(gazeTimer);
    if (gazeFrame !== undefined) cancelAnimationFrame(gazeFrame);
    gazeFrame = undefined;
    delete button.dataset.gazing;
  }

  function canFollowCursor() {
    return state === 'idle' && !drag && !button.dataset.reaction &&
      !assistant.hidden && voiceSettings.reactions && !reducedMotion.matches;
  }

  function updateGaze() {
    gazeFrame = undefined;
    if (!canFollowCursor()) {
      stopGaze();
      return;
    }
    const bounds = button.getBoundingClientRect();
    const x = (pointerPosition.x - bounds.left - bounds.width / 2) / (bounds.width / 2);
    const y = (pointerPosition.y - bounds.top - bounds.height / 2) / (bounds.height / 2);
    if (Math.hypot(x, y) > 2.3) {
      stopGaze();
      return;
    }
    const clamp = value => Math.max(-1, Math.min(1, value));
    button.style.setProperty('--gaze-x', clamp(x) * 6 + 'px');
    button.style.setProperty('--gaze-y', clamp(y) * 5 + 'px');
    button.style.setProperty('--gaze-yaw', clamp(x) * 11 + 'deg');
    button.style.setProperty('--gaze-pitch', clamp(y) * -8 + 'deg');
    button.dataset.gazing = '';
    clearTimeout(gazeTimer);
    gazeTimer = setTimeout(stopGaze, 900);
  }

  assistant.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !canFollowCursor()) return;
    pointerPosition = { x: event.clientX, y: event.clientY };
    if (gazeFrame === undefined) gazeFrame = requestAnimationFrame(updateGaze);
  });
  assistant.addEventListener('pointerleave', stopGaze);
  reducedMotion.addEventListener('change', stopGaze);

  button.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    clearTimeout(resetTimer);
    stopGaze();
    drag = {
      pointer: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      startAngle: currentAngle(),
      travel: 0,
    };
    button.setPointerCapture(event.pointerId);
  };

  button.onpointermove = event => {
    if (event.pointerId !== drag?.pointer) return;
    const offset = event.clientX - drag.startX;
    if (!suppressClick && Math.abs(offset) < dragThreshold) return;
    if (!suppressClick) {
      suppressClick = true;
      button.setAttribute('data-dragging', '');
    }
    const distance = Math.abs(event.clientX - drag.lastX);
    const speed = distance / Math.max(1, event.timeStamp - drag.lastTime);
    drag.travel += distance;
    drag.lastX = event.clientX;
    drag.lastTime = event.timeStamp;
    const angle = drag.startAngle + offset * 2.4;
    const rotation = Math.abs(offset * 2.4);
    turnTo(angle);
    if (drag.travel * 2.4 >= fullTurn * .87) react('dizzy');
    else if (rotation >= 60 || (rotation >= 18 && speed >= .8)) react('scared');
  };

  function finishDrag(event) {
    if (event.pointerId !== drag?.pointer) return;
    if (suppressClick) {
      const angle = drag.startAngle + (drag.lastX - drag.startX) * 2.4;
      button.removeAttribute('data-dragging');
      turnTo(Math.round(angle / fullTurn) * fullTurn);
    }
    drag = undefined;
    recover();
  }

  button.onpointerup = finishDrag;
  button.onpointercancel = finishDrag;
  button.onlostpointercapture = finishDrag;
  button.onclick = event => {
    if (event.detail && suppressClick) return;
    stopGaze();
    const angle = currentAngle();
    // Start at the rendered angle so a second tap can interrupt a spin cleanly.
    button.setAttribute('data-dragging', '');
    turnTo(angle);
    turn.getBoundingClientRect();
    button.removeAttribute('data-dragging');
    turnTo(fullTurn);
    react('dizzy');
    recover();
  };

  function reset() {
    stopGaze();
    clearTimeout(resetTimer);
    const pointer = drag?.pointer;
    drag = undefined;
    if (pointer !== undefined && button.hasPointerCapture(pointer)) {
      button.releasePointerCapture(pointer);
    }
    button.removeAttribute('data-dragging');
    turnTo(0);
    react('');
  }

  return { renderLanguage, reset, stopGaze };
})();
