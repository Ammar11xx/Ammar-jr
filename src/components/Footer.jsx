import { profile } from '../data/portfolio'

const Footer = () => (
  <footer className="footer section-shell">
    <a href="#home" className="logo">
      <span className="logo-mark">
        AJ<span>.</span>
      </span>

      <span className="logo-name">
        Ammar <b>JR</b>
      </span>
    </a>

    <p>أصمم. أبني. أطور.</p>

    <div className="footer-links">
      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
      >
        GitHub ↗
      </a>
    </div>

    <span className="copyright">
      © {new Date().getFullYear()} {profile.brand}
    </span>
  </footer>
)

export default Footer