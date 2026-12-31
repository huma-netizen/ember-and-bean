import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (value) => Math.min(1, Math.max(0, value));

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.2 },
  },
};

const riseVariants = {
  hidden: { y: 44, opacity: 0, filter: 'blur(10px)' },
  show: {
    y: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const copyRef = useRef(null);
  const railFillRef = useRef(null);
  const railNumRef = useRef(null);
  const hintRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduceMotion) return undefined;

    const video = videoRef.current;
    const target = { value: 0 };
    const current = { value: 0 };
    let duration = 0;
    let ready = false;

    const markReady = () => {
      if (!video) return;
      duration = Number.isFinite(video.duration) ? video.duration : 0;
      ready = duration > 0;
      if (ready) setVideoReady(true);
    };

    if (video) {
      if (video.readyState >= 1) markReady();
      video.addEventListener('loadedmetadata', markReady);
      video.addEventListener('loadeddata', markReady);
      video.addEventListener('error', () => setVideoFailed(true), { once: true });
      video.pause();
    }

    // If the film cannot load in a reasonable time, use the still poster.
    const failTimer = window.setTimeout(() => {
      if (!ready) setVideoFailed(true);
    }, 9000);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        target.value = self.progress;
      },
    });
    target.value = trigger.progress;

    const tick = () => {
      const goal = target.value;
      // Smooth the scrub so a fast flick of the wheel never jumps the film.
      current.value += (goal - current.value) * 0.12;
      if (Math.abs(goal - current.value) < 0.00025) current.value = goal;
      const p = current.value;

      // Text drifts up and fades as the story of the shot opens up.
      const fade = 1 - clamp01((p - 0.06) / 0.3);
      if (copyRef.current) {
        copyRef.current.style.opacity = fade.toFixed(3);
        copyRef.current.style.transform = `translate3d(0, ${(-64 * p).toFixed(2)}px, 0)`;
        copyRef.current.style.visibility = fade <= 0.001 ? 'hidden' : 'visible';
      }

      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      }
      if (railNumRef.current) {
        railNumRef.current.textContent = String(Math.round(p * 100)).padStart(2, '0');
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = (1 - clamp01(p * 6)).toFixed(3);
      }

      if (video && ready && duration > 0) {
        const time = clamp01(p) * (duration - 0.04);
        if (Math.abs(video.currentTime - time) > 0.006) {
          try {
            video.currentTime = time;
          } catch {
            // If seeking is blocked, the poster stays as a graceful fallback.
            setVideoFailed(true);
          }
        }
      }
    };

    gsap.ticker.add(tick);
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      gsap.ticker.remove(tick);
      trigger.kill();
      window.clearTimeout(failTimer);
      window.clearTimeout(refreshTimer);
      if (video) {
        video.removeEventListener('loadedmetadata', markReady);
        video.removeEventListener('loadeddata', markReady);
      }
    };
  }, [reduceMotion]);

  const showFallback = reduceMotion || videoFailed;

  return (
    <section
      ref={sectionRef}
      className={`hero ${showFallback ? 'hero--static' : ''}`}
      aria-labelledby="hero-title"
    >
      <div className="hero__sticky">
        <div className="hero__media" aria-hidden="true">
          <img
            className="hero__fallback"
            src="/images/hero-poster.webp"
            alt=""
            width="1600"
            height="864"
            fetchPriority="high"
            decoding="async"
          />
          {!showFallback && (
            <video
              ref={videoRef}
              className={`hero__video ${videoReady ? 'is-ready' : ''}`}
              poster="/images/hero-poster.webp"
              muted
              playsInline
              preload="auto"
              tabIndex={-1}
              disablePictureInPicture
              aria-hidden="true"
            >
              <source media="(max-width: 767px)" src="/video/hero-mobile.mp4" type="video/mp4" />
              <source src="/video/hero-desktop.mp4" type="video/mp4" />
            </video>
          )}
          <div className="hero__vignette" />
        </div>

        <div className="hero__overlay" aria-hidden="true" />

        <div ref={copyRef} className="hero__copy-wrap">
          <motion.div
            className="hero__content"
            variants={containerVariants}
            initial={reduceMotion ? false : 'hidden'}
            animate="show"
          >
            <motion.p className="hero__label" variants={riseVariants}>
              <span className="hero__label-line" aria-hidden="true" />
              Your daily dose of happiness
            </motion.p>

            <h1 id="hero-title" className="hero__title">
              <motion.span className="hero__line" variants={riseVariants}>
                Crafted with Passion.
              </motion.span>
              <motion.span className="hero__line hero__line--italic" variants={riseVariants}>
                Served with Love.
              </motion.span>
            </h1>

            <motion.p className="hero__desc" variants={riseVariants}>
              Discover the art of exceptional coffee. Freshly brewed, beautifully
              crafted, and made to make your day special.
            </motion.p>

            <motion.div className="hero__actions" variants={riseVariants}>
              <Link to="/menu" className="btn btn--cream btn--lg">
                Explore Menu
                <ArrowRight size={18} strokeWidth={1.7} aria-hidden="true" />
              </Link>
              <Link to="/story" className="btn btn--ghost btn--lg">
                Our Story
                <ArrowUpRight size={18} strokeWidth={1.7} aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {!showFallback && (
          <div className="hero__rail" aria-hidden="true">
            <span className="hero__rail-label">The pour</span>
            <span className="hero__rail-track">
              <span ref={railFillRef} className="hero__rail-fill" />
            </span>
            <span className="hero__rail-num">
              <span ref={railNumRef}>00</span>
            </span>
          </div>
        )}

        <div ref={hintRef} className="hero__hint" aria-hidden="true">
          <span>Scroll to explore</span>
          <span className="hero__hint-line" />
          <ArrowDown size={15} strokeWidth={1.6} />
        </div>
      </div>
    </section>
  );
}
