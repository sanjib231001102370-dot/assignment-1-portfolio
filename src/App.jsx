import './App.css'

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Sanjib.</h2>
      <div>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section id="home" className="section">
      <h1>Hi, I'm Sanjib</h1>
      <h2>Frontend Developer</h2>
      <p>BCA Student | Web Development Enthusiast</p>
      <a href="#contact">Contact Me</a>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>
      <p>
        I am a BCA student at Techno India University.
        I enjoy learning web development and building
        creative and responsive websites.
      </p>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="section">
      <h2>Education</h2>
      <div className="info-card">
        <h3>Bachelor of Computer Applications</h3>
        <p>Techno India University</p>
        <p>Currently Pursuing</p>
      </div>
    </section>
  )
}

function Skills() {
  const skills = [
    { name: 'HTML5', level: 'Intermediate' },
    { name: 'CSS3', level: 'Intermediate' },
    { name: 'JavaScript', level: 'Beginner' },
    { name: 'React.js', level: 'Learning' },
    { name: 'Git', level: 'Beginner' },
    { name: 'GitHub', level: 'Beginner' }
  ]

  return (
    <section id="skills" className="section">
      <h2>My Skills</h2>
      <p>Technologies and tools I am learning.</p>

      <div className="skills-grid">
        {skills.map(skill => (
          <div className="skill-card" key={skill.name}>
            <h3>{skill.name}</h3>
            <p>{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  const projects = [
    {
      title: 'Student Result Management System',
      description: 'A frontend application for managing student records and displaying academic results.',
      technologies: 'HTML, CSS, JavaScript'
    },
    {
      title: 'Personal Portfolio Website',
      description: 'A responsive portfolio website showcasing my skills and projects.',
      technologies: 'React, CSS, JavaScript'
    }
  ]

  return (
    <section id="projects" className="section">
      <h2>My Projects</h2>

      <div className="projects-grid">
        {projects.map(project => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span>{project.technologies}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact Me</h2>
      <p>
        Email: <a href="mailto:sanjibmukhopadhyay438@gmail.com">
          sanjibmukhopadhyay438@gmail.com
        </a>
      </p>
      <p>
        GitHub: <a
          href="https://github.com/sanjib231001102370-dot"
          target="_blank"
          rel="noreferrer"
        >
          sanjib231001102370-dot
        </a>
      </p>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Sanjib. All Rights Reserved.</p>
    </footer>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}

export default App