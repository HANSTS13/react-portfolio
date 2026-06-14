import "./App.css";

function App() {
  return (
    <div className="portfolio">
      <nav>
        <h2>Hans Tom Sojan</h2>
        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div>
          <h1>Hi, I'm Hans Tom Sojan</h1>
          <h3>Computer Science Engineering Student</h3>
          <p>
            Passionate about software development, web technologies, and building
            practical applications using Java, React, Python, and modern tools.
          </p>

          <div className="hero-buttons">
            <a href="#projects">View Projects</a>
            <a href="#contact" className="outline">Contact Me</a>
          </div>
        </div>

        <div className="profile-card">
          <div className="avatar">HT</div>
          <h2>Developer</h2>
          <p>React | Java | Python | C</p>
        </div>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a Computer Science Engineering student at St. Joseph's College of
          Engineering and Technology, Palai (Autonomous). I enjoy learning new
          technologies, solving problems, and developing useful applications.
          I am interested in full-stack development, software engineering, and
          building clean, user-friendly digital solutions.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>Skills</h2>
        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React.js</span>
          <span>Java</span>
          <span>Java Swing</span>
          <span>Python</span>
          <span>C</span>
          <span>GitHub</span>
          <span>Problem Solving</span>
          <span>Teamwork</span>
          <span>Communication</span>
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="project-grid">
          <div className="project-card">
            <h3>Inventory Management System</h3>
            <p>
              A desktop-based inventory management application developed using
              Java Swing. It helps manage products, stock details, and inventory
              records efficiently.
            </p>
            <span>Java Swing</span>
          </div>

          <div className="project-card">
            <h3>React Inventory Management</h3>
            <p>
              A web-based inventory management project built using React.js with
              a clean interface for managing inventory data and improving user
              experience.
            </p>
            <span>React.js</span>
          </div>

          <div className="project-card">
            <h3>React To-Do List</h3>
            <p>
              A simple interactive To-Do List application with features to add,
              delete, and mark tasks as completed.
            </p>
            <span>React.js</span>
          </div>
        </div>
      </section>

      <section id="education" className="section">
        <h2>Education</h2>

        <div className="timeline">
          <div>
            <h3>B.Tech Computer Science Engineering</h3>
            <p>St. Joseph's College of Engineering and Technology, Palai (Autonomous)</p>
          </div>

          <div>
            <h3>Higher Secondary Education</h3>
            <p>Chavara CMI International School, Amanakara (ISC)</p>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <h2>Contact</h2>
        <p>Let's connect and build something amazing together.</p>

        <div className="contact-links">
          <a href="https://github.com/HANSTS13" target="_blank">GitHub</a>
          <a href="https://www.linkedin.com/in/hans-tom-sojan-500895327/" target="_blank">
            LinkedIn
          </a>
        </div>
      </section>

      <footer>
        <p>© 2025 Hans Tom Sojan. Built with React.js</p>
      </footer>
    </div>
  );
}

export default App;