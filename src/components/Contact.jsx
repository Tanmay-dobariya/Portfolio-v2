import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Mail, MapPin } from "lucide-react";

const GithubIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".contact-content",
        { opacity: 0, scale: 0.95, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        },
      );
    },
    { scope: container },
  );

  return (
    <footer id="contact" style={{ background: "var(--bg-secondary)" }}>
      <section className="contact-wrapper" ref={container}>
        <div className="contact-content">
          <h2 className="contact-title">Let's Build Together</h2>
          <p className="contact-text">
            I am always open to discussing new engineering challenges, creative
            ideas or opportunities to be part of your next major product. Let's
            connect and create something impactful.
          </p>

          <div className="contact-links">
            <a href="mailto:dobariyatanmay@gmail.com" className="contact-item">
              <Mail size={20} />
              dobariyatanmay@gmail.com
            </a>
            <div className="contact-item">
              <MapPin size={20} />
              Ahmedabad, India
            </div>

            {/* Placeholders for social links */}
            <a
              href="https://github.com/Tanmay-dobariya"
              className="contact-item"
              aria-label="GitHub Profile"
            >
              <GithubIcon />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/tanmay-dobariya-8450a3253/"
              className="contact-item"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon />
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <div className="footer">
        &copy; {new Date().getFullYear()} Tanmay Dobariya. Built with React &
        GSAP.
      </div>
    </footer>
  );
}
