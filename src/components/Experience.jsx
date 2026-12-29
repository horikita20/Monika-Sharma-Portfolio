import Reveal from './Reveal'

const ACHIEVEMENTS = [
  {
    role: 'Software Development Intern',
    org: 'Farmspherica',
    tag: 'INTERNSHIP',
    text:
      'Worked on a Budget Khata project, gaining practical experience in software development and problem-solving.',
  },
]

export default function Experience() {
  return (
    <Reveal
      as="section"
      id="experience"
      className="experience section"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <p className="section-label">ACHIEVEMENT LOG</p>
        <h2 id="experience-heading" className="section-title">
          Experience <span className="text-gradient">Unlocked.</span>
        </h2>
        <Reveal className="timeline" threshold={0.2}>
          {ACHIEVEMENTS.map((achievement, index) => (
            <div key={index} className="achievement">
              <div className="achievement-node">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2L15 6L20 6L17 10L18 14L12 16L6 14L7 10L4 6L9 6L12 2Z" fill="currentColor" />
                </svg>
              </div>
              <div className="achievement-content">
                <div className="unlocked">Achievement Unlocked</div>
                <div className="achievement-meta">
                  <h3 className="achievement-title">{achievement.role}</h3>
                  <span className="achievement-org">{achievement.org}</span>
                  <span className="achievement-date">{achievement.tag}</span>
                </div>
                <p className="achievement-text">{achievement.text}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </Reveal>
  )
}
