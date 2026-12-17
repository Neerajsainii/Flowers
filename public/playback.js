const animation = document.querySelector('video');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!motionPreference.matches) {
  animation.play().catch(() => {});
}
