import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const testimonials = [
  {
    name: 'Fernanda Oliveira',
    company: 'Mira & Co. — Gastronomia',
    initials: 'FO',
    color: '#c8603a',
    text: 'A Clavier transformou completamente a percepção do nosso restaurante. Clientes novos frequentemente comentam que nos escolheram pela identidade visual antes mesmo de conhecer nosso cardápio.',
  },
  {
    name: 'Ricardo Pires',
    company: 'Vex Systems — Tech',
    initials: 'RP',
    color: '#1a5fc8',
    text: 'Processo impecável, do briefing à entrega. A equipe entendeu exatamente o equilíbrio entre modernidade e credibilidade que precisávamos. O brandbook chegou com um nível de detalhe que nunca esperávamos.',
  },
  {
    name: 'Camila Matos',
    company: 'Aurea Atelier — Moda',
    initials: 'CM',
    color: '#c89a3a',
    text: 'Minha marca finalmente parece com o que eu sempre quis que ela fosse. O cuidado com cada detalhe tipográfico e a paleta de cores foi algo que me surpreendeu desde a primeira apresentação de conceito.',
  },
]

function Stars() {
  return (
    <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem' }}>
      {[...Array(5)].map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="var(--color-accent)" style={{ width: 16, height: 16 }}>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="testimonials"
      ref={ref}
      style={{ padding: '7rem 2rem', background: 'var(--color-bg)' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{ color: 'var(--color-accent)', fontSize: '0.78rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Depoimentos
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}>
            O que nossos clientes dizem
          </h2>
        </motion.div>

        {/* Carrossel com scroll-snap */}
        <div
          style={{
            display: 'flex',
            gap: '1.5rem',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollBehavior: 'smooth',
            paddingBottom: '1rem',
            cursor: 'grab',
          }}
          className="testimonials-scroll"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              style={{
                minWidth: '340px',
                flex: '0 0 340px',
                scrollSnapAlign: 'start',
                background: 'var(--color-surface)',
                border: '1px solid rgba(200,169,110,0.12)',
                borderRadius: '8px',
                padding: '2rem',
              }}
            >
              <Stars />
              <p style={{ color: 'var(--color-muted)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '1.5rem', fontStyle: 'italic' }}>
                &ldquo;{t.text}&rdquo;
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: t.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1rem',
                    color: '#fff',
                    flexShrink: 0,
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div style={{ color: 'var(--color-text)', fontSize: '0.9rem', fontWeight: 500 }}>{t.name}</div>
                  <div style={{ color: 'var(--color-muted)', fontSize: '0.78rem' }}>{t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .testimonials-scroll::-webkit-scrollbar { height: 4px; }
        .testimonials-scroll::-webkit-scrollbar-track { background: rgba(200,169,110,0.05); }
        .testimonials-scroll::-webkit-scrollbar-thumb { background: rgba(200,169,110,0.3); border-radius: 2px; }
        @media (min-width: 1100px) {
          .testimonials-scroll { flex-wrap: wrap; overflow-x: visible; }
          .testimonials-scroll > div { flex: 1 1 300px; min-width: 0 !important; }
        }
      `}</style>
    </section>
  )
}
