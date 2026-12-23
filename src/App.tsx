
import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    title: "RailVision",
    category: "DATA ANALYTICS / RAILWAY INTELLIGENCE",
    description:
      "A railway analytics project combining data quality analysis, station prioritisation and demand-related insights to support railway infrastructure planning.",
    technologies: ["Python", "Pandas", "Streamlit", "Looker Studio"],
    github: "https://github.com/meenalsingh5925-creator/RailVision",
    status: "PROJECT",
  },
  {
    number: "02",
    title: "Student Performance Dashboard & AI Predictor",
    category: "DATA SCIENCE / MACHINE LEARNING",
    description:
      "An interactive data science application that analyses student performance, explores academic patterns and predicts student grades using machine learning.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    live: "https://student-performance-ai-nvaprhkzhxy7zusfqtuztw.streamlit.app/",
    github:
      "https://github.com/meenalsingh5925-creator/student-performance-dashboard-ai-predictor",
    status: "LIVE PROJECT",
  },
  {
    number: "03",
    title: "AI Text Assistant",
    category: "ARTIFICIAL INTELLIGENCE / NLP",
    description:
      "An AI-powered text application exploring natural language processing and practical text-based AI features using transformer models.",
    technologies: ["Python", "Hugging Face", "GPT-2", "DistilBERT"],
    github: "https://github.com/meenalsingh5925-creator/AI-Text-Assistant",
    status: "PROJECT",
  },
  {
    number: "04",
    title: "UrbanPulse",
    category: "DATA ANALYTICS / URBAN INFRASTRUCTURE",
    description:
      "An urban infrastructure analysis project focused on exploring city-level data and developing data-driven insights into infrastructure and urban patterns.",
    technologies: ["Python", "Data Analysis", "Visualization", "Analytics"],
    github: "https://github.com/meenalsingh5925-creator/UrbanPulse",
    status: "PROJECT",
  },
];

const skillGroups = [
  {
    title: "Programming",
    number: "01",
    skills: ["Python", "SQL", "HTML", "CSS"],
  },
  {
    title: "Data Science",
    number: "02",
    skills: ["Pandas", "NumPy", "Excel", "Statistics"],
  },
  {
    title: "Machine Learning",
    number: "03",
    skills: ["Scikit-learn", "Regression", "Model Evaluation"],
  },
  {
    title: "AI & NLP",
    number: "04",
    skills: ["Hugging Face", "GPT-2", "DistilBERT", "Transformers"],
  },
  {
    title: "Visualization & Frameworks",
    number: "05",
    skills: ["Matplotlib", "Seaborn", "Streamlit", "Gradio"],
  },
  {
    title: "Tools",
    number: "06",
    skills: ["Git", "GitHub", "Google Colab", "Looker Studio"],
  },
];

const milestones = [
  {
    number: "01",
    title: "Technothlon 2020",
    detail: "Juniors Squad",
    result: "All India Rank 133 · Silver Certificate",
    image: "/certificates/technothlon-2020.jpg",
  },
  {
    number: "02",
    title: "Technothlon 2021",
    detail: "Prelims",
    result: "Participation",
    image: "/certificates/technothlon-2021.jpg",
  },
  {
    number: "03",
    title: "Homingo Hackathon — Edition 01",
    detail: "National-scale AI Engineering Hackathon",
    result: "Participation · December 2026",
    image: "/certificates/homingo-hackathon.jpg",
  },
  {
    number: "04",
    title: "Amazon Build Ship Hackathon",
    detail: "Hackathon Participant",
    result: "Participation",
  },
];

const experiences = [
  {
    date: "2026",
    title: "Sports Department Volunteer",
    organization: "Saavan 2026 · IIT Madras BS Degree Programme",
    description:
      "Contributed to the successful execution of Saavan '26 through sports department activities and event coordination.",
    image: "/certificates/saavan-2026.jpg",
  },
  {
    date: "IIT MADRAS",
    title: "Event Volunteer",
    organization: "Paradox Badminton League",
    description:
      "Contributed as an event volunteer for the Paradox Badminton League, supporting event activities and coordination.",
    image: "/certificates/pbl-volunteer.jpg",
  },
];

