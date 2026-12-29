import { useEffect, useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    title: "INFRAWISE",
    category: "INFRASTRUCTURE INTELLIGENCE / DATA ENGINEERING",
    description:
      "A data engineering and infrastructure intelligence platform built to bring together structured data workflows, validation, provenance, forecasting, geospatial insights and risk analysis.",
    technologies: ["Python", "FastAPI", "Next.js", "TypeScript", "Data Engineering", "Vercel", "Render"],
    live: "https://infrawise.vercel.app/grid-intelligence",
    github: "https://github.com/meenalsingh5925-creator/INFRAWISE",
    status: "LIVE PROJECT",
  },
  {
    number: "02",
    title: "FAULTLINE AI",
    category: "AI / SOFTWARE RELIABILITY ENGINEERING",
    description:
      "An evidence-first reliability intelligence research project that analyses metrics, logs, traces and service dependencies to prioritise potential root causes of software incidents.",
    technologies: ["Python", "Streamlit", "Pandas", "Anomaly Detection", "Log Analysis", "Trace Analysis", "Graph-based Ranking"],
    live: "https://faultline-ai-lq6l8dgoqnseig5q5wzdmb.streamlit.app/",
    github: "https://github.com/meenalsingh5925-creator/FAULTLINE-AI",
    status: "LIVE PROJECT",
  },
  {
    number: "03",
    title: "RailVision",
    category: "RAILWAY ANALYTICS / DATA SCIENCE",
    description:
      "A railway analytics project focused on ridership trends, infrastructure analysis, station prioritisation, demand patterns and data-driven operational insights.",
    technologies: ["Python", "Pandas", "Data Analysis", "Streamlit", "Looker Studio"],
    live: "https://railvision-pch7wdfanezqspxzzq4rdq.streamlit.app/",
    github: "https://github.com/meenalsingh5925-creator/RailVision",
    status: "LIVE PROJECT",
  },
  {
    number: "04",
    title: "Student Performance Dashboard & AI Predictor",
    category: "DATA SCIENCE / MACHINE LEARNING",
    description:
      "An interactive application that analyses student performance, explores academic patterns and predicts student grades using machine learning models.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Linear Regression", "Random Forest", "Streamlit"],
    live: "https://student-performance-ai-nvaprhkzhxy7zusfqtuztw.streamlit.app/",
    github: "https://github.com/meenalsingh5925-creator/student-performance-dashboard-ai-predictor",
    status: "LIVE PROJECT",
  },
  {
    number: "05",
    title: "UrbanPulse",
    category: "URBAN INFRASTRUCTURE / DATA ANALYTICS",
    description:
      "An urban infrastructure analysis project exploring city-level data and presenting analytical insights through interactive visualisations and dashboards.",
    technologies: ["Python", "Data Analysis", "Data Visualisation", "Streamlit"],
    live: "https://urbanpulse-elwv6fjm73njj4rnvqrnav.streamlit.app/",
    github: "https://github.com/meenalsingh5925-creator/UrbanPulse",
    status: "LIVE PROJECT",
  },
  {
    number: "06",
    title: "AI Text Assistant 2.0",
    category: "ARTIFICIAL INTELLIGENCE / NLP",
    description:
      "An AI-powered text application featuring text generation, sentiment analysis, summarisation, rewriting, keyword extraction and text statistics using transformer-based models.",
    technologies: ["Python", "GPT-2", "DistilBERT", "Hugging Face", "Transformers", "Streamlit"],
    live: "https://ai-text-assistant-20-lnunxqwzkjnxegng9gywsr.streamlit.app/",
    github: "https://github.com/meenalsingh5925-creator/AI-Text-Assistant-2.0",
    status: "LIVE PROJECT",
  },
];

