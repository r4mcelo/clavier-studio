import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  { num: '01', title: 'Briefing', desc: 'Entendemos sua essência' },
  { num: '02', title: 'Conceito', desc: 'Criamos a identidade' },
  { num: '03', title: 'Refinamento', desc: 'Ajustamos com você' },
  { num: '04', title: 'Entrega', desc: 'Arquivos prontos para o mundo' },
]

export default function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="process"
      ref={ref}
      style={{ padding: '7rem 2rem', background: 'var(--color-surface)' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <p style={{ color: 'var(--color-accent)', fontSize: '0.78rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Como trabalhamos
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}>
            Nosso processo criativo
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0',
            position: 'relative',
          }}
          className="process-grid"
        >
          {/* Linha conectora animada */}
          <div style={{ position: 'absolute', top: '2.5rem', left: '12.5%', right: '12.5%', height: '1px', background: 'rgba(200,169,110,0.15)' }}>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, var(--color-accent) 0%, var(--color-accent-2) 100%)',
                transformOrigin: 'left',
              }}
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              style={{ padding: '0 1.5rem', textAlign: 'center' }}
            >
              {/* Número grande decorativo */}
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '5rem',
                  color: 'var(--color-accent)',
                  opacity: 0.15,
                  lineHeight: 1,
                  marginBottom: '-1rem',
                  letterSpacing: '-0.04em',
                }}
              >
                {step.num}
              </div>

              {/* Ponto da linha */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.15 }}
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: 'var(--color-accent)',
                    boxShadow: '0 0 16px rgba(200,169,110,0.6)',
                  }}
                />
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  color: 'var(--color-text)',
                  marginBottom: '0.5rem',
                }}
              >
                {step.title}
              </h3>
              <p style={{ color: 'var(--color-muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .process-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 2rem !important;
          }
          .process-grid > div:first-child { display: none; }
        }
        @media (max-width: 480px) {
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
