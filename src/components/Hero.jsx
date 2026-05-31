import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'

function GridBackground() {
  return (
    <svg
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        opacity: 0.06,
        pointerEvents: 'none',
      }}
    >
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#C8A96E" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
      {[...Array(6)].map((_, i) => (
        <line
          key={i}
          x1={`${(i + 1) * 14}%`}
          y1="0"
          x2={`${(i + 1) * 14}%`}
          y2="100%"
          stroke="#C8A96E"
          strokeWidth="0.3"
          strokeDasharray="4 8"
        />
      ))}
    </svg>
  )
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function Hero() {
  const ref = useRef(null)

  return (
    <section
      ref={ref}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '7rem 2rem 4rem',
      }}
    >
      <GridBackground />

      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(200,169,110,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        style={{ textAlign: 'center', maxWidth: '820px', zIndex: 1 }}
      >
        <motion.p
          variants={fadeUp}
          style={{
            color: 'var(--color-accent)',
            fontSize: '0.8rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            marginBottom: '1.5rem',
          }}
        >
          Identidade Visual · Branding · Design
        </motion.p>

        <motion.h1
          variants={fadeUp}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            marginBottom: '1.5rem',
            color: 'var(--color-text)',
          }}
        >
          Sua marca,
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            em composição perfeita.
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          style={{
            color: 'var(--color-muted)',
            fontSize: '1.1rem',
            lineHeight: 1.7,
            maxWidth: '560px',
            margin: '0 auto 2.5rem',
          }}
        >
          Criamos identidades visuais que transformam negócios em presenças digitais inesquecíveis.
        </motion.p>

        <motion.div
          variants={fadeUp}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <Link
            to="services"
            smooth
            duration={600}
            offset={-72}
            className="btn-secondary"
          >
            Como trabalhamos
          </Link>
          <Link
            to="contact"
            smooth
            duration={600}
            offset={-72}
            className="btn-primary"
          >
            Solicitar proposta
          </Link>
        </motion.div>
      </motion.div>

      <style>{`
        .btn-primary {
          background: var(--color-accent);
          color: var(--color-bg);
          padding: 0.9rem 2rem;
          border-radius: 4px;
          font-size: 0.9rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;
          text-decoration: none;
          display: inline-block;
        }
        .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }

        .btn-secondary {
          border: 1px solid rgba(200,169,110,0.4);
          color: var(--color-text);
          padding: 0.9rem 2rem;
          border-radius: 4px;
          font-size: 0.9rem;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: border-color 0.2s, transform 0.2s;
          text-decoration: none;
          display: inline-block;
        }
        .btn-secondary:hover {
          border-color: var(--color-accent);
          color: var(--color-accent);
          transform: translateY(-1px);
        }
      `}</style>
    </section>
  )
}
