import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function SectionHeading({ title, subtitle }) {
  const container = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(container.current, 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.fromTo(container.current, 
        { opacity: 0 },
        { opacity: 1, duration: 0.5, scrollTrigger: { trigger: container.current, start: 'top 85%' } }
      );
    });
  }, { scope: container });

  return (
    <div className="section-header" ref={container}>
      <div className="section-subtitle">{subtitle}</div>
      <h2 className="section-title">{title}</h2>
    </div>
  );
}
