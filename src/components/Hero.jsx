import { profile } from '../data/portfolio'
import ammarImage from '../assets/ammar.jpg'

function Hero() {
  return (
    <section className="hero hero-bold">
      <div className="hero-copy">
        <span className="eyebrow">
          <span className="status-dot"></span>
          Available for opportunities
        </span>

        <p className="hero-kicker">مرحباً، أنا</p>

        <h1>
          {profile.name}
          <span className="gradient-text">.</span>
        </h1>

        <h2>{profile.role}</h2>

        <p className="hero-description">
          {profile.description}
        </p>

        <div className="hero-actions">
          <a href="#contact" className="button button-primary">
            تواصل معي <span>↗</span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="button button-ghost"
          >
            GitHub <span>↗</span>
          </a>
        </div>

        <div className="hero-meta">
          <div>
            <strong>01</strong>
            <span>Frontend Development</span>
          </div>

          <div>
            <strong>02</strong>
            <span>Backend Development</span>
          </div>

          <div>
            <strong>03</strong>
            <span>Database Design</span>
          </div>
        </div>
      </div>

      <div className="hero-art">
        <div className="hero-glow"></div>

        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <div className="hero-photo">
          <img
            src={ammarImage}
            alt="عمار - Junior Full Stack Developer"
            className="hero-photo-image"
          />

          <div className="hero-photo-overlay"></div>

          <div className="hero-photo-caption">
            <span className="status-dot"></span>
            Building my future with code
          </div>
        </div>

        <div className="floating-chip chip-react">
          <b>✦</b> React
        </div>

        <div className="floating-chip chip-node">
          <b>⬡</b> Node.js
        </div>

        <div className="floating-chip chip-db">
          <b>◈</b> MongoDB
        </div>

        <div className="hero-floating-label">
          <span>01</span>
          DEVELOPER PORTFOLIO
        </div>
      </div>

      <div className="scroll-cue">
        SCROLL TO EXPLORE <span></span>
      </div>
    </section>
  )
}

export default Hero