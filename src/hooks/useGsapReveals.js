import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Small, shared GSAP layer for each page:
 * - [data-line]     masked heading lines that rise into view
 * - [data-gsap]     soft fade and rise
 * - [data-parallax] subtle scroll-linked image drift
 * - [data-count]    number that counts up once in view
 */
export function useGsapReveals(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        gsap.set('[data-line], [data-gsap]', { clearProps: 'all' });
        return;
      }

      gsap.utils.toArray('[data-line]', root).forEach((line) => {
        gsap.fromTo(
          line,
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 1.05,
            ease: 'power4.out',
            scrollTrigger: { trigger: line, start: 'top 90%', once: true },
          },
        );
      });

      gsap.utils.toArray('[data-gsap]', root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        );
      });

      gsap.utils.toArray('[data-parallax]', root).forEach((el) => {
        const amount = Number(el.dataset.parallax || 7);
        const wrap = el.closest('[data-parallax-wrap]') || el;
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      });

      gsap.utils.toArray('[data-count]', root).forEach((el) => {
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const state = { value: 0 };
        gsap.to(state, {
          value: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(state.value)}${suffix}`;
          },
        });
      });
    }, root);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 450);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener('load', onLoad);
      ctx.revert();
    };
  }, [rootRef]);
}
