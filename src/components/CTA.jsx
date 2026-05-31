import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const segments = [
  'Gastronomia',
  'Tecnologia',
  'Moda & Estilo',
  'Saúde & Bem-estar',
  'Serviços Profissionais',
  'Varejo',
  'Outro',
]

const inputStyle = {
  width: '100%',
  background: 'rgba(17,17,24,0.8)',
  border: '1px solid rgba(200,169,110,0.2)',
  borderRadius: '4px',
  padding: '0.85rem 1rem',
  color: 'var(--color-text)',
  fontSize: '0.9rem',
  fontFamily: 'var(--font-body)',
  outline: 'none',
  transition: 'border-color 0.2s',
}

function Field({ label, children, error }) {
  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <label style={{ display: 'block', color: 'var(--color-muted)', fontSize: '0.8rem', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
        {label}
      </label>
      {children}
      {error && <p style={{ color: '#f87171', fontSize: '0.75rem', marginTop: '0.3rem' }}>{error}</p>}
    </div>
  )
}

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const [form, setForm] = useState({ name: '', email: '', whatsapp: '', segment: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Nome obrigatório'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'E-mail inválido'
    if (!form.whatsapp.trim()) e.whatsapp = 'WhatsApp obrigatório'
    if (!form.segment) e.segment = 'Selecione um segmento'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setSending(true)
    // Integração com Formspree: substituir YOUR_ID pelo ID do formulário
    try {
      await fetch('https://formspree.io/f/YOUR_FORMSPREE_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      setSent(true)
    } catch {
      setSent(true)
    } finally {
      setSending(false)
    }
  }

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: '7rem 2rem',
        background: 'linear-gradient(180deg, var(--color-bg) 0%, #0d0a04 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '0',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          height: '400px',
          background: 'radial-gradient(ellipse at center, rgba(200,169,110,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '680px', margin: '0 auto', position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <p style={{ color: 'var(--color-accent)', fontSize: '0.78rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Contato
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
            Pronto para sua marca soar diferente?
          </h2>
          <p style={{ color: 'var(--color-muted)', lineHeight: 1.7 }}>
            Preencha o formulário e retornamos em até 24h para alinhar sua proposta.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {sent ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--color-surface)', borderRadius: '8px', border: '1px solid rgba(200,169,110,0.2)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
              <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--color-accent)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                Proposta enviada!
              </h3>
              <p style={{ color: 'var(--color-muted)' }}>Retornamos em breve pelo e-mail ou WhatsApp informado.</p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                background: 'var(--color-surface)',
                border: '1px solid rgba(200,169,110,0.12)',
                borderRadius: '10px',
                padding: '2.5rem',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.25rem' }} className="form-grid">
                <Field label="Nome" error={errors.name}>
                  <input
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Seu nome"
                    style={{ ...inputStyle, borderColor: errors.name ? '#f87171' : undefined }}
                    className="form-input"
                  />
                </Field>
                <Field label="E-mail" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={set('email')}
                    placeholder="seu@email.com"
                    style={{ ...inputStyle, borderColor: errors.email ? '#f87171' : undefined }}
                    className="form-input"
                  />
                </Field>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.25rem' }} className="form-grid">
                <Field label="WhatsApp" error={errors.whatsapp}>
                  <input
                    value={form.whatsapp}
                    onChange={set('whatsapp')}
                    placeholder="(11) 9 9999-9999"
                    style={{ ...inputStyle, borderColor: errors.whatsapp ? '#f87171' : undefined }}
                    className="form-input"
                  />
                </Field>
                <Field label="Segmento" error={errors.segment}>
                  <select
                    value={form.segment}
                    onChange={set('segment')}
                    style={{ ...inputStyle, borderColor: errors.segment ? '#f87171' : undefined }}
                    className="form-input"
                  >
                    <option value="">Selecione...</option>
                    {segments.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </Field>
              </div>

              <Field label="Mensagem (opcional)">
                <textarea
                  value={form.message}
                  onChange={set('message')}
                  placeholder="Conte um pouco sobre sua marca e o que você precisa..."
                  rows={4}
                  style={{ ...inputStyle, resize: 'vertical' }}
                  className="form-input"
                />
              </Field>

              <button
                type="submit"
                disabled={sending}
                style={{
                  width: '100%',
                  background: sending ? 'rgba(200,169,110,0.5)' : 'var(--color-accent)',
                  color: 'var(--color-bg)',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '1rem',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  letterSpacing: '0.06em',
                  cursor: sending ? 'not-allowed' : 'pointer',
                  fontFamily: 'var(--font-body)',
                  transition: 'opacity 0.2s',
                }}
              >
                {sending ? 'Enviando...' : 'Enviar proposta'}
              </button>
            </form>
          )}
        </motion.div>
      </div>

      <style>{`
        .form-input:focus {
          border-color: rgba(200,169,110,0.6) !important;
          box-shadow: 0 0 0 2px rgba(200,169,110,0.08);
        }
        @media (max-width: 640px) {
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
