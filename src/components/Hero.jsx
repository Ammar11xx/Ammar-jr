import { profile } from '../data/portfolio'

function Hero() {
  return (
    <section className="hero">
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

        <div className="code-window">
          <div className="window-top">
            <div className="window-dots">
              <i></i>
              <i></i>
              <i></i>
            </div>

            <span>developer.js</span>
            <span className="window-lock">● Online</span>
          </div>

          <div className="code-content">
            <div className="code-line">
              <span className="line-no">01</span>
              <span className="code-purple">const</span> developer = {'{'}
            </div>

            <div className="code-line indent">
              <span className="line-no">02</span>
              name: <span className="code-green">'{profile.name}'</span>,
            </div>

            <div className="code-line indent">
              <span className="line-no">03</span>
              role: <span className="code-green">'Full Stack Developer'</span>,
            </div>

            <div className="code-line indent">
              <span className="line-no">04</span>
              frontend: <span className="code-blue">'React'</span>,
            </div>

            <div className="code-line indent">
              <span className="line-no">05</span>
              backend: <span className="code-blue">'Node.js'</span>,
            </div>

            <div className="code-line indent">
              <span className="line-no">06</span>
              database: <span className="code-blue">'MongoDB'</span>,
            </div>

            <div className="code-line indent">
              <span className="line-no">07</span>
              passion: <span className="code-green">'Building products'</span>
            </div>

            <div className="code-line">
              <span className="line-no">08</span>
              {'}'}
              <span className="code-cursor">▋</span>
            </div>
          </div>

          <div className="window-bottom">
            <span>
              <i></i>
              Ready to build something great
            </span>

            <span>JavaScript</span>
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
      </div>

      <div className="scroll-cue">
        SCROLL TO EXPLORE <span></span>
      </div>
    </section>
  )
}

export default Hero