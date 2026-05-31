import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'

const navLinks = [
  { to: 'services', label: 'Serviços' },
  { to: 'process', label: 'Processo' },
  { to: 'contact', label: 'Contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '0 2rem',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.3s, border-bottom 0.3s',
        background: scrolled ? 'rgba(10,10,15,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(200,169,110,0.15)' : '1px solid transparent',
      }}
    >
      <a
        href="#"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.5rem',
          color: 'var(--color-accent)',
          letterSpacing: '-0.03em',
          textDecoration: 'none',
        }}
      >
        Clavier<span style={{ color: 'var(--color-accent-2)' }}>.</span>
      </a>

      <ul
        style={{
          display: 'flex',
          gap: '2.5rem',
          listStyle: 'none',
          margin: 0,
          padding: 0,
        }}
        className="nav-desktop-links"
      >
        {navLinks.map(link => (
          <li key={link.to}>
            <Link
              to={link.to}
              smooth
              duration={600}
              offset={-72}
              className="nav-link"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        to="contact"
        smooth
        duration={600}
        offset={-72}
        className="nav-cta"
      >
        Começar projeto
      </Link>

      <style>{`
        .nav-link {
          color: var(--color-muted);
          font-size: 0.9rem;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: color 0.2s;
          text-decoration: none;
        }
        .nav-link:hover { color: var(--color-text); }

        .nav-cta {
          border: 1px solid var(--color-accent);
          color: var(--color-accent);
          padding: 0.5rem 1.25rem;
          border-radius: 4px;
          font-size: 0.85rem;
          letter-spacing: 0.06em;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
          text-decoration: none;
        }
        .nav-cta:hover {
          background: var(--color-accent);
          color: var(--color-bg);
        }

        @media (max-width: 768px) {
          .nav-desktop-links { display: none !important; }
          .nav-cta { display: none !important; }
        }
      `}</style>
    </motion.nav>
  )
}
