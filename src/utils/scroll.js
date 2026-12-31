/**
 * Scrolls the window back to the top.
 * Uses Lenis when it is active, so smooth scrolling stays in sync.
 * Pass { smooth: true } for a visible scroll, or leave it for an instant jump.
 */
export function scrollToTop({ smooth = false } = {}) {
  const lenis = window.__ebLenis;
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  const shouldSmooth = smooth && !reduceMotion;

  if (lenis) {
    lenis.scrollTo(
      0,
      shouldSmooth
        ? { duration: 1.1 }
        : { immediate: true, force: true },
    );
  }

  if (!shouldSmooth) {
    window.scrollTo(0, 0);
  } else if (!lenis) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
