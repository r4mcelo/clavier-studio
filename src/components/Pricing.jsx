import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-scroll'

const plans = [
  {
    name: 'Essencial',
    price: 'R$ 1.490',
    period: 'único',
    highlight: false,
    badge: null,
    items: ['Logotipo principal', 'Paleta de cores', 'Tipografia', 'Manual básico de uso', 'Arquivos em todos os formatos'],
  },
  {
    name: 'Profissional',
    price: 'R$ 3.290',
    period: 'único',
    highlight: true,
    badge: 'Mais escolhido',
    items: ['Tudo do Essencial', 'Brandbook completo', 'Site one-page', 'Templates para redes sociais', 'Apresentação institucional', 'Suporte por 30 dias'],
  },
  {
    name: 'Premium',
    price: 'Sob consulta',
    period: '',
    highlight: false,
    badge: null,
    items: ['Identidade visual completa', 'Estratégia de marca', 'Naming e tom de voz', 'Ecossistema digital completo', 'Suporte dedicado', 'Revisões ilimitadas'],
  },
]

export default function Pricing() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="pricing"
      ref={ref}
      style={{ padding: '7rem 2rem', background: 'var(--color-surface)' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{ color: 'var(--color-accent)', fontSize: '0.78rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Investimento
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}>
            Planos transparentes
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
            alignItems: 'center',
          }}
          className="pricing-grid"
        >
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              style={{
                position: 'relative',
                background: plan.highlight ? 'var(--color-bg)' : 'rgba(17,17,24,0.6)',
                border: plan.highlight ? '1px solid var(--color-accent)' : '1px solid rgba(200,169,110,0.1)',
                borderRadius: '10px',
                padding: plan.highlight ? '3rem 2rem' : '2.5rem 2rem',
                transform: plan.highlight ? 'scale(1.04)' : 'scale(1)',
                boxShadow: plan.highlight ? '0 0 40px rgba(200,169,110,0.12)' : 'none',
              }}
            >
              {plan.badge && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-14px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--color-accent)',
                    color: 'var(--color-bg)',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '0.3rem 0.9rem',
                    borderRadius: '100px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {plan.badge}
                </div>
              )}

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem',
                  color: plan.highlight ? 'var(--color-accent)' : 'var(--color-text)',
                  marginBottom: '0.75rem',
                }}
              >
                {plan.name}
              </h3>

              <div style={{ marginBottom: '2rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: plan.price === 'Sob consulta' ? '1.5rem' : '2.5rem',
                    color: 'var(--color-text)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {plan.price}
                </span>
                {plan.period && (
                  <span style={{ color: 'var(--color-muted)', fontSize: '0.8rem', marginLeft: '0.3rem' }}>
                    / pagamento {plan.period}
                  </span>
                )}
              </div>

              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
                {plan.items.map(item => (
                  <li
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      color: 'var(--color-muted)',
                      fontSize: '0.88rem',
                      marginBottom: '0.6rem',
                    }}
                  >
                    <svg viewBox="0 0 16 16" fill="none" style={{ width: 14, height: 14, flexShrink: 0 }}>
                      <path d="M2 8l4 4 8-8" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                to="contact"
                smooth
                duration={600}
                offset={-72}
                style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '0.8rem',
                  borderRadius: '4px',
                  border: '1px solid var(--color-accent)',
                  background: plan.highlight ? 'var(--color-accent)' : 'transparent',
                  color: plan.highlight ? 'var(--color-bg)' : 'var(--color-accent)',
                  fontSize: '0.88rem',
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  textDecoration: 'none',
                }}
                className="pricing-btn"
              >
                Quero este plano
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .pricing-btn:hover {
          background: var(--color-accent) !important;
          color: var(--color-bg) !important;
        }
        @media (max-width: 900px) {
          .pricing-grid { grid-template-columns: 1fr !important; max-width: 420px; margin: 0 auto; }
          .pricing-grid > div { transform: none !important; }
        }
      `}</style>
    </section>
  )
}
