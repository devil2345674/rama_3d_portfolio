export default function Footer() {
  return (
    <footer className="portfolio-footer">

      <div className="footer-logo">
        RAMA<span>.exe</span>
      </div>

      <p>
        Designed & Developed by
        <strong> Rama Subrahmanyam Guttula</strong>
      </p>

      <div className="footer-links">
        <a href="#top">HOME</a>
        <a href="#portfolio">PORTFOLIO</a>
        <a href="mailto:ramguthula84@gmail.com">EMAIL</a>
      </div>

      <div className="footer-line"></div>

      <p className="copyright">
        © {new Date().getFullYear()} RAMA SUBRAHMANYAM GUTTULA.
        ALL RIGHTS RESERVED.
      </p>

      <span className="footer-status">
        ● SYSTEM ONLINE
      </span>

    </footer>
  );
}