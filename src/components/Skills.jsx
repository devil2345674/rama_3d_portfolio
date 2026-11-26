const skillCategories = [
  {
    title: "PROGRAMMING LANGUAGES",
    skills: ["C", "Java", "Python", "JavaScript"],
  },
  {
    title: "WEB DEVELOPMENT",
    skills: ["HTML", "CSS", "React.js", "Node.js"],
  },
  {
    title: "TOOLS & TECHNOLOGIES",
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    title: "AREAS OF INTEREST",
    skills: ["Full Stack Development", "Artificial Intelligence", "Backend Development"],
  },
];

export default function Skills() {
  return (
    <section className="skills-section">

      <div className="skills-heading">
        <p>MY TECHNICAL EXPERTISE</p>
        <h1>SKILLS & <span>TECHNOLOGIES</span></h1>
        <h3>Technologies I'm learning and working with.</h3>
      </div>

      <div className="skills-category-grid">

        {skillCategories.map((category, index) => (
          <div className="skills-category-card" key={category.title}>

            <div className="skills-card-number">
              0{index + 1}
            </div>

            <h2>{category.title}</h2>

            <div className="skills-list">
              {category.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}