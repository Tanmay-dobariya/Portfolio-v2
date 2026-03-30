import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';
import { getPerformanceProfile } from '../utils/performance';

import Moon from '../assets/Moon';
import MountainsDistant from '../assets/MountainsDistant';
import MountainsFar from '../assets/MountainsFar';
import MountainsBack from '../assets/MountainsBack';
import ForestBand from '../assets/ForestBand';
import MountainsMid from '../assets/MountainsMid';
import FoothillsBand from '../assets/FoothillsBand';
import MountainsFront from '../assets/MountainsFront';

export default function Hero() {
  const container = useRef(null);
  const textRef = useRef(null);
  
  const layerMoon = useRef(null);
  const layerDistant = useRef(null);
  const layerFar = useRef(null);
  const layerBack = useRef(null);
  const layerForest = useRef(null);
  const layerMid = useRef(null);
  const layerFoothills = useRef(null);
  const layerFront = useRef(null);

  const scrollToAbout = () => {
    const section = document.getElementById('about');
    if (!section) return;

    const y = section.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  useGSAP(() => {
    const performanceProfile = getPerformanceProfile();

    // Initial load animation
    const tl = gsap.timeline();
    
    tl.to('.hero-subtitle', { y: 0, opacity: 1, duration: 1, ease: 'power4.out' })
      .to('.hero-title', { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out' }, '-=0.8')
      .to('.hero-scroll-hint', { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, '-=0.45');

    // Reduce motion considerations & Parallax adjustments
    const mm = gsap.matchMedia();

    // Only apply complex parallax if user has no reduced motion preference
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      if (performanceProfile.lite) {
        gsap.to(textRef.current, {
          yPercent: 70,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: container.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          }
        });

        gsap.to(layerBack.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: container.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          }
        });

        gsap.to(layerMid.current, {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: container.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          }
        });

        gsap.to(layerFront.current, {
          yPercent: -11,
          ease: 'none',
          scrollTrigger: {
            trigger: container.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          }
        });

        return;
      }

      // Moon
      gsap.to(layerMoon.current, {
        yPercent: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Text drops MUCH faster than the mountains move up, causing the mountain to lap over it.
      gsap.to(textRef.current, {
        yPercent: 80, // Push it down further
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Layers shift back creating deep depth
      gsap.to(layerDistant.current, {
        yPercent: 26,
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      gsap.to(layerFar.current, {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      gsap.to(layerBack.current, {
        yPercent: 17,
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      gsap.to(layerForest.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      gsap.to(layerMid.current, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      gsap.to(layerFoothills.current, {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Front mountain slightly raises to aggressively swallow the text
      gsap.to(layerFront.current, {
        yPercent: -15, 
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    });

    // Mobile keeps fewer visible layers, but uses stronger speed separation for depth.
    mm.add("(prefers-reduced-motion: no-preference) and (max-width: 767px)", () => {
      gsap.to(layerMoon.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: { trigger: container.current, start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to(layerBack.current, {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: { trigger: container.current, start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to(layerMid.current, {
        yPercent: 11,
        ease: 'none',
        scrollTrigger: { trigger: container.current, start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to(layerFoothills.current, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: container.current, start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to(textRef.current, {
        yPercent: 48,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: container.current, start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to(layerFront.current, {
        yPercent: -9,
        ease: 'none',
        scrollTrigger: { trigger: container.current, start: 'top top', end: 'bottom top', scrub: true }
      });
    });

  }, { scope: container });

  return (
    <section className="hero-wrapper" ref={container} id="hero">
      <div className="parallax-layer layer-sky" />
      
      <div className="parallax-layer layer-moon" ref={layerMoon}>
        <Moon />
      </div>

      <div className="parallax-layer layer-distant" ref={layerDistant}>
        <MountainsDistant />
      </div>

      <div className="parallax-layer layer-far" ref={layerFar}>
        <MountainsFar />
      </div>

      <div className="parallax-layer layer-back" ref={layerBack}>
        <MountainsBack />
      </div>

      <div className="parallax-layer layer-forest" ref={layerForest}>
        <ForestBand />
      </div>

      <div className="parallax-layer layer-mid" ref={layerMid}>
        <MountainsMid />
      </div>

      <div className="parallax-layer layer-foothills" ref={layerFoothills}>
        <FoothillsBand />
      </div>

      <div className="hero-content" ref={textRef}>
        <span className="hero-subtitle">Hello, I'm</span>
        <h1 className="hero-title">Tanmay Dobariya</h1>
      </div>

      <button
        type="button"
        className="hero-scroll-hint"
        onClick={scrollToAbout}
        aria-label="Scroll down to About section"
      >
        <span className="hero-scroll-label">Scroll Down</span>
        <span className="hero-scroll-indicator" aria-hidden="true">
          <span className="hero-scroll-dot" />
        </span>
        <ChevronDown size={18} strokeWidth={1.8} aria-hidden="true" />
      </button>

      <div className="parallax-layer layer-front" ref={layerFront}>
        <MountainsFront />
      </div>
    </section>
  );
}
