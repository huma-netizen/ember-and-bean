import { lazy, Suspense, useEffect, useLayoutEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import OrderDrawer from './components/OrderDrawer';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import { scrollToTop } from './utils/scroll';
import Home from './pages/Home';

const Story = lazy(() => import('./pages/Story'));
const Menu = lazy(() => import('./pages/Menu'));
const Coffee = lazy(() => import('./pages/Coffee'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

gsap.registerPlugin(ScrollTrigger);

function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (reduceMotion) return undefined;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.09,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      syncTouch: false,
    });

    window.__ebLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      if (window.__ebLenis === lenis) window.__ebLenis = null;
    };
  }, []);

  return null;
}

function AppRoutes() {
  const location = useLocation();

  // location.key changes on every navigation, including a click on the link
  // for the page you are already on. Always open the next view at the top.
  useLayoutEffect(() => {
    scrollToTop();
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    return () => window.clearTimeout(timer);
  }, [location.key]);

  const handleExitComplete = () => {
    ScrollTrigger.refresh();
  };

  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={handleExitComplete}>
      <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/coffee" element={<Coffee />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SmoothScroll />
      <ScrollProgress />
      <Navbar />
      <AppRoutes />
      <Footer />
      <BackToTop />
      <OrderDrawer />
    </MotionConfig>
  );
}