const skillGroups = [
  {
    title: "Programming Languages",
    number: "01",
    skills: ["Python", "SQL", "JavaScript", "TypeScript"],
  },
  {
    title: "Frontend Development",
    number: "02",
    skills: ["HTML", "CSS", "React", "Next.js"],
  },
  {
    title: "Backend & APIs",
    number: "03",
    skills: ["FastAPI", "REST APIs", "API Integration"],
  },
  {
    title: "Data Engineering & Analysis",
    number: "04",
    skills: [
      "Pandas",
      "NumPy",
      "ETL Workflows",
      "Data Validation",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Statistics",
    ],
  },
  {
    title: "Machine Learning & AI",
    number: "05",
    skills: [
      "Scikit-learn",
      "Regression",
      "Classification",
      "Random Forest",
      "Feature Engineering",
      "Model Evaluation",
      "GPT-2",
      "DistilBERT",
      "Transformers",
      "NLP",
    ],
  },
  {
    title: "Data Visualisation",
    number: "06",
    skills: [
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Streamlit",
      "Looker Studio",
      "Dashboard Development",
    ],
  },
  {
    title: "Tools & Deployment",
    number: "07",
    skills: [
      "Git",
      "GitHub",
      "Google Colab",
      "Jupyter Notebook",
      "VS Code",
      "Vercel",
      "Render",
      "Streamlit Cloud",
    ],
  },
];

const experiences = [
  {
    date: "2026",
    title: "Sports Department Volunteer",
    organization: "Saavan 2026 · IIT Madras BS Degree Programme",
    description:
      "Contributed to the successful execution of Saavan '26 through sports department activities and event coordination.",
  },
  {
    date: "IIT MADRAS",
    title: "Event Volunteer",
    organization: "Paradox Badminton League",
    description:
      "Contributed to the event team and supported the organisation of the badminton league.",
  },
];

const achievements = [
  {
    number: "01",
    title: "Technothlon 2020",
    detail: "Juniors Squad",
    result: "All India Rank 133 · Silver Certificate",
  },
];

const certificates = [
  {
    number: "01",
    title: "Hugging Face Workshop",
    subtitle: "Getting Started with Hugging Face",
    category: "Technical Certificates",
    image: "/certificates/hugging-face-workshop.jpg",
  },
  {
    number: "02",
    title: "Technothlon 2020",
    subtitle: "AIR 133 · Silver Certificate",
    category: "Competitions & Academic Recognition",
    image: "/certificates/technothlon-2020.jpg",
  },
  {
    number: "03",
    title: "Technothlon 2021",
    subtitle: "Prelims Participation",
    category: "Competitions & Academic Recognition",
    image: "/certificates/technothlon-2021.jpg",
  },
  {
    number: "04",
    title: "Homingo Hackathon",
    subtitle: "Hackathon Edition 01",
    category: "Competitions & Academic Recognition",
    image: "/certificates/homingo-hackathon.jpg",
  },
  {
    number: "05",
    title: "Saavan 2026",
    subtitle: "Certificate of Recognition",
    category: "Sports & Volunteering",
    image: "/certificates/saavan-2026.jpg",
  },
  {
    number: "06",
    title: "Paradox Badminton League",
    subtitle: "Event Volunteer Certificate",
    category: "Sports & Volunteering",
    image: "/certificates/pbl-volunteer.jpg",
  },
];

const certificateCategories = [
  "Technical Certificates",
  "Competitions & Academic Recognition",
  "Sports & Volunteering",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<
    (typeof certificates)[number] | null
  >(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!selectedCertificate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedCertificate]);

  const navigation = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Education", "#education"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Journey", "#journey"],
    ["Certificates", "#certificates"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="portfolio">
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
          {navigation.map(([label, link]) => (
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

            <div className="about-text">
              <p>
                I am a Data Science and Applications student at IIT Madras,
                driven by the intersection of intelligent systems, data, and
                software engineering.
              </p>

              <p>
                My interests lie in building data-intensive applications,
                developing machine learning solutions, and engineering
                systems that transform complex information into actionable
                intelligence. I enjoy working across the entire development
                lifecycle — from data acquisition, processing, and analytical
                modelling to backend architecture, frontend development, and
                deployment.
              </p>

              <p>
                My project work includes <strong>INFRAWISE</strong>, an
                infrastructure intelligence platform;{" "}
                <strong>FAULTLINE AI</strong>, an evidence-driven software
                reliability research system; and <strong>RailVision</strong>,
                a railway analytics and demand intelligence platform. Each
                reflects my approach to solving practical problems through
                structured engineering, analytical thinking, and
                experimentation.
              </p>

              <p>
                I believe in learning by building — exploring technologies
                beyond the classroom, understanding systems at a deeper
                level, and continuously refining my ability to engineer
                reliable, scalable, and meaningful solutions.
              </p>

              <p>
                Currently, I am focused on advancing my expertise in{" "}
                <strong>
                  AI/ML, Data Science, Data Engineering, and Full-Stack
                  Development
                </strong>
                , while seeking opportunities to contribute to challenging,
                real-world engineering problems.
              </p>
            </div>

            <a href="#education" className="text-link">
              Explore my journey ↗
            </a>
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
        </section>

        {/* SKILLS */}

        <section className="section-wrap section" id="skills">
          <div className="section-label">03 / WHAT I WORK WITH</div>
          <h2>My technology landscape.</h2>

          <p className="section-intro">
            A practical toolkit across software development, data engineering,
            analytics and machine learning—built through hands-on projects and
            continuous learning.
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
                Selected work across infrastructure intelligence, data
                engineering, software reliability, data science and AI.
              </p>
            </div>

            <span className="project-count">06 PROJECTS</span>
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
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo ↗
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub Repository ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="github-more-projects">
            <a
              href="https://github.com/meenalsingh5925-creator"
              className="button button-secondary"
              target="_blank"
              rel="noreferrer"
            >
              More Projects on GitHub ↗
            </a>
          </div>
        </section>

        {/* EXPERIENCE */}

        <section className="section-wrap section" id="journey">
          <div className="section-label">05 / EXPERIENCE & ACTIVITIES</div>
          <h2>Beyond the classroom.</h2>

          <p className="section-intro">
            Experiences, teamwork and activities that shape my journey.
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
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}

        <section className="section-wrap section" id="achievements">
          <div className="section-label">06 / ACHIEVEMENTS</div>
          <h2>Milestones along the way.</h2>

          <div className="achievement-grid">
            {achievements.map((item) => (
              <article className="achievement-card" key={item.number}>
                <span className="achievement-number">{item.number}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                  <strong>{item.result}</strong>
                </div>

                <span className="achievement-star">✳</span>
              </article>
            ))}
          </div>
        </section>

        {/* CERTIFICATES */}

        <section className="section-wrap section" id="certificates">
          <div className="section-label">07 / CERTIFICATES & RECOGNITION</div>

          <h2>Learning, achievements & experiences.</h2>

          <p className="section-intro">
            A collection of technical learning, academic competitions, and
            extracurricular contributions.
          </p>

          {certificateCategories.map((category) => {
            const categoryCertificates = certificates.filter(
              (certificate) => certificate.category === category
            );

            return (
              <div className="certificate-category" key={category}>
                <div className="certificate-category-heading">
                  <h3>{category}</h3>

                  <span>
                    {String(categoryCertificates.length).padStart(2, "0")}{" "}
                    CERTIFICATES
                  </span>
                </div>

                <div className="certificate-grid">
                  {categoryCertificates.map((certificate) => (
                    <button
                      className="certificate-card"
                      key={certificate.number}
                      type="button"
                      onClick={() => setSelectedCertificate(certificate)}
                      aria-label={`View ${certificate.title} certificate`}
                    >
                      <div className="certificate-image-wrap">
                        <img
                          src={certificate.image}
                          alt={`${certificate.title} certificate`}
                          loading="lazy"
                        />

                        <span className="certificate-view">
                          VIEW CERTIFICATE ↗
                        </span>
                      </div>

                      <div className="certificate-card-info">
                        <span className="certificate-number">
                          {certificate.number}
                        </span>

                        <div>
                          <h3>{certificate.title}</h3>
                          <p>{certificate.subtitle}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* RESUME */}

        <section className="section-wrap section" id="resume">
          <div className="resume-panel">
            <div>
              <span className="section-label">08 / MY RESUME</span>
              <h2>Let's make something meaningful.</h2>

              <p>
                Interested in my background, skills and projects? Connect with
                me to learn more about my professional profile.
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

      {/* CERTIFICATE POPUP */}

      {selectedCertificate && (
        <div
          className="certificate-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCertificate.title} certificate viewer`}
          onClick={() => setSelectedCertificate(null)}
        >
          <button
            className="certificate-modal-close"
            type="button"
            onClick={() => setSelectedCertificate(null)}
            aria-label="Close certificate"
          >
            ✕
          </button>

          <div
            className="certificate-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedCertificate.image}
              alt={`${selectedCertificate.title} certificate`}
            />

            <div className="certificate-modal-caption">
              <h3>{selectedCertificate.title}</h3>
              <p>{selectedCertificate.subtitle}</p>
            </div>
          </div>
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
