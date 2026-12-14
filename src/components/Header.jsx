import { useState } from 'react'

const links = [
  ['#home', 'الرئيسية'],
  ['#about', 'نبذة عني'],
  ['#skills', 'المهارات'],
  ['#contact', 'تواصل'],
]

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <a
        href="#home"
        className="logo"
        onClick={() => setMenuOpen(false)}
      >
        <span className="logo-mark">
          AJ<span>.</span>
        </span>

        <span className="logo-name">
          Ammar <b>JR</b>
        </span>
      </a>

      <button
        className={`menu-toggle ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="تبديل القائمة"
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {links.map(([href, label]) => (
          <a
            key={href}
            href={href}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>

      <a href="#contact" className="header-cta">
        ابدأ محادثة <span>↗</span>
      </a>
    </header>
  )
}

export default Header