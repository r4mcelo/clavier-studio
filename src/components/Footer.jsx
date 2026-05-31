import { Link } from 'react-scroll'

const columns = [
  {
    title: 'Serviços',
    links: ['Identidade Visual', 'Presença Digital', 'Posicionamento de Marca', 'Brandbook'],
  },
  {
    title: 'Empresa',
    links: ['Sobre nós', 'Processo', 'Blog'],
  },
  {
    title: 'Contato',
    links: ['Solicitar proposta', 'Parcerias', 'FAQ', 'Política de privacidade'],
  },
]

function BehanceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 18, height: 18 }}>
      <path d="M7.443 5.35c.639 0 1.23.05 1.77.198.539.099.978.297 1.37.594.39.247.686.594.883 1.039.197.445.295.99.295 1.583 0 .693-.148 1.287-.493 1.731-.296.446-.788.84-1.378 1.089.838.247 1.477.693 1.87 1.286.394.594.592 1.336.592 2.176 0 .644-.099 1.237-.345 1.73-.247.495-.59.94-1.03 1.286-.44.347-.935.594-1.523.74-.539.149-1.129.198-1.77.198H0V5.35h7.443zm-.394 5.49c.54 0 .982-.148 1.324-.395.344-.247.493-.643.493-1.14 0-.297-.05-.544-.148-.742-.099-.198-.247-.346-.444-.445-.197-.1-.394-.148-.64-.198-.245-.05-.49-.05-.787-.05H2.95v2.97h4.099zm.197 5.787c.296 0 .59-.05.836-.099.246-.05.493-.148.69-.296a1.46 1.46 0 00.493-.544c.099-.198.148-.495.148-.792 0-.594-.148-1.04-.492-1.336-.346-.247-.788-.396-1.378-.396H2.95v3.463h4.296zm10.54-.791c.344.346.884.544 1.573.544.493 0 .934-.148 1.278-.395.344-.247.59-.544.69-.84h2.46c-.394 1.188-1.032 2.03-1.868 2.573-.836.494-1.868.792-3.044.792-.836 0-1.573-.148-2.261-.395a4.607 4.607 0 01-1.67-1.089 4.698 4.698 0 01-1.032-1.73c-.246-.693-.345-1.435-.345-2.227 0-.791.099-1.534.345-2.227a4.698 4.698 0 011.032-1.73 5.038 5.038 0 011.67-1.09c.688-.296 1.376-.444 2.163-.444.887 0 1.67.198 2.31.594.64.396 1.18.94 1.573 1.583.394.644.69 1.386.836 2.177.05.395.099.79.099 1.237h-7.394c0 .692.197 1.287.59 1.633zm2.706-4.502c-.295-.297-.787-.494-1.327-.494-.394 0-.688.099-.984.247a1.945 1.945 0 00-.59.594 1.958 1.958 0 00-.296.692c-.05.198-.099.396-.099.544h4.001c-.05-.693-.41-1.287-.705-1.583zM15.01 5.844h5.62v1.435H15.01V5.844z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-accent)', position: 'relative' }}>
      {/* Linha decorativa dourada */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, var(--color-accent) 50%, transparent 100%)',
        }}
      />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '4rem 2rem 2rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr repeat(3, 1fr)',
            gap: '3rem',
            marginBottom: '3rem',
          }}
          className="footer-grid"
        >
          {/* Marca */}
          <div>
            <a
              href="#"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
                color: 'var(--color-accent)',
                letterSpacing: '-0.03em',
                textDecoration: 'none',
                display: 'block',
                marginBottom: '0.75rem',
              }}
            >
              Clavier<span style={{ color: 'var(--color-accent-2)' }}>.</span>
            </a>
            <p style={{ color: 'var(--color-muted)', fontSize: '0.88rem', lineHeight: 1.7, maxWidth: '220px', marginBottom: '1.5rem' }}>
              A identidade que faz o mundo te ouvir.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {[
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: 18, height: 18 }}>
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  ),
                  href: '#',
                  label: 'Instagram',
                },
                { icon: <BehanceIcon />, href: '#', label: 'Behance' },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 18, height: 18 }}>
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                  href: '#',
                  label: 'LinkedIn',
                },
              ].map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  style={{
                    width: '38px',
                    height: '38px',
                    border: '1px solid rgba(200,169,110,0.2)',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-muted)',
                    transition: 'border-color 0.2s, color 0.2s',
                    textDecoration: 'none',
                  }}
                  className="social-icon"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Colunas de links */}
          {columns.map(col => (
            <div key={col.title}>
              <h4 style={{ color: 'var(--color-text)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {col.links.map(link => (
                  <li key={link} style={{ marginBottom: '0.7rem' }}>
                    <a
                      href="#"
                      style={{ color: 'var(--color-muted)', fontSize: '0.88rem', textDecoration: 'none', transition: 'color 0.2s' }}
                      className="footer-link"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(200,169,110,0.08)',
            paddingTop: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <p style={{ color: 'var(--color-muted)', fontSize: '0.8rem' }}>
            © 2025 Clavier Studio. Todos os direitos reservados.
          </p>
          <p style={{ color: 'rgba(107,107,122,0.5)', fontSize: '0.75rem' }}>
            Feito com atenção a cada detalhe.
          </p>
        </div>
      </div>

      <style>{`
        .social-icon:hover {
          border-color: var(--color-accent) !important;
          color: var(--color-accent) !important;
        }
        .footer-link:hover { color: var(--color-text) !important; }
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
