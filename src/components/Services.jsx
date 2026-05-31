import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const services = [
  {
    title: 'Identidade Visual Completa',
    description: 'Logo, paleta de cores, tipografia e brandbook. Tudo que sua marca precisa para se apresentar com coerência e elegância.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 48, height: 48 }}>
        <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M24 4v6M24 38v6M4 24h6M38 24h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10.1 10.1l4.24 4.24M33.66 33.66l4.24 4.24M10.1 37.9l4.24-4.24M33.66 14.34l4.24-4.24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Presença Digital',
    description: 'Sites responsivos, identidade em redes sociais e apresentações institucionais que comunicam valor em cada pixel.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 48, height: 48 }}>
        <rect x="4" y="8" width="40" height="28" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 44h16M24 36v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 20h20M14 26h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="34" cy="23" r="5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'Posicionamento de Marca',
    description: 'Estratégia de marca, naming, tom de voz e posicionamento de mercado para sua empresa ocupar o espaço que merece.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 48, height: 48 }}>
        <path d="M24 4L28.9 16.1H42L31.5 23.8L36.4 35.9L24 28.2L11.6 35.9L16.5 23.8L6 16.1H19.1L24 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M24 28v16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
]

const cardVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="services"
      ref={ref}
      style={{
        padding: '7rem 2rem',
        background: 'var(--color-surface)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{ color: 'var(--color-accent)', fontSize: '0.78rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            O que fazemos
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}>
            Serviços que constroem marcas
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
          }}
        >
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              variants={cardVariant}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="service-card"
              style={{
                background: 'var(--color-bg)',
                border: '1px solid rgba(200,169,110,0.1)',
                borderRadius: '8px',
                padding: '2.5rem 2rem',
                transition: 'border-color 0.3s, transform 0.3s',
              }}
            >
              <div style={{ color: 'var(--color-accent)', marginBottom: '1.5rem' }}>
                {service.icon}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem',
                  marginBottom: '0.75rem',
                  color: 'var(--color-text)',
                }}
              >
                {service.title}
              </h3>
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .service-card:hover {
          border-color: rgba(200,169,110,0.45) !important;
          transform: translateY(-4px);
        }
      `}</style>
    </section>
  )
}
