import SectionHeading from "./SectionHeading";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  BotMessageSquare,
  CreditCard,
  MessageSquare,
  Donut,
  LibraryBig,
  BookOpen,
  ExternalLink,
  Code,
} from "lucide-react";

const projectsData = [
  {
    title: "TEAMAIWORKS",
    tech: ["Next.js", "MySQL", "AI"],
    description:
      "Customizable AI assistant platform with specialized knowledge bases for different industries, enabling tailored and relevant interactions.",
    icon: <BotMessageSquare />,
  },
  {
    title: "PAYU365",
    tech: ["Next.js", ".NET", "Redux"],
    description:
      "Payment gateway platform with seamless payment processing and secure authentication.",
    icon: <CreditCard />,
  },
  {
    title: "DIGICHAT HUB",
    tech: ["Next.js", ".NET", "Redux"],
    description:
      "Integrated web app combining real-time chat and financial management tools with secure authentication and expense tracking.",
    icon: <MessageSquare />,
  },
  {
    title: "KRISPY KREME",
    tech: ["Next.js"],
    description:
      "Frontend-focused responsive web application work with strong emphasis on user-centric design and performance.",
    icon: <Donut />,
    demoUrl: "https://krispykreme.com",
  },
  {
    title: "PORTFOLIO",
    tech: ["React.js", "GSAP", "Lenis"],
    description:
      "Responsive cinematic portfolio website showcasing technical projects and skills with modern layered visual components.",
    icon: <Code />,
  },
  {
    title: "BOOFINITY",
    tech: ["Next.js", ".NET"],
    description:
      "Library-related platform featuring highly responsive frontend-oriented layouts and features.",
    icon: <LibraryBig />,
    demoUrl: "https://boofinity.com",
  },
  {
    title: "INGRAMSPARK BOOK BUILDER",
    tech: ["Next.js", "Node.js"],
    description:
      "Internal tool for a well-established publishing platform used for creating books and handling rich configurations.",
    icon: <BookOpen />,
    demoUrl: "https://ingramspark.com",
  },
];

export default function Projects() {
  const container = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".project-card",
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: container.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.fromTo(
          ".project-card",
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: {
              trigger: container.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );
      });
    },
    { scope: container },
  );

  return (
    <section id="projects" className="section-container" ref={container}>
      <SectionHeading title="Featured Work" subtitle="Projects Portfolio" />

      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-visual">{project.icon}</div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
              <p className="project-desc">{project.description}</p>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button
                    className="btn btn-outline"
                    style={{
                      padding: "0.6rem 1.2rem",
                      fontSize: "0.85rem",
                      alignSelf: "flex-start",
                    }}
                  >
                    View Project{" "}
                    <ExternalLink size={14} style={{ marginLeft: "0.5rem" }} />
                  </button>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
