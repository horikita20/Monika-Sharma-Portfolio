import { useState } from 'react'
import Reveal from './Reveal'

const SKILLS = [
  {
    id: 'ai-computer-vision',
    name: 'AI & Computer Vision',
    rank: 'S',
    tag: 'MISSION: KINECTRA',
    icon: (
      <path d="M34 10 Q30 10 26 14 Q22 18 22 22 Q22 26 26 30 Q30 34 34 34 Q38 34 42 30 Q46 26 46 22 Q46 18 42 14 Q38 10 34 10 Z" />
    ),
    desc: 'AI-powered analytics and computer vision systems, built during the Kinectra project.',
  },
  {
    id: 'web-development',
    name: 'Web Development',
    rank: 'A',
    tag: 'MISSION: FITMEET',
    icon: (
      <path d="M10 20 L10 6 L14 10 L18 6 L18 20" />
    ),
    desc: 'Community-focused web platforms, built with the FitMeet project.',
  },
  {
    id: 'fintech-systems',
    name: 'Fintech Systems',
    rank: 'A',
    tag: 'MISSION: BUDGET KHATA',
    icon: (
      <path d="M8 10 H36 V30 H8 Z M10 14 H34 M12 18 H32" />
    ),
    desc: 'Budgeting and expense tracking software developed during my internship.',
  },
  {
    id: 'software-engineering',
    name: 'Software Engineering',
    rank: 'B',
    tag: 'CORE COMPETENCY',
    icon: (
      <path d="M22 8 L26 14 L32 14 L28 18 L30 24 L26 20 L22 24 L24 18 L20 14 L26 14 Z" />
    ),
    desc: 'End-to-end software development and problem-solving experience.',
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    rank: 'B',
    tag: 'INTERNSHIP: FARMSPHERICA',
    icon: (
      <path d="M22 10 L30 18 L22 26 L14 18 Z M22 18 L30 18" />
    ),
    desc: 'Practical problem-solving gained while building Budget Khata.',
  },
  {
    id: 'product-thinking',
    name: 'Product Thinking',
    rank: 'C',
    tag: 'MINDSET',
    icon: (
      <path d="M10 22 C10 22 10 10 22 10 C34 10 34 22 34 22 L22 32 Z" />
    ),
    desc: 'Turning ideas into useful products by learning by building.',
  },
]

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState(null)

  return (
    <Reveal
      as="section"
      id="skills"
      className="skills section"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <p className="section-label">SKILL INVENTORY</p>
        <h2 id="skills-heading" className="section-title">
          Skill <span className="text-gradient">Tree.</span>
        </h2>
        <Reveal className="skill-tree" threshold={0.2}>
          <div className="tree-line" aria-hidden="true" />
          <div className="skills-grid">
            {SKILLS.map((skill) => (
              <button
                key={skill.id}
                className={`skill-slot${activeSkill === skill.id ? ' active' : ''}`}
                type="button"
                aria-label={`${skill.name}, rank ${skill.rank}. ${skill.desc}`}
                aria-expanded={activeSkill === skill.id}
                aria-controls={`${skill.id}-description`}
                onClick={() =>
                  setActiveSkill((current) =>
                    current === skill.id ? null : skill.id,
                  )
                }
              >
                <div className="skill-icon">
                  <svg
                    viewBox="0 0 44 44"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {skill.icon}
                  </svg>
                </div>
                <div className="skill-name">{skill.name}</div>
                <div className="skill-rank">Rank {skill.rank}</div>
                <div className="skill-reveal">
                  <div className="tag">{skill.tag}</div>
                  <p id={`${skill.id}-description`}>{skill.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </Reveal>
  )
}
