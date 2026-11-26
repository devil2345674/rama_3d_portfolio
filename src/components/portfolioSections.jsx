import { useState } from "react";
import Projects from "./Projects";
import About from "./About";
import Skills from "./Skills";
import Contact from "./Contact";

const sections = {
  About: {
    title: "ABOUT ME",
    subtitle: "Who am I?",
    content:
      "I'm Rama Subrahmanyam Guttula, a Computer Science Engineering student passionate about Full Stack Development, Artificial Intelligence and modern web technologies.",
  },

  Skills: {
    title: "MY SKILLS",
    subtitle: "Technologies I work with",
    content: [
      "HTML & CSS",
      "JavaScript",
      "React.js",
      "Python",
      "Java",
      "C Programming",
      "Node.js",
      "Git & GitHub",
    ],
  },

  Projects: {
    title: "MY PROJECTS",
    subtitle: "Things I've been building",
    content: [
      {
        name: "URL Shortener",
        description: "A backend project that generates shortened URLs.",
        tech: "Backend Development",
      },
      {
        name: "Events Portal",
        description: "An event management project with admin login API.",
        tech: "API Development",
      },
      {
        name: "Air Quality Monitor",
        description: "A web project for displaying air quality information.",
        tech: "Web Development",
      },
    ],
  },

  Contact: {
    title: "CONTACT ME",
    subtitle: "Let's connect and build something amazing.",
    content: "Email: ramguthula84@gmail.com",
  },
};

export default function PortfolioSections() {
  const [activeSection, setActiveSection] = useState("About");

  const section = sections[activeSection];

  return (
    <div className="portfolio-interface">

      <div className="section-navigation">
        {Object.keys(sections).map((name) => (
          <button
            key={name}
            className={activeSection === name ? "active" : ""}
            onClick={() => {
  setActiveSection(name);

  window.dispatchEvent(
    new CustomEvent("portfolio-section-change", {
      detail: name,
    })
  );
}}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="portfolio-panel" key={activeSection}>
        <p className="panel-label">SYSTEM ACCESS // 0{Object.keys(sections).indexOf(activeSection) + 1}</p>

        <h1>{section.title}</h1>

        <h3>{section.subtitle}</h3>

        {activeSection === "About" && <About />}

        {activeSection === "Skills" && <Skills />}

        {activeSection === "Projects" && <Projects />}

        {activeSection === "Contact" && <Contact />}
      </div>

      <div className="interface-footer">
        RAMA.exe <span>● ONLINE</span>
      </div>

    </div>
  );
}