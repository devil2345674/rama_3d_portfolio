const projects = [
  {
    number: "01",
    title: "URL SHORTENER",
    category: "BACKEND DEVELOPMENT",
    description:
      "A backend application that converts long URLs into shorter, shareable links with API functionality.",
    technologies: ["Node.js", "Express", "REST API"],
    github: "https://github.com/devil2345674",
    demo: "",
    icon: "🔗",
    color: "#ff174f",
  },
  {
    number: "02",
    title: "EVENTS PORTAL",
    category: "API DEVELOPMENT",
    description:
      "An event management application featuring admin authentication, backend APIs and event-related operations.",
    technologies: ["JavaScript", "REST API", "Postman"],
    github: "https://github.com/devil2345674",
    demo: "",
    icon: "⚡",
    color: "#ff003c",
  },
  {
    number: "03",
    title: "AIR QUALITY MONITOR",
    category: "FULL STACK DEVELOPMENT",
    description:
      "An environmental monitoring application concept for displaying air-quality information and visualizing environmental data.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/devil2345674",
    demo: "",
    icon: "🌍",
    color: "#00d9ff",
  },
  {
    number: "04",
    title: "3D CYBERPUNK PORTFOLIO",
    category: "3D WEB DEVELOPMENT",
    description:
      "An interactive personal portfolio featuring a futuristic 3D environment, neon lighting and immersive animations.",
    technologies: ["React", "Three.js", "R3F", "Vite"],
    github: "https://github.com/devil2345674",
    demo: "https://rama3dportfolio.vercel.app",
    icon: "🚀",
    color: "#ff174f",
  },
];

export default function Projects() {
  return (
    <section className="projects-section">

      <div className="projects-heading">
        <p className="projects-subtitle">
          MY CREATIVE WORK
        </p>

        <h1>
          PROJECT <span>ARCHIVE</span>
        </h1>

        <h3>
          Transforming ideas into digital experiences.
        </h3>
      </div>

      <div className="project-showcase">

        {projects.map((project) => (

          <article
            className="showcase-card"
            key={project.number}
            style={{
              "--project-color": project.color,
            }}
          >

            {/* PROJECT VISUAL */}

            <div className="project-visual">

              <span className="project-number">
                / {project.number}
              </span>

              <div className="project-glow"></div>

              <div className="project-icon">
                {project.icon}
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <div className="project-bottom-line"></div>

            </div>

            {/* PROJECT INFORMATION */}

            <div className="project-information">

              <h2>{project.title}</h2>

              <p>{project.description}</p>

              {/* TECHNOLOGIES */}

              <div className="technology-tags">

                {project.technologies.map((tech) => (
                  <span key={tech}>
                    {tech}
                  </span>
                ))}

              </div>

              {/* PROJECT BUTTONS */}

              <div className="project-actions">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="demo-button"
                  >
                    Live Demo ↗
                  </a>
                )}

              </div>

            </div>

          </article>

        ))}

      </div>

      <div className="projects-footer">

        <a
          href="https://github.com/devil2345674"
          target="_blank"
          rel="noopener noreferrer"
        >
          EXPLORE MORE ON GITHUB ↗
        </a>

      </div>

    </section>
  );
}