import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <strong>Yogesh Kumar</strong>
          <span>AI &amp; Machine Learning Engineer • Full Stack Developer</span>
        </div>

        <nav className="site-footer__links" aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="site-footer__social">
          <a
            href="https://github.com/yogeshkumar73"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/yogesh737930/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:yogeshkumar737930@gmail.com">Email</a>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>&copy; {new Date().getFullYear()} Yogesh Kumar. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;