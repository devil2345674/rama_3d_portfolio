const projects = [
  {
    number: "01",
    title: "URL SHORTENER",
    category: "BACKEND DEVELOPMENT",
    description:
      "A backend application that converts long URLs into shorter, shareable links.",
    technologies: ["Node.js", "Express", "API"],
    github: "https://github.com/YOUR_GITHUB_USERNAME",
    demo: "",
    icon: "🔗",
  },
  {
    number: "02",
    title: "EVENTS PORTAL",
    category: "API DEVELOPMENT",
    description:
      "An event management application with admin login and API integration.",
    technologies: ["JavaScript", "REST API", "Postman"],
    github: "https://github.com/YOUR_GITHUB_USERNAME",
    demo: "",
    icon: "⚡",
  },
  {
    number: "03",
    title: "AIR QUALITY MONITOR",
    category: "FULL STACK DEVELOPMENT",
    description:
      "A web application concept for displaying air-quality information and visualizing environmental data.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/YOUR_GITHUB_USERNAME",
    demo: "",
    icon: "🌍",
  },
];

export default function Projects() {
  return (
    <section className="projects-section">

      <div className="projects-heading">
        <p>MY CREATIVE WORK</p>
        <h1>PROJECT <span>ARCHIVE</span></h1>
        <h3>Some things I've built and explored.</h3>
      </div>

      <div className="project-showcase">

        {projects.map((project) => (
          <article className="showcase-card" key={project.number}>

            <div className="project-visual">
              <span className="project-number">
                {project.number}
              </span>

              <div className="project-icon">
                {project.icon}
              </div>

              <span className="project-category">
                {project.category}
              </span>
            </div>

            <div className="project-information">

              <h2>{project.title}</h2>

              <p>{project.description}</p>

              <div className="technology-tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-actions">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}

              </div>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}