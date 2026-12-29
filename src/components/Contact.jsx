import { useState } from 'react'
import Reveal from './Reveal'

export default function Contact() {
  const [transmission, setTransmission] = useState(null)

  const handleSend = async (event) => {
    event.preventDefault()
    const message = new FormData(event.currentTarget).get('signal')

    try {
      await navigator.clipboard.writeText(message)
      setTransmission('TRANSMISSION COPIED — Your message is ready to paste.')
    } catch {
      setTransmission('Clipboard unavailable — select and copy your message manually.')
    }
  }

  return (
    <Reveal
      as="section"
      id="contact"
      className="contact section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <p className="section-label">COMMUNICATION TERMINAL</p>
        <h2 id="contact-heading" className="section-title">
          Establish <span className="text-gradient">Contact.</span>
        </h2>
        <Reveal className="contact-panel" threshold={0.2}>
          <div className="terminal">
            <div className="terminal-header">
              <div className="terminal-dots">
                <div className="r" aria-hidden="true" />
                <div className="y" aria-hidden="true" />
                <div className="g" aria-hidden="true" />
              </div>
              <span className="terminal-title">monika.sh@monika.exe</span>
            </div>

            <div className="contact-grid">
              <div className="contact-item">
                <span className="contact-label">GitHub</span>
                <span className="contact-value">
                  <a href="https://github.com/horikita20" target="_blank" rel="noopener noreferrer">
                    github.com/horikita20
                  </a>
                </span>
              </div>
              <div className="contact-item">
                <span className="contact-label">Portfolio Source</span>
                <span className="contact-value">
                  <a href="https://github.com/horikita20/Monika-Sharma-Portfolio" target="_blank" rel="noopener noreferrer">
                    Monika-Sharma-Portfolio
                  </a>
                </span>
              </div>
              <div className="contact-item">
                <span className="contact-label">Message</span>
                <span className="contact-value">Send a signal below</span>
              </div>
            </div>

            <form onSubmit={handleSend} className="transmission-form">
              <label htmlFor="signal" className="contact-label">
                Transmission
              </label>
              <textarea
                id="signal"
                name="signal"
                rows="3"
                required
                placeholder="Type your message..."
              />
              <button type="submit" className="btn-outline">
                Copy Signal
              </button>
            </form>

            {transmission && (
              <p className="transmission-status" role="status">
                {transmission}
              </p>
            )}
          </div>
        </Reveal>
        <p className="section-label contact-note">
          Contact details shown are those present in the project repository.
        </p>
      </div>
    </Reveal>
  )
}
