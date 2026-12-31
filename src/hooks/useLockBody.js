import { useEffect } from 'react';

/**
 * Locks page scrolling while a modal, drawer or mobile menu is open.
 * It also pauses Lenis so the wheel does not move the page behind it.
 */
export function useLockBody(locked = true) {
  useEffect(() => {
    if (!locked) return undefined;

    document.documentElement.classList.add('no-scroll');
    if (window.__ebLenis) window.__ebLenis.stop();

    return () => {
      document.documentElement.classList.remove('no-scroll');
      if (window.__ebLenis) window.__ebLenis.start();
    };
  }, [locked]);
}
