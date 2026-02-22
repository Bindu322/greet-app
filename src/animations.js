/**
 * Three background animations: confetti, party popper, glowing burst.
 * Only one runs per trigger; previous animation is cleared before starting.
 */

const ANIMATION_DURATION_MS = 2500;
const CONFETTI_COUNT = 80;
const PARTY_POPPER_COUNT = 30;
const COLORS = ['#7c5cff', '#ff6b9d', '#ffd93d', '#6bcb77', '#4d96ff', '#ff922b'];

let activeTimeoutId = null;
let activeAnimationRoot = null;

/** Run Web Animations API or remove element (e.g. in test envs without animate). */
function runElementAnimation(piece, keyframes, options) {
  if (typeof piece.animate === 'function') {
    const anim = piece.animate(keyframes, options);
    if (anim) anim.onfinish = () => piece.remove();
    return;
  }
  piece.remove();
}

function getContainer() {
  let el = document.getElementById('animation-container');
  if (!el) {
    el = document.createElement('div');
    el.id = 'animation-container';
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = 'position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:1000;';
    document.body.appendChild(el);
  }
  return el;
}

function clearAnimation() {
  if (typeof document === 'undefined') return;
  if (activeTimeoutId) {
    clearTimeout(activeTimeoutId);
    activeTimeoutId = null;
  }
  const container = document.getElementById('animation-container');
  if (container) {
    container.innerHTML = '';
  }
  activeAnimationRoot = null;
}

function runConfetti() {
  clearAnimation();
  const container = getContainer();
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < CONFETTI_COUNT; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.top = '-20px';
    piece.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = piece.style.width;
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    fragment.appendChild(piece);

    const delay = Math.random() * 400;
    const duration = 2000 + Math.random() * 800;
    const xDrift = (Math.random() - 0.5) * 200;
    const endY = window.innerHeight + 50;

    requestAnimationFrame(() => {
      runElementAnimation(
        piece,
        [
          { transform: `translateY(0) translateX(0) rotate(0deg)`, opacity: 1 },
          {
            transform: `translateY(${endY}px) translateX(${xDrift}px) rotate(${720 + Math.random() * 360}deg)`,
            opacity: 0,
          },
        ],
        { duration, delay, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }
      );
    });
  }
  container.appendChild(fragment);

  activeTimeoutId = setTimeout(clearAnimation, ANIMATION_DURATION_MS);
}

function runPartyPopper() {
  clearAnimation();
  const container = getContainer();
  const fragment = document.createDocumentFragment();
  const emojis = ['🎉', '🎊', '✨', '🌟', '💫', '⭐', '🎈', '🎀'];

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < PARTY_POPPER_COUNT; i++) {
    const piece = document.createElement('div');
    piece.className = 'party-popper-piece';
    piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    piece.style.left = centerX + 'px';
    piece.style.top = centerY + 'px';
    piece.style.position = 'absolute';
    piece.style.transform = 'translate(-50%, -50%) scale(0)';
    fragment.appendChild(piece);

    const angle = (i / PARTY_POPPER_COUNT) * Math.PI * 2 + Math.random() * 0.5;
    const velocity = 150 + Math.random() * 200;
    const endX = Math.cos(angle) * velocity + (Math.random() - 0.5) * 100;
    const endY = Math.sin(angle) * velocity + (Math.random() - 0.5) * 100;

    requestAnimationFrame(() => {
      runElementAnimation(
        piece,
        [
          { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
          {
            transform: `translate(calc(-50% + ${endX}px), calc(-50% + ${endY}px)) scale(0.4)`,
            opacity: 0,
          },
        ],
        { duration: 1800 + Math.random() * 400, delay: Math.random() * 200, easing: 'ease-out' }
      );
    });
  }
  container.appendChild(fragment);

  activeTimeoutId = setTimeout(clearAnimation, ANIMATION_DURATION_MS);
}

function runGlowingBurst() {
  clearAnimation();
  const container = getContainer();
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  const rings = [1, 1.5, 2].map((scale, i) => {
    const ring = document.createElement('div');
    ring.className = 'glow-burst-circle';
    ring.style.left = centerX + 'px';
    ring.style.top = centerY + 'px';
    ring.style.width = '120px';
    ring.style.height = '120px';
    ring.style.marginLeft = '-60px';
    ring.style.marginTop = '-60px';
    ring.style.background = `radial-gradient(circle, ${COLORS[i % COLORS.length]}40 0%, transparent 70%)`;
    ring.style.animation = `glowPulse ${ANIMATION_DURATION_MS}ms ease-out ${i * 150}ms forwards`;
    return ring;
  });

  rings.forEach((r) => container.appendChild(r));
  activeTimeoutId = setTimeout(clearAnimation, ANIMATION_DURATION_MS);
}

const ANIMATIONS = [runConfetti, runPartyPopper, runGlowingBurst];

export function runRandomAnimation() {
  const idx = Math.floor(Math.random() * ANIMATIONS.length);
  ANIMATIONS[idx]();
}

export { clearAnimation, runConfetti, runPartyPopper, runGlowingBurst };
