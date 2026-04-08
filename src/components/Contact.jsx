import RevealDiv      from './ui/RevealDiv'
import SectionLabel   from './ui/SectionLabel'
import SectionWrapper from './ui/SectionWrapper'
import personal       from '../data/personal.json'

/**
 * Sección de Contacto.
 * Email, teléfono y WhatsApp vienen de personal.json.
 */
export default function Contact() {
  const { email, phone, whatsapp } = personal

  const contactItems = [
    { label: 'Email',     value: email,              href: `mailto:${email}`           },
    { label: 'Teléfono',  value: phone,              href: `tel:${phone.replace(/\s/g,'')}` },
    { label: 'Ubicación', value: 'Cochabamba, Bolivia', href: null                     },
  ]

  return (
    <SectionWrapper id="contact">
      <RevealDiv style={{ textAlign: 'center', maxWidth: 620, margin: '0 auto' }}>
        <SectionLabel number="06" text="Contacto" />

        <h2
          className="syne"
          style={{ fontSize: 'clamp(32px,5.5vw,64px)', fontWeight: 800, lineHeight: 1.05, marginBottom: 18 }}
        >
          ¿Tienes un proyecto<br />
          <span style={{ color: '#f97316' }}>en mente?</span>
        </h2>

        <p style={{ color: '#555', fontSize: 15, lineHeight: 1.85, marginBottom: 44 }}>
          Estoy disponible para proyectos freelance, consultoría Odoo o colaboración en productos SaaS.
          No dudes en escribirme.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 52 }}>
          <a href={`mailto:${email}`} className="btn-primary">
            ✉ Escribirme
          </a>
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            📱 WhatsApp
          </a>
        </div>

        {/* Info strip */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: 44,
          flexWrap: 'wrap', paddingTop: 36, borderTop: '1px solid #141414',
        }}>
          {contactItems.map(({ label, value, href }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: 10, color: '#333', letterSpacing: '.12em',
                textTransform: 'uppercase', marginBottom: 7,
              }}>
                {label}
              </div>
              {href ? (
                <a
                  href={href}
                  style={{ color: '#999', fontSize: 13, textDecoration: 'none', transition: 'color .2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#f97316'}
                  onMouseLeave={e => e.currentTarget.style.color = '#999'}
                >
                  {value}
                </a>
              ) : (
                <span style={{ color: '#999', fontSize: 13 }}>{value}</span>
              )}
            </div>
          ))}
        </div>
      </RevealDiv>
    </SectionWrapper>
  )
}
