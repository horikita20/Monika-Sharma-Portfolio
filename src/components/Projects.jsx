import Reveal from './Reveal'

const PROJECTS = [
  {
    id: 'kinectra',
    number: '01',
    tag: 'AI & SPORTS',
    title: 'Kinectra',
    description:
      'Exploring AI-powered sports analytics and computer vision.',
    stack: ['AI', 'Computer Vision'],
  },
  {
    id: 'fitmeet',
    number: '02',
    tag: 'WEB DEVELOPMENT',
    title: 'FitMeet',
    description:
      'A fitness community platform built around connecting people.',
    stack: ['Web Development'],
  },
  {
    id: 'budget-khata',
    number: '03',
    tag: 'FINTECH',
    title: 'Budget Khata',
    description:
      'A budgeting and expense tracking project developed during my internship.',
    stack: ['Fintech', 'Expense Tracking'],
  },
]

export default function Projects() {
  return (
    <Reveal
      as="section"
      id="projects"
      className="projects section"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <p className="section-label">MISSION ARCHIVES</p>
        <h2 id="projects-heading" className="section-title">
          Game <span className="text-gradient">Missions.</span>
        </h2>
        <Reveal className="projects-grid" threshold={0.2}>
          {PROJECTS.map((project) => (
            <article key={project.id} className="mission-card panel" aria-labelledby={`mission-${project.id}`}>
              <div className="mission-header">
                <span className="mission-number">{project.number}</span>
                <span className="mission-tag">{project.tag}</span>
              </div>
              <div className="mission-body">
                <h3 id={`mission-${project.id}`} className="mission-title">
                  {project.title}
                </h3>
                <p className="mission-desc">{project.description}</p>
                <div className="mission-stack">
                  {project.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </Reveal>
        <p className="section-label projects-note">
          Project details reflect the information currently documented here.
        </p>
      </div>
    </Reveal>
  )
}
