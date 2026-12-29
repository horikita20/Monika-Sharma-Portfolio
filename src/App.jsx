import './App.css'
import About from './components/About'
import CanvasParticles from './components/CanvasParticles'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'

function App() {
  return (
    <>
      <CanvasParticles />
      <div className="app-shell">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <footer className="site-footer">
          <span>MONIKA<span className="text-gradient">.EXE</span></span>
          <span>Building my own universe through code.</span>
        </footer>
      </div>
    </>
  )
}

export default App
