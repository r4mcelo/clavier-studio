import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const projects = [
  {
    name: 'Mira & Co.',
    segment: 'Gastronomia',
    category: 'Gastronomia',
    gradient: 'linear-gradient(135deg, #1a0a00 0%, #3d1a00 50%, #c8603a 100%)',
    height: 280,
  },
  {
    name: 'Vex Systems',
    segment: 'Tech',
    category: 'Tech',
    gradient: 'linear-gradient(135deg, #020a1a 0%, #0a1a3d 50%, #1a5fc8 100%)',
    height: 220,
  },
  {
    name: 'Aurea Atelier',
    segment: 'Moda',
    category: 'Moda',
    gradient: 'linear-gradient(135deg, #1a1000 0%, #3d2800 50%, #c89a3a 100%)',
    height: 340,
  },
  {
    name: 'Clínica Serena',
    segment: 'Serviços',
    category: 'Serviços',
    gradient: 'linear-gradient(135deg, #001a10 0%, #003d28 50%, #3ac87a 100%)',
    height: 260,
  },
  {
    name: 'Nex Digital',
    segment: 'Tech',
    category: 'Tech',
    gradient: 'linear-gradient(135deg, #0d001a 0%, #260040 50%, #9a3ac8 100%)',
    height: 300,
  },
  {
    name: 'Folia Restaurante',
    segment: 'Gastronomia',
    category: 'Gastronomia',
    gradient: 'linear-gradient(135deg, #001a0d 0%, #003322 50%, #2a9a5c 100%)',
    height: 240,
  },
]

const categories = ['Todos', 'Gastronomia', 'Tech', 'Moda', 'Serviços']

export default function Portfolio() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [active, setActive] = useState('Todos')

  const filtered = active === 'Todos' ? projects : projects.filter(p => p.category === active)

  return (
    <section id="portfolio" ref={ref} style={{ padding: '7rem 2rem', background: 'var(--color-bg)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <p style={{ color: 'var(--color-accent)', fontSize: '0.78rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Trabalhos
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}>
            Marcas que construímos
          </h2>
        </motion.div>

        {/* Filtros */}
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                padding: '0.4rem 1.1rem',
                borderRadius: '100px',
                border: '1px solid',
                borderColor: active === cat ? 'var(--color-accent)' : 'rgba(200,169,110,0.2)',
                background: active === cat ? 'var(--color-accent)' : 'transparent',
                color: active === cat ? 'var(--color-bg)' : 'var(--color-muted)',
                fontSize: '0.82rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontFamily: 'var(--font-body)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid assimétrico */}
        <div
          style={{
            columns: '2',
            columnGap: '1.5rem',
          }}
          className="portfolio-grid"
        >
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.name}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="portfolio-card"
                style={{
                  position: 'relative',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  marginBottom: '1.5rem',
                  breakInside: 'avoid',
                  height: project.height,
                  background: project.gradient,
                  cursor: 'pointer',
                }}
              >
                <div
                  className="portfolio-overlay"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(10,10,15,0.7)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.3s',
                  }}
                >
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--color-text)', marginBottom: '0.25rem' }}>
                    {project.name}
                  </p>
                  <p style={{ color: 'var(--color-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>
                    {project.segment}
                  </p>
                  <span style={{ color: 'var(--color-accent)', fontSize: '0.8rem', borderBottom: '1px solid var(--color-accent)', paddingBottom: '2px' }}>
                    Ver case →
                  </span>
                </div>

                {/* Label sempre visível */}
                <div style={{ position: 'absolute', bottom: '1rem', left: '1rem' }}>
                  <span style={{
                    background: 'rgba(10,10,15,0.7)',
                    color: 'var(--color-accent)',
                    fontSize: '0.75rem',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '100px',
                    letterSpacing: '0.08em',
                  }}>
                    {project.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        .portfolio-card:hover .portfolio-overlay {
          opacity: 1 !important;
        }
        @media (max-width: 640px) {
          .portfolio-grid { columns: 1 !important; }
        }
      `}</style>
    </section>
  )
}
