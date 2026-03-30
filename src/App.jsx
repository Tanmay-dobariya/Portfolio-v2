import { useEffect, useRef, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { applyPerformanceProfile, getPerformanceProfile } from './utils/performance';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const lenisRef = useRef(null);
  const [performanceProfile, setPerformanceProfile] = useState(() => getPerformanceProfile());

  useEffect(() => {
    const updateProfile = () => {
      setPerformanceProfile(getPerformanceProfile());
    };

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    updateProfile();
    window.addEventListener('resize', updateProfile, { passive: true });
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', updateProfile);
    } else {
      motionQuery.addListener(updateProfile);
    }

    return () => {
      window.removeEventListener('resize', updateProfile);
      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', updateProfile);
      } else {
        motionQuery.removeListener(updateProfile);
      }
    };
  }, []);

  useEffect(() => {
    applyPerformanceProfile(performanceProfile);

    return () => {
      delete document.documentElement.dataset.performance;
    };
  }, [performanceProfile]);

  useEffect(() => {
    if (!performanceProfile.smoothScroll) {
      lenisRef.current = null;
      ScrollTrigger.update();
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });
    
    lenisRef.current = lenis;

    // Sync GSAP ScrollTrigger with Lenis
    const updateScrollTrigger = () => ScrollTrigger.update();
    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    lenis.on('scroll', updateScrollTrigger);
    gsap.ticker.add(updateLenis);

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off?.('scroll', updateScrollTrigger);
      lenis.destroy();
      gsap.ticker.remove(updateLenis);
    };
  }, [performanceProfile.smoothScroll]);

  return (
    <div className="app-container">
      <Navbar />
      <Hero />
      <div style={{ position: 'relative', zIndex: 10, background: 'var(--bg-primary)' }}>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </div>
  );
}

export default App;
