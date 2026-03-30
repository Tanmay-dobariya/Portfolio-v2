import SectionHeading from './SectionHeading';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Briefcase } from 'lucide-react';

const experienceData = [
  {
    role: "Full Stack Developer",
    company: "Hornbook Technologies",
    date: "Oct 2023 - Present",
    location: "Ahmedabad, India",
    description: "Strong experience in designing, developing, deploying, and maintaining dynamic web applications, proficient in both frontend and backend technologies.",
    stack: "MERN Stack"
  },
  {
    role: "Web Development Intern",
    company: "Way to Code Technologies LLP",
    date: "Jan 2023 - Sep 2023",
    location: "Ahmedabad, India",
    description: "Learned and gained practical experience in full stack web development using the MERN ecosystem, contributing to professional workflows.",
    stack: "MERN Stack"
  }
];

export default function Experience() {
  const container = useRef(null);

  useGSAP(() => {
    const items = gsap.utils.toArray('.timeline-item');
    
    items.forEach((item, i) => {
      gsap.fromTo(item, 
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: i * 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }, { scope: container });

  return (
    <section id="experience" className="section-container" ref={container}>
      <SectionHeading title="Professional Journey" subtitle="EXPERIENCE" />
      
      <div className="timeline">
        {experienceData.map((job, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-date">{job.date}</span>
              <h3 className="timeline-title">{job.role}</h3>
              <div className="timeline-company">
                <Briefcase size={16} color="var(--accent-purple)" />
                {job.company} &bull; {job.location}
              </div>
              <p className="timeline-desc">{job.description}</p>
              <div className="project-tech" style={{ marginBottom: 0 }}>
                <span>{job.stack}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
