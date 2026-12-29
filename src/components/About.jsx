import Reveal from './Reveal'

export default function About() {
  return (
    <Reveal
      as="section"
      id="about"
      className="about section panel"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about-grid">
          <div>
            <p className="section-label">CHARACTER PROFILE</p>
            <h2 id="about-heading" className="section-title">
              Developer <span className="text-gradient">Profile.</span>
            </h2>
            <div className="journey">
              <p>
                I'm a Computer Science student focused on AI, computer vision
                and software development. I enjoy turning ideas into useful
                products and learning by building.
              </p>
              <p>
                Currently specializing in CSE-AI, building my own universe
                through code — one system at a time.
              </p>
            </div>
          </div>

          <Reveal className="profile-card panel" threshold={0.2}>
            <div className="avatar">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <linearGradient id="avatarHair" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
                <path d="M 30 42 Q 60 30 90 42 Q 100 55 95 80 Q 90 95 60 95 Q 30 95 25 80 Q 20 55 30 42" fill="url(#avatarHair)" />
                <circle cx="60" cy="60" r="26" fill="#f3eaff" />
                <circle cx="48" cy="54" r="6" fill="#ffffff" />
                <circle cx="48" cy="54" r="2.5" fill="#0b0b0d" />
                <circle cx="72" cy="54" r="6" fill="#ffffff" />
                <circle cx="72" cy="54" r="2.5" fill="#0b0b0d" />
                <path d="M 48 70 Q 60 76 72 70" fill="none" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
                <path d="M 40 48 Q 60 42 80 48" fill="none" stroke="#c4b5fd" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <h3>Monika Sharma</h3>
            <div className="role">CSE-AI Student &amp; Developer</div>
            <p className="bio">
              Crafting interactive experiences at the intersection of AI and
              software engineering.
            </p>
            <div className="profile-stats">
              <div className="stat">
                <span className="value">AI · CV</span>
                <span className="label">Computer Vision</span>
              </div>
              <div className="stat">
                <span className="value">Web</span>
                <span className="label">Development</span>
              </div>
              <div className="stat">
                <span className="value">Fintech</span>
                <span className="label">Systems</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Reveal>
  )
}