const certifications = [
  {
    number: "01",
    title:
      "Getting Started with Hugging Face: Models, Datasets and AI Applications",
    organization: "IIT Madras BS Degree Programme",
    date: "16–17 September 2026",
    image: "/certificates/hugging-face-workshop.jpg",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(
    null
  );

  const closeMenu = () => setMenuOpen(false);

  const openCertificate = (image: string) => {
    setSelectedCertificate(image);
  };

  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">Meenal Singh.</span>
          <span className="brand-caption">PORTFOLIO / 2026</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {[
            ["Home", "#home"],
            ["About", "#about"],
            ["Education", "#education"],
            ["Skills", "#skills"],
            ["Projects", "#projects"],
            ["Journey", "#journey"],
            ["Milestones", "#milestones"],
            ["Certifications", "#certifications"],
            ["Contact", "#contact"],
          ].map(([label, link]) => (
            <a href={link} key={label} onClick={closeMenu}>
              {label}
            </a>
          ))}

          <a
            className="nav-cta"
            href="https://linkedin.com/in/meenal-singh-b49b643a6"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Let's Connect ↗
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-wrap" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot" />
              OPEN TO INTERNSHIP OPPORTUNITIES
            </div>

            <p className="eyebrow">HELLO, I'M MEENAL SINGH</p>

            <h1>
              Thinking in <span className="gradient-text">data.</span>
              <br />
              Building with <span className="gradient-text cyan">AI.</span>
            </h1>

            <p className="hero-description">
              I'm a Data Science undergraduate at IIT Madras, exploring the
              intersection of data, machine learning and artificial
              intelligence to build meaningful solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="button button-primary">
                Explore my work ↗
              </a>
              <a href="#contact" className="button button-secondary">
                Let's connect
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>01</strong>
                <span>DATA SCIENCE</span>
              </div>
              <div>
                <strong>02</strong>
                <span>MACHINE LEARNING</span>
              </div>
              <div>
                <strong>03</strong>
                <span>GENERATIVE AI</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orb-label orb-label-top">
              ✦ &nbsp; ARTIFICIAL INTELLIGENCE
            </div>
            <div className="atom">
              <div className="atom-ring ring-one" />
              <div className="atom-ring ring-two" />
              <div className="atom-ring ring-three" />
              <div className="atom-core" />
            </div>
            <div className="orb-label orb-label-bottom">
              ✦ &nbsp; DATA × CREATIVITY
            </div>
          </div>

          <div className="hero-index">SCROLL TO EXPLORE ↓</div>
        </section>

        {/* ABOUT */}
        <section className="section-wrap section" id="about">
          <div className="section-label">01 / ABOUT ME</div>

          <div className="about-layout">
            <div>
              <h2>Curiosity drives everything I build.</h2>
            </div>

            <div className="about-copy">
              <p>
                I'm Meenal Singh, currently pursuing a BS in Data Science and
                Applications from IIT Madras. I'm interested in understanding
                how data, technology and artificial intelligence can come
                together to solve meaningful real-world problems.
              </p>

              <p>
                My learning journey has introduced me to programming,
                statistical thinking, data analysis and machine learning. I
                enjoy exploring datasets, identifying patterns, understanding
                models and learning how raw information can be transformed
                into useful insights.
              </p>

              <p>
                I've explored natural language processing and transformer-based
                models through projects using Hugging Face, GPT-2 and
                DistilBERT. I've also worked with Python, Pandas, NumPy,
                Scikit-learn and Streamlit to turn concepts into interactive
                applications.
              </p>

              <p>
                Beyond technical learning, I value collaboration, consistency
                and learning through experience. Participating in student
                activities, hackathons and events has helped me explore
                teamwork, problem-solving and coordination.
              </p>

              <p>
                I'm currently focused on strengthening my foundations in Data
                Science and AI/ML, building meaningful projects and continuously
                growing as a developer. I believe every project is an
                opportunity to learn something new and improve the way I think
                and build.
              </p>

              <a href="#education" className="text-link">
                Explore my journey ↗
              </a>
            </div>
          </div>

          <div className="about-bottom">
            <div>
              <span className="mini-label">CURRENTLY</span>
              <strong>Learning & Building</strong>
            </div>
            <div>
              <span className="mini-label">INSTITUTION</span>
              <strong>IIT Madras</strong>
            </div>
            <div>
              <span className="mini-label">INTERESTS</span>
              <strong>Data Science · AI · ML</strong>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section-wrap section" id="education">
          <div className="section-label">02 / EDUCATION</div>
          <h2>Where my journey takes shape.</h2>

          <div className="education-card">
            <div className="education-symbol">IITM</div>
            <div className="education-info">
              <span className="mini-label">CURRENTLY PURSUING</span>
              <h3>Indian Institute of Technology Madras</h3>
              <p>BS in Data Science and Applications</p>
              <div className="tag-list">
                <span>Data Science</span>
                <span>Statistics</span>
                <span>Programming</span>
                <span>Mathematics</span>
              </div>
            </div>
            <span className="education-status">UNDERGRADUATE</span>
          </div>

          <div className="education-card">
            <div className="education-symbol">XII</div>
            <div className="education-info">
              <span className="mini-label">2023</span>
              <h3>Maharishi Vidya Mandir</h3>
              <p>Class 12th · Mandwa Nagar, Basti</p>
              <div className="tag-list">
                <span>Senior Secondary</span>
              </div>
            </div>
            <span className="education-status">COMPLETED</span>
          </div>

          <div className="education-card">
            <div className="education-symbol">X</div>
            <div className="education-info">
              <span className="mini-label">2021</span>
              <h3>Maharishi Vidya Mandir</h3>
              <p>Class 10th · Mandwa Nagar, Basti</p>
              <div className="tag-list">
                <span>Secondary</span>
              </div>
            </div>
            <span className="education-status">COMPLETED</span>
          </div>

          <div className="coursework">
            <div>
              <span className="mini-label">ACADEMIC LEARNING</span>
              <h3>Coursework & Foundations</h3>
              <p>
                Academic coursework and concepts that contribute to my
                foundation in Data Science.
              </p>
            </div>

            <div className="course-list">
              <a
                className="course-item"
                href="https://github.com/meenalsingh5925-creator/Statistics-coursework-"
                target="_blank"
                rel="noreferrer"
              >
                <span>01</span>
                <div>
                  <strong>Statistics 1</strong>
                  <small>IIT Madras coursework</small>
                </div>
                <span className="course-arrow">↗</span>
              </a>

              <a
                className="course-item"
                href="https://github.com/meenalsingh5925-creator/Statistics-2-coursework"
                target="_blank"
                rel="noreferrer"
              >
                <span>02</span>
                <div>
                  <strong>Statistics 2</strong>
                  <small>IIT Madras coursework</small>
                </div>
                <span className="course-arrow">↗</span>
              </a>

              <div className="course-item">
                <span>03</span>
                <div>
                  <strong>Programming & Mathematics</strong>
                  <small>Academic foundations</small>
                </div>
                <span className="course-arrow">↗</span>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section-wrap section" id="skills">
          <div className="section-label">03 / WHAT I WORK WITH</div>
          <h2>My technology landscape.</h2>
          <p className="section-intro">
            Technologies and tools I use while learning, experimenting and
            building projects.
          </p>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.number}>
                <span className="skill-number">{group.number}</span>
                <h3>{group.title}</h3>
                <div className="tag-list">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section-wrap section" id="projects">
          <div className="section-label">04 / SELECTED WORK</div>

          <div className="section-heading-row">
            <div>
              <h2>Ideas turned into projects.</h2>
              <p className="section-intro">
                A collection of my data science, AI and analytics projects.
              </p>
            </div>
            <span className="project-count">04 PROJECTS</span>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <div className="project-visual">
                  <div className="project-visual-inner">
                    <span>{project.number}</span>
                    <div className="project-visual-orbit" />
                    <div className="project-visual-dot" />
                  </div>
                </div>

                <div className="project-content">
                  <span className="mini-label">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="tag-list">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">
                        Live Demo ↗
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer">
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* BEYOND THE CLASSROOM */}
        <section className="section-wrap section" id="journey">
          <div className="section-label">05 / BEYOND THE CLASSROOM</div>
          <h2>Learning through experiences.</h2>
          <p className="section-intro">
            Student activities, volunteering and event experiences that have
            contributed to my journey beyond academics.
          </p>

          <div className="timeline">
            {experiences.map((experience, index) => (
              <article className="timeline-item" key={experience.title}>
                <div className="timeline-marker">{`0${index + 1}`}</div>

                <div className="timeline-content">
                  <span className="mini-label">{experience.date}</span>
                  <h3>{experience.title}</h3>
                  <strong>{experience.organization}</strong>
                  <p>{experience.description}</p>

                  <button
                    className="certificate-preview-button"
                    onClick={() => openCertificate(experience.image)}
                    type="button"
                  >
                    View certificate ↗
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* MILESTONES */}
        <section className="section-wrap section" id="milestones">
          <div className="section-label">06 / MILESTONES</div>
          <h2>Milestones along the way.</h2>
          <p className="section-intro">
            Competitions, hackathons and learning experiences that have been
            part of my journey.
          </p>

          <div className="achievement-grid">
            {milestones.map((item) => (
              <article className="achievement-card" key={item.number}>
                <span className="achievement-number">{item.number}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                  <strong>{item.result}</strong>

                  {item.image && (
                    <button
                      className="certificate-preview-button"
                      onClick={() => openCertificate(item.image!)}
                      type="button"
                    >
                      View certificate ↗
                    </button>
                  )}
                </div>

                <span className="achievement-star">✳</span>
              </article>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section className="section-wrap section" id="certifications">
          <div className="section-label">07 / CERTIFICATIONS</div>
          <h2>Workshops & learning.</h2>
          <p className="section-intro">
            Workshops and learning experiences that have helped me explore
            emerging tools and technologies.
          </p>

          <div className="certifications-grid">
            {certifications.map((certificate) => (
              <article className="certification-card" key={certificate.number}>
                <span className="mini-label">
                  CERTIFICATE OF PARTICIPATION
                </span>
                <h3>{certificate.title}</h3>
                <p>{certificate.organization}</p>
                <span className="certification-date">{certificate.date}</span>

                <button
                  className="certificate-preview-button"
                  onClick={() => openCertificate(certificate.image)}
                  type="button"
                >
                  View certificate ↗
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* RESUME */}
        <section className="section-wrap section" id="resume">
          <div className="resume-panel">
            <div>
              <span className="section-label">08 / MY RESUME</span>
              <h2>Let's make something meaningful.</h2>
              <p>
                Interested in my background, skills and projects? Explore my
                professional profile.
              </p>
            </div>

            <a href="#contact" className="button button-primary">
              Request my resume ↗
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section-wrap section contact-section" id="contact">
          <div className="section-label">09 / GET IN TOUCH</div>

          <h2>
            Have an opportunity?
            <br />
            <span className="gradient-text">Let's connect.</span>
          </h2>

          <p className="section-intro">
            I'm interested in connecting with people working in Data Science,
            Artificial Intelligence and Machine Learning.
          </p>

          <div className="contact-links">
            <a
              href="https://linkedin.com/in/meenal-singh-b49b643a6"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <span>↗</span>
            </a>

            <a
              href="https://github.com/meenalsingh5925-creator"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span>↗</span>
            </a>
          </div>
        </section>
      </main>

      {/* CERTIFICATE IMAGE VIEWER */}
      {selectedCertificate && (
        <div
          className="certificate-modal"
          onClick={() => setSelectedCertificate(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Certificate preview"
        >
          <button
            className="certificate-modal-close"
            onClick={() => setSelectedCertificate(null)}
            aria-label="Close certificate"
            type="button"
          >
            ✕
          </button>

          <img
            src={selectedCertificate}
            alt="Certificate preview"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer section-wrap">
        <a href="#home" className="brand-mark">
          Meenal Singh.
        </a>
        <p>Designed & built by Meenal Singh.</p>
        <a href="#home">BACK TO TOP ↑</a>
        <span>© 2026 MEENAL SINGH</span>
      </footer>
    </div>
  );
}

export default App;
