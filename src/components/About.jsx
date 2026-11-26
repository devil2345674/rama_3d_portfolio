const experiences = [
  {
    year: "2026",
    title: "Backend Development Intern",
    organization: "CodeAlpha",
    description:
      "Worked on backend development tasks, API development and application testing.",
  },
];

const education = [
  {
    year: "2024 – 2028",
    title: "B.Tech – Computer Science and Engineering",
    organization: "Pydah College of Engineering",
    description:
      "Building a strong foundation in programming, software development and computer science.",
  },
];

export default function About() {
  return (
    <section className="about-section">

      <div className="about-heading">
        <p>DISCOVER MY JOURNEY</p>
        <h1>ABOUT <span>ME</span></h1>
      </div>

      <div className="about-introduction">
        <div className="about-avatar">
          <div className="avatar-circle">
            RG
          </div>
          <span>DEVELOPER.exe</span>
        </div>

        <div className="about-text">
          <h2>Hello, I'm Rama!</h2>

          <p>
            I'm Rama Subrahmanyam Guttula, a Computer Science
            Engineering student interested in Full Stack
            Development and Artificial Intelligence.
          </p>

          <p>
            I enjoy exploring new technologies, developing
            practical projects and continuously improving
            my programming and problem-solving skills.
          </p>

          <p>
            My goal is to become a skilled software developer
            and create technology that solves real-world problems.
          </p>
        </div>
      </div>

      <div className="timeline-container">

        <div className="timeline-column">
          <h2>EDUCATION</h2>

          {education.map((item) => (
            <div className="timeline-item" key={item.title}>
              <span>{item.year}</span>
              <h3>{item.title}</h3>
              <h4>{item.organization}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div className="timeline-column">
          <h2>EXPERIENCE</h2>

          {experiences.map((item) => (
            <div className="timeline-item" key={item.title}>
              <span>{item.year}</span>
              <h3>{item.title}</h3>
              <h4>{item.organization}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}