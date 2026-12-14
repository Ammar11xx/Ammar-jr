import { profile } from '../data/portfolio'

const Contact = () => (
  <section
    className="section section-shell contact-section"
    id="contact"
  >
    <div className="contact-box">
      <span className="section-index">03 / CONTACT</span>

      <p className="contact-eyebrow">
        لديك فكرة؟
      </p>

      <h2>
        لنبنِ شيئاً <span className="gradient-text">مميزاً.</span>
      </h2>

      <p className="contact-copy">
        إذا كان لديك مشروع ويب أو ترغب في التعاون،
        يسعدني أن أسمع منك ونتحدث عن الفكرة.
      </p>

      <div className="contact-actions">
        <a
          className="button button-primary"
          href={`mailto:${profile.email}`}
        >
          راسلني عبر البريد <span>↗</span>
        </a>

        <a
          className="button button-ghost"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub <span>↗</span>
        </a>
      </div>
      <div className="contact-phone">
        <a href={`tel:${profile.phone}`}>
          {profile.phone}
        </a>
      </div>

      <div className="contact-email">
        {profile.email}
      </div>
    </div>
  </section>
)

export default Contact