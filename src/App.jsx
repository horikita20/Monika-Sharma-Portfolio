
import './App.css'

function App() {
  return (
    <main className="portfolio">
      <nav className="navbar">
        <h2>Monika<span>.</span></h2>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <p className="intro">HELLO, I'M MONIKA 👋</p>

        <h1>
          Building things at the
          <br />
          intersection of <span>AI & Code.</span>
        </h1>

        <p className="description">
          Computer Science student exploring Artificial Intelligence,
          Computer Vision and Software Engineering.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">Explore my work ↗</a>
          <a href="#contact" className="secondary-btn">Get in touch</a>
        </div>
      </section>

      <section className="about" id="about">
        <p className="section-label">A LITTLE ABOUT ME</p>
        <h2>
          Curious mind. <span>Builder at heart.</span>
        </h2>
        <p className="about-text">
          I'm a Computer Science student focused on AI, computer vision
          and software development. I enjoy turning ideas into useful
          products and learning by building.
        </p>
      </section>
      <section className="projects" id="projects">
  <p className="section-label">WHAT I'VE BEEN BUILDING</p>

  <h2>Selected <span>Projects.</span></h2>

  <div className="project-grid">
    <div className="project-card">
      <p>01 / AI & SPORTS</p>
      <h3>Kinectra</h3>
      <p>Exploring AI-powered sports analytics and computer vision.</p>
    </div>

    <div className="project-card">
      <p>02 / WEB DEVELOPMENT</p>
      <h3>FitMeet</h3>
      <p>A fitness community platform built around connecting people.</p>
    </div>

    <div className="project-card">
      <p>03 / FINTECH</p>
      <h3>Budget Khata</h3>
      <p>A budgeting and expense tracking project developed during my internship.</p>
    </div>
  </div>
</section>
<section className="experience" id="experience">
  <p className="section-label">WHERE I'VE WORKED</p>

  <h2>Experience<span>.</span></h2>

  <div className="experience-card">
    <div>
      <h3>Software Development Intern</h3>
      <p className="company">Farmspherica</p>
      <p style={{ color: 'red' }}>TEST SECTION VISIBLE</p>
    </div>

    <p className="experience-description">
      Worked on a Budget Khata project, gaining practical
      experience in software development and problem-solving.
    </p>
  </div>
</section>
    </main>
  )
}

export default App
