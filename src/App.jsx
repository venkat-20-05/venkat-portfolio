
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">VENKAT<span>.</span></h2>

       <div className="nav-links">
  <a href="#home">Home</a>
  <a href="#about">About</a>
  <a href="#skills">Skills</a>
  <a href="#projects">Projects</a>
  <a href="#education">Education</a>
  <a href="#contact">Contact</a>
</div>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>
      </nav>

      {/* Hero Section */}
    
<section className="hero" id="home">
  <div className="hero-content">
    <div className="availability-badge">
      <span className="availability-dot"></span>
      OPEN TO SOFTWARE DEVELOPMENT INTERNSHIPS
    </div>

    <p className="intro">HELLO, I'M</p>

    <h1>
      REDDY NAGA
      <br />
      <span>VENKATA SAI</span>
    </h1>

    <h3>
      Computer Science Student <span>|</span> Aspiring Software Developer
    </h3>

    <p className="description">
      I build modern web applications and explore AI-powered solutions.
      Currently strengthening my skills in React, Python and full-stack
      development while turning ideas into practical projects.
    </p>

    <div className="hero-buttons">
      <a href="#projects" className="primary-btn">
        Explore My Work →
      </a>

      <a href="#contact" className="secondary-btn">
        Let's Connect
      </a>
    </div>

    <div className="hero-socials">
      <a href="https://github.com/venkat-20-05"
         target="_blank" rel="noreferrer">GitHub ↗</a>

      <a href="https://linkedin.com/in/reddy-naga-venkata-sai-0a12a1354"
         target="_blank" rel="noreferrer">LinkedIn ↗</a>
    </div>
  </div>

  <div className="hero-visual">
    <div className="profile-circle">
      <img
        src="/images/profile.jpeg"
        alt="Venkat Reddy - Software Developer"
      />
    </div>
    <div className="glow"></div>
  </div>
</section>


{/* ABOUT SECTION */}

<section className="about" id="about">

  <div className="section-heading">
    <p>GET TO KNOW ME</p>
    <h2>About <span>Me</span></h2>
  </div>

  <div className="about-container">

    <div className="about-text">
      <h3>Passionate About Technology & Innovation</h3>

      <p>
        I'm REDDY NAGA VENKATA SAI, a Computer Science
        and Engineering student passionate about software
        development, artificial intelligence and building
        meaningful digital solutions.
      </p>

      <p>
        I enjoy exploring new technologies, solving
        programming challenges and transforming ideas
        into practical applications.
      </p>

      <p>
        Currently, I'm developing projects like Genius
        Dev AI and CampusNexus while strengthening my
        software development skills.
      </p>

      <a href="#projects" className="primary-btn">
        Explore My Projects →
      </a>
    </div>

    <div className="about-stats">

      <div className="stat-card">
        <h3>8.88</h3>
        <p>Academic CGPA</p>
      </div>

      <div className="stat-card">
        <h3>02</h3>
        <p>Personal Projects</p>
      </div>

      <div className="stat-card">
        <h3>2028</h3>
        <p>Graduation Goal</p>
      </div>

      <div className="stat-card">
        <h3>∞</h3>
        <p>Learning Mindset</p>
      </div>

    </div>

  </div>

</section>

{/* TECHNICAL SKILLS SECTION */}

<section className="skills" id="skills">

  <div className="section-heading">
    <p>MY TECHNICAL EXPERTISE</p>
    <h2>Technical <span>Skills</span></h2>
  </div>

  <div className="skills-container">

    <div className="skill-card">
      <h3>⌨️ Programming Languages</h3>
      <div className="skill-list">
        <span>C</span>
        <span>C++</span>
        <span>Java</span>
        <span>Python</span>
        <span>JavaScript</span>
      </div>
    </div>

    <div className="skill-card">
      <h3>🌐 Frontend Development</h3>
      <div className="skill-list">
        <span>HTML5</span>
        <span>CSS3</span>
        <span>React.js</span>
        <span>Vite</span>
      </div>
    </div>

    <div className="skill-card">
      <h3>⚙️ Backend Development</h3>
      <div className="skill-list">
        <span>Python</span>
        <span>FastAPI</span>
        <span>Flask</span>
        <span>REST APIs</span>
      </div>
    </div>

    <div className="skill-card">
      <h3>🗄️ Databases</h3>
      <div className="skill-list">
        <span>MySQL</span>
        <span>MongoDB</span>
      </div>
    </div>

    <div className="skill-card">
      <h3>🛠️ Developer Tools</h3>
      <div className="skill-list">
        <span>Git</span>
        <span>GitHub</span>
        <span>VS Code</span>
        <span>Linux</span>
        <span>Node.js</span>
        <span>npm</span>
      </div>
    </div>

    <div className="skill-card">
      <h3>🤖 AI & Development</h3>
      <div className="skill-list">
        <span>OpenAI API</span>
        <span>AI Integration</span>
        <span>API Testing</span>
      </div>
    </div>

  </div>

</section>

{/* PROJECTS SECTION */}

<section className="projects" id="projects">

  <div className="section-heading">
    <p>WHAT I'M BUILDING</p>
    <h2>My <span>Projects</span></h2>
  </div>

  <div className="projects-container">

    {/* PROJECT 1 */}

    <div className="project-card">

      <div className="project-number">01</div>

      <h3>Genius Dev AI</h3>

      <p className="project-type">
        AI-Powered Developer Assistant
      </p>

      <p className="project-description">
        An AI-powered developer assistant designed
        to help developers understand programming
        code and improve their coding experience.
      </p>

      <div className="project-tech">
        <span>React.js</span>
        <span>Vite</span>
        <span>Python</span>
        <span>FastAPI</span>
        <span>OpenAI API</span>
      </div>

      <a
        href="https://github.com/venkat-20-05/genius-dev-ai"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        View GitHub Repository →
      </a>

      <div className="project-status">
        IN DEVELOPMENT
      </div>

    </div>

    {/* PROJECT 2 */}

    <div className="project-card upcoming">

      <div className="project-number">02</div>

      <h3>CampusNexus</h3>

      <p className="project-type">
        College Management Platform
      </p>

      <p className="project-description">
        An upcoming software project focused on
        developing a centralized college management
        platform for academic and campus-related
        activities.
      </p>

      <div className="project-tech">
        <span>Web Development</span>
        <span>Software Engineering</span>
      </div>

      <div className="project-status">
        PLANNING
      </div>

    </div>

  </div>

</section>

{/* EDUCATION SECTION */}

<section className="education" id="education">

  <div className="section-heading">
    <p>MY ACADEMIC JOURNEY</p>
    <h2>My <span>Education</span></h2>
  </div>

  <div className="education-container">

    <div className="education-card">
      <div className="education-icon">🎓</div>

      <div>
        <p className="education-year">2024 – 2028</p>

        <h3>Bachelor of Technology</h3>

        <h4>Computer Science and Engineering</h4>

        <p className="college-name">
          Amrita Sai Institute of Science and Technology
        </p>

        <p className="university-name">
          JNTU Kakinada
        </p>

        <div className="cgpa">
          CGPA: 8.88
        </div>
      </div>
    </div>

    <div className="education-card">
      <div className="education-icon">📚</div>

      <div>
        <p className="education-year">Intermediate</p>

        <h3>Higher Secondary Education</h3>

        <p className="college-name">Sasi Junior College</p>

        <div className="cgpa">
          Percentage: 92%
        </div>
      </div>
    </div>

    <div className="education-card">
      <div className="education-icon">🏫</div>

      <div>
        <p className="education-year">Secondary Education</p>

        <h3>SSC – 10th Standard</h3>

        <p className="college-name">Sasi</p>

        <div className="cgpa">
          Percentage: 89%
        </div>
      </div>
    </div>

  </div>

</section>

{/* CONTACT SECTION */}

<section className="contact" id="contact">

  <div className="section-heading">
    <p>LET'S CONNECT</p>
    <h2>Get In <span>Touch</span></h2>
  </div>

  <div className="contact-container">

    <div className="contact-info">

      <h3>Let's Build Something Together!</h3>

      <p>
        I'm always interested in connecting with developers,
        exploring opportunities and collaborating on
        meaningful projects.
      </p>

    <div className="contact-item">
  <span>📧</span>
  <div>
    <h4>Email</h4>
    <a href="mailto:reddynagavenkatasai@gmail.com">
      reddynagavenkatasai@gmail.com
    </a>
  </div>
</div>

      <div className="contact-item">
        <span>💻</span>
        <div>
          <h4>GitHub</h4>
          <a href="https://github.com/venkat-20-05"
             target="_blank" rel="noreferrer">
            github.com/venkat-20-05
          </a>
        </div>
      </div>

      <div className="contact-item">
        <span>🔗</span>
        <div>
          <h4>LinkedIn</h4>
          <a href="https://linkedin.com/in/reddy-naga-venkata-sai-0a12a1354"
             target="_blank" rel="noreferrer">
            Connect with me
          </a>
        </div>
      </div>

    </div>

    <div className="contact-message">
      <h3>Open to Opportunities</h3>

      <p>
        Looking for software development internships,
        technical collaborations and opportunities
        to learn and grow.
      </p>

      <a
        href="https://github.com/venkat-20-05"
        target="_blank"
        rel="noreferrer"
        className="primary-btn"
      >
        Explore My GitHub →
      </a>
    </div>

  </div>

</section>

<footer className="footer">
  <h2 className="logo">VENKAT<span>.</span></h2>

  <p>Building ideas into digital experiences.</p>

  <div className="footer-links">
    <a href="https://github.com/venkat-20-05" target="_blank" rel="noreferrer">GitHub</a>
    <a href="https://linkedin.com/in/reddy-naga-venkata-sai-0a12a1354" target="_blank" rel="noreferrer">LinkedIn</a>
    <a href="#home">Back to Top ↑</a>
  </div>

  <div className="footer-bottom">
    © 2026 Venkat Reddy. All rights reserved.
  </div>
</footer>
    </div>
  )
}

export default App
