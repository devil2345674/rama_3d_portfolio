const sections = [
  'HOME',
  'PROJECTS',
  'ABOUT',
  'SKILLS',
  'CONTACT'
];

export default function Navigation() {
  return (
    <nav className="navigation">

      <a href="#home" className="brand">
        RAMA<span>.</span>
      </a>

      <div className="nav-links">
        {sections.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
          >
            {item}
          </a>
        ))}
      </div>

      <div className="social-icons">

        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          LinkedIn
        </a>

      </div>

    </nav>
  );
}