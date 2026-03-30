import SectionHeading from './SectionHeading';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Code2, MonitorPlay, Server, Layers } from 'lucide-react';

const skillsData = [
  {
    category: "Languages",
    icon: <Code2 size={24} />,
    items: ["Python", "C/C++", "SQL", "HTML5", "CSS3", "JavaScript", "TypeScript"]
  },
  {
    category: "Frameworks & Tech",
    icon: <MonitorPlay size={24} />,
    items: ["MERN", "MEAN", "React", "Next.js", "Vite", "React Spring", "Framer Motion", "Bootstrap", "SSR/CSR/SSG"]
  },
  {
    category: "DevOps & Data",
    icon: <Server size={24} />,
    items: ["Docker", "CI/CD pipelines", "MySQL", "DBMS"]
  },
  {
    category: "Other & Tools",
    icon: <Layers size={24} />,
    items: ["OOP", "Blockchain Basics", "Smart Contracts Understanding", "Adobe Illustrator", "Photoshop", "CorelDRAW"]
  }
];

export default function Skills() {
  const container = useRef(null);

  useGSAP(() => {
    gsap.fromTo('.skill-category',
      { opacity: 0, scale: 0.95, y: 40 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, { scope: container });

  return (
    <section id="skills" className="section-container" ref={container}>
      <SectionHeading title="My Capabilities" subtitle="SKILLS & EXPERTISE" />
      
      <div className="skills-container">
        {skillsData.map((skillGroup, index) => (
          <div key={index} className="skill-category">
            <h3 className="skill-category-title">
              {skillGroup.icon}
              {skillGroup.category}
            </h3>
            <div className="skill-list">
              {skillGroup.items.map((item, i) => (
                <span key={i} className="skill-badge">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
