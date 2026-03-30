import SectionHeading from './SectionHeading';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function About() {
  const container = useRef(null);

  useGSAP(() => {
    gsap.fromTo('.about-text p', 
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container.current,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, { scope: container });

  return (
    <section id="about" className="section-container" ref={container}>
      <SectionHeading title="About Me" subtitle="INTRODUCTION" />
      
      <div className="about-grid">
        <div className="about-text">
          <p>
            I am a <span className="about-highlight">Full Stack Developer</span> based in Ahmedabad, India. 
            I design, build, deploy, and maintain modern web applications with a strong focus on frontend experience, product usability, and full-stack execution.
          </p>
          <p>
            With a background in building dynamic, product-oriented solutions, I always strive to merge aesthetic design with robust engineering. Whether I'm building interactive interfaces or architecting secure backend APIs, my goal is to deliver performant web experiences that leave a lasting impact.
          </p>
          <p>
            I have an ongoing interest in <span className="about-highlight">AI-driven products</span> and continuously exploring new modern web technologies to push the boundaries of what browsers can do.
          </p>
        </div>
        
        <div className="about-visual">
          {/* A clean geometric accent shape to fit the theme instead of a generic placeholder image */}
          <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '400px', opacity: 0.8 }}>
            <defs>
              <linearGradient id="aboutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#BD93F9" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#8BE9FD" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <circle cx="200" cy="200" r="150" fill="url(#aboutGrad)" />
            <path d="M150 150 L250 150 L250 250 L150 250 Z" fill="none" stroke="#FF79C6" strokeWidth="2" opacity="0.5" transform="rotate(45 200 200)" />
            <circle cx="200" cy="200" r="100" fill="none" stroke="#50FA7B" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
