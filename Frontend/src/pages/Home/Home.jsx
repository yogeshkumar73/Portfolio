import { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import ProjectRotator from "./ProjectRotator";
import profile from "../../assets/profile.png";
import {
  BLOGS,
  EDUCATION_ITEMS,
  EXPERIENCE_AI_SKILLS,
  EXPERIENCE_PROJECTS,
  EXPERIENCE_TECH,
  FEATURED_LIVE_PROJECTS,
  HERO_STATS,
  JOURNEY_ITEMS,
  PROJECTS,
  SOFT_SKILLS,
  TECHNICAL_SKILLS,
} from "../../data/portfolioData";
import "./Home.css";

function Home({ initialSection }) {
  const [skillTab, setSkillTab] = useState("technical");
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);

  useEffect(() => {
    if (initialSection) {
      const el = document.getElementById(initialSection);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 60);
      }
    }
  }, [initialSection]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setSelectedBlog(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const visibleSkills =
    skillTab === "technical"
      ? TECHNICAL_SKILLS
      : skillTab === "soft"
        ? SOFT_SKILLS
        : [...TECHNICAL_SKILLS, ...SOFT_SKILLS];

  return (
    <main className="spa-main">
      {/* ================= HERO ================= */}
      <section id="home" className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <ProjectRotator />

            <p className="hero-greeting">Hello, I&apos;m</p>

            <h1 className="hero-name">Yogesh Kumar</h1>

            <div className="hero-role" aria-label="Roles">
              <TypeAnimation
                sequence={[
                  "AI & Machine Learning Engineer",
                  2200,
                  "Full Stack Developer",
                  2200,
                  "Python Developer",
                  2200,
                ]}
                wrapper="span"
                speed={55}
                repeat={Infinity}
              />
            </div>

            <p className="hero-bio">
              BCA student at <strong>Bundelkhand University, Jhansi</strong>{" "}
              building practical solutions with Python, React.js, and modern AI
              technologies. Interested in Machine Learning, Generative AI, and
              Full Stack Development to solve real-world problems.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn--primary">
                View Projects
              </a>
              <a
                href="/Yogesh_Kumar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                View Resume
              </a>
              <a href="#contact" className="btn btn--ghost">
                Contact Me
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/yogeshkumar73"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/yogesh737930/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
              <a href="mailto:yogeshkumar737930@gmail.com">
                yogeshkumar737930@gmail.com
              </a>
            </div>
          </div>

          <div className="hero-aside">
            <div className="profile-frame">
              <div className="profile-ring">
                <img src={profile} alt="Yogesh Kumar" />
              </div>
            </div>

            <div className="profile-summary-card">
              <div className="profile-summary-card__header">
                <span className="status-dot" aria-hidden="true" />
                <span>Developer Profile</span>
              </div>
              <p className="profile-summary-card__role">
                AI / ML Engineer • Full Stack Developer
              </p>
              <div className="tag-list tag-list--center">
                <span>Python</span>
                <span>React.js</span>
                <span>Node.js</span>
                <span>Machine Learning</span>
                <span>Generative AI</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container stats-strip">
          {HERO_STATS.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">About Me</span>
            <h2>
              Building practical software with <span>clarity &amp; purpose</span>
            </h2>
            <p>
              Building my journey from a curious computer science student into
              a developer who creates meaningful and practical solutions.
            </p>
          </div>

          <div className="about-layout">
            <div className="glass-card about-narrative">
              <p>
                Hi, I&apos;m <strong>Yogesh Kumar</strong>, a Bachelor of
                Computer Applications (BCA) student at{" "}
                <strong>Bundelkhand University, Jhansi</strong>. I am
                passionate about software development, Artificial Intelligence,
                and Machine Learning.
              </p>
              <p>
                My interest in technology started with understanding how
                applications work and gradually turned into a passion for
                building them. I enjoy writing clean code, learning new
                technologies, and creating projects that solve practical
                problems.
              </p>
              <p>
                I have experience working on freelance web development projects
                where I have built responsive and user-friendly applications.
                Along with freelance work, I continuously work on personal
                projects to improve my programming skills and understand
                real-world software development practices.
              </p>
              <p>
                My current focus is improving my skills in Full-Stack
                Development, Python Programming, Machine Learning, Data
                Analysis, and Generative AI. I believe consistent learning and
                practical experience are the best ways to grow as an AI &amp;
                Machine Learning Engineer.
              </p>
            </div>

            <div className="journey-cards">
              {JOURNEY_ITEMS.map((item) => (
                <div className="glass-card journey-item" key={item.title}>
                  <span className="journey-item__icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="section section--alt">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Capabilities</span>
            <h2>
              Technical &amp; <span>Soft Skills</span>
            </h2>
            <p>
              Technologies, concepts, and professional qualities I use to build
              software applications, AI solutions, and modern web experiences.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={skillTab === "technical"}
              className={`filter-tab ${skillTab === "technical" ? "is-active" : ""}`}
              onClick={() => setSkillTab("technical")}
            >
              Technical Skills
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={skillTab === "soft"}
              className={`filter-tab ${skillTab === "soft" ? "is-active" : ""}`}
              onClick={() => setSkillTab("soft")}
            >
              Soft Skills
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={skillTab === "all"}
              className={`filter-tab ${skillTab === "all" ? "is-active" : ""}`}
              onClick={() => setSkillTab("all")}
            >
              All
            </button>
          </div>

          <div className="skills-grid">
            {visibleSkills.map((group) => (
              <div className="glass-card skill-group" key={group.title}>
                <div className="skill-group__head">
                  <span className="skill-group__icon" aria-hidden="true">
                    {group.icon}
                  </span>
                  <h3>{group.title}</h3>
                </div>
                <div className="tag-list">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Portfolio</span>
            <h2>
              Featured <span>Projects</span>
            </h2>
            <p>
              Explore my development journey through AI, Machine Learning,
              Python, and Full-Stack projects.
            </p>
          </div>

          <div className="live-apps-bar">
            <span className="live-apps-bar__title">Live Deployed Apps:</span>
            <div className="live-apps-bar__links">
              {FEATURED_LIVE_PROJECTS.map((app) => (
                <a
                  key={app.name}
                  href={app.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="live-app-chip"
                >
                  <span className="featured-pill__dot" aria-hidden="true" />
                  {app.name} ↗
                </a>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {PROJECTS.map((project) => (
              <article className="glass-card project-card" key={project.title}>
                <div className="project-card__top">
                  <span className="badge">{project.category}</span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__live"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Live ↗
                    </a>
                  )}
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tag-list tag-list--compact">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <button
                  type="button"
                  className="card-action-btn"
                  onClick={() => setSelectedProject(project)}
                >
                  View Full Details →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section id="experience" className="section section--alt">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Experience</span>
            <h2>
              Work &amp; <span>Learning Journey</span>
            </h2>
            <p>
              Continuous learning, software development, and hands-on building
              in Full Stack Development, Python, AI, and Machine Learning.
            </p>
          </div>

          <div className="experience-grid">
            <div className="glass-card exp-card">
              <div className="exp-card__head">
                <div>
                  <h3>💼 Freelance &amp; AI Agent Developer</h3>
                  <p className="exp-card__meta">
                    Remote • Self Employed Developer • 2024 – Present
                  </p>
                </div>
                <span className="badge">2 Years Experience</span>
              </div>

              <p className="exp-card__desc">
                Over 2 years of hands-on experience building software,
                freelance web applications, and AI agent-driven workflows.
                Developed responsive interfaces using React.js and JavaScript,
                and worked with Python, SQL databases, and modern AI agents
                with a focus on clean code, automation, and user-friendly
                experiences.
              </p>

              <div className="tag-list">
                {EXPERIENCE_TECH.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="glass-card exp-card">
              <div className="exp-card__head">
                <div>
                  <h3>🤖 AI, ML &amp; Agentic Systems</h3>
                  <p className="exp-card__meta">
                    Bundelkhand University, Jhansi • Practical Projects
                  </p>
                </div>
                <span className="badge">2 Years • Ongoing</span>
              </div>

              <p className="exp-card__desc">
                Pursuing Bachelor of Computer Applications (BCA) while
                building and working with AI Agents, agentic automation,
                Generative AI, Machine Learning, Data Analysis, NumPy, Pandas,
                and Scikit-learn through practical projects.
              </p>

              <div className="tag-list">
                {EXPERIENCE_AI_SKILLS.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>

            <div className="glass-card exp-card exp-card--full">
              <h3>🚀 Project Development Experience</h3>
              <ul className="clean-list">
                {EXPERIENCE_PROJECTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EDUCATION ================= */}
      <section id="education" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Academics</span>
            <h2>
              Education &amp; <span>Certifications</span>
            </h2>
            <p>
              Academic foundation in Computer Science, Software Development, and
              continuous learning in AI &amp; Machine Learning.
            </p>
          </div>

          <div className="education-grid">
            {EDUCATION_ITEMS.map((edu) => (
              <article className="glass-card edu-card" key={edu.title}>
                <div className="edu-card__top">
                  <h3>{edu.title}</h3>
                  <span className="badge">{edu.period}</span>
                </div>
                <p className="edu-card__sub">{edu.subtitle}</p>
                <p className="edu-card__desc">{edu.description}</p>
                {edu.tags && (
                  <div className="tag-list tag-list--compact">
                    {edu.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= RESUME ================= */}
      <section id="resume" className="section section--alt">
        <div className="container">
          <div className="glass-card resume-banner">
            <div className="resume-banner__info">
              <span className="section-eyebrow">Resume</span>
              <h2>Yogesh Kumar</h2>
              <p className="resume-banner__role">
                Aspiring AI &amp; Machine Learning Engineer • Full-Stack
                Developer
              </p>
              <div className="resume-banner__details">
                <p>
                  <strong>Education:</strong> Bachelor of Computer Applications
                  — Bundelkhand University, Jhansi
                </p>
                <p>
                  <strong>Experience:</strong> 2 Years in Full-Stack
                  Development &amp; AI Agents
                </p>
                <p>
                  <strong>Core Skills:</strong> Python, React.js, Node.js,
                  JavaScript, SQL, Machine Learning, Git &amp; GitHub
                </p>
              </div>
            </div>

            <div className="resume-banner__actions">
              <a
                href="/Yogesh_Kumar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                👀 View Resume
              </a>
              <a
                href="/Yogesh_Kumar_Resume.pdf"
                download="Yogesh_Kumar_Resume.pdf"
                className="btn btn--secondary"
              >
                ⬇ Download PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BLOG ================= */}
      <section id="blog" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Writing &amp; Notes</span>
            <h2>
              My <span>Blog</span>
            </h2>
            <p>
              Sharing my experiences, technical knowledge, project insights, and
              lessons learned while growing as a developer.
            </p>
          </div>

          <div className="blog-grid">
            {BLOGS.map((blog) => (
              <article className="glass-card blog-card" key={blog.title}>
                <div className="blog-card__top">
                  <span className="badge">{blog.category}</span>
                  <span className="blog-card__date">📅 {blog.date}</span>
                </div>
                <h3>{blog.title}</h3>
                <p>{blog.description}</p>
                <button
                  type="button"
                  className="card-action-btn"
                  onClick={() => setSelectedBlog(blog)}
                >
                  Read More →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="section section--alt">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Get In Touch</span>
            <h2>
              Contact <span>Me</span>
            </h2>
            <p>
              Open to internships, freelance opportunities, collaborations, and
              exciting software development projects.
            </p>
          </div>

          <div className="contact-grid">
            <div className="glass-card contact-card">
              <h3>Let&apos;s Connect</h3>
              <p className="contact-card__intro">
                Reach out through any of the platforms below to discuss
                development ideas, internships, freelance work, or
                collaborations.
              </p>

              <div className="contact-links">
                <a href="tel:+917379307099" className="contact-link-item">
                  <span className="contact-link-item__icon" aria-hidden="true">
                    📞
                  </span>
                  <div>
                    <strong>Phone</strong>
                    <span>+91 7379307099</span>
                  </div>
                </a>

                <a
                  href="mailto:yogeshkumar737930@gmail.com"
                  className="contact-link-item"
                >
                  <span className="contact-link-item__icon" aria-hidden="true">
                    📧
                  </span>
                  <div>
                    <strong>Email</strong>
                    <span>yogeshkumar737930@gmail.com</span>
                  </div>
                </a>

                <a
                  href="https://github.com/yogeshkumar73"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-item"
                >
                  <span className="contact-link-item__icon" aria-hidden="true">
                    💻
                  </span>
                  <div>
                    <strong>GitHub</strong>
                    <span>github.com/yogeshkumar73</span>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/yogesh737930/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-item"
                >
                  <span className="contact-link-item__icon" aria-hidden="true">
                    🔗
                  </span>
                  <div>
                    <strong>LinkedIn</strong>
                    <span>linkedin.com/in/yogesh737930</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="glass-card contact-profile-card">
              <h3>Developer Summary</h3>
              <dl className="profile-dl">
                <div>
                  <dt>Name</dt>
                  <dd>Yogesh Kumar</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>AI &amp; Machine Learning Engineer</dd>
                </div>
                <div>
                  <dt>Expertise</dt>
                  <dd>Python Developer | Full-Stack Developer</dd>
                </div>
                <div>
                  <dt>Education</dt>
                  <dd>BCA — Bundelkhand University, Jhansi</dd>
                </div>
              </dl>

              <div className="tag-list">
                <span>Python</span>
                <span>React.js</span>
                <span>Node.js</span>
                <span>JavaScript</span>
                <span>SQL</span>
                <span>Machine Learning</span>
              </div>

              <a
                href="mailto:yogeshkumar737930@gmail.com?subject=Portfolio%20Feedback&body=Hello%20Yogesh,%0A%0AI%20would%20like%20to%20share%20my%20feedback:%0A%0A"
                className="btn btn--primary contact-feedback-btn"
              >
                ✉ Send Email / Feedback
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROJECT MODAL ================= */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              ✕
            </button>

            <span className="badge">{selectedProject.category}</span>
            <h2 id="project-modal-title">{selectedProject.title}</h2>

            <div className="modal-section">
              <h3>Project Overview</h3>
              <p>{selectedProject.overview}</p>
            </div>

            <div className="modal-section">
              <h3>Technologies Used</h3>
              <div className="tag-list">
                {selectedProject.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="modal-section">
              <h3>Main Features</h3>
              <ul className="clean-list">
                {selectedProject.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h3>Development Approach</h3>
              <p>{selectedProject.development}</p>
            </div>

            <div className="modal-section">
              <h3>Future Improvements</h3>
              <p>{selectedProject.future}</p>
            </div>

            <div className="modal-footer">
              <a
                href="https://github.com/yogeshkumar73"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                View on GitHub ↗
              </a>
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  Open Live App ↗
                </a>
              )}
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= BLOG MODAL ================= */}
      {selectedBlog && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={() => setSelectedBlog(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close article"
              onClick={() => setSelectedBlog(null)}
            >
              ✕
            </button>

            <div className="blog-card__top" style={{ marginBottom: "12px" }}>
              <span className="badge">{selectedBlog.category}</span>
              <span className="blog-card__date">📅 {selectedBlog.date}</span>
            </div>

            <h2 id="blog-modal-title">{selectedBlog.title}</h2>

            <div className="modal-section">
              <p>{selectedBlog.description}</p>
              <p style={{ marginTop: "14px" }}>
                I believe learning becomes more meaningful when we share our
                experiences. Through this blog, I document my progress, project
                challenges, technical discoveries, and solutions that may help
                other developers and learners.
              </p>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setSelectedBlog(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Home;
