export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">

        <p className="hero-status">
          <span className="status-dot"></span>
          AVAILABLE FOR OPPORTUNITIES
        </p>

        <p className="hero-intro">HELLO, I'M</p>

        <h1>
          RAMA
          <br />
          <span>SUBRAHMANYAM</span>
          <br />
          GUTTULA
        </h1>

        <h2>
          CSE STUDENT <span>|</span> FULL STACK DEVELOPER
        </h2>

        <p className="hero-description">
          Passionate about building modern web applications,
          exploring Artificial Intelligence and creating
          innovative digital experiences.
        </p>

        <div className="hero-buttons">

          <a href="/resume.pdf" download className="hero-btn primary">
            ↓ Download Resume
          </a>

          <a
            href="https://github.com/devil2345674"
            target="_blank"
            rel="noreferrer"
            className="hero-btn secondary"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/rama-subrahmanyam-guttula-b96bb22b2"
            target="_blank"
            rel="noreferrer"
            className="hero-btn secondary"
          >
            LinkedIn ↗
          </a>

        </div>

        <a href="#portfolio" className="explore-link">
          EXPLORE PORTFOLIO ↓
        </a>

      </div>

      <div className="hero-decoration">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="orbit-core"></div>
        <span className="orbit-text">RAMA.exe</span>
      </div>

    </section>
  );
}