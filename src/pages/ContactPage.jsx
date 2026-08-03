import SectionWrapper from '../components/ui/SectionWrapper'
import SectionLabel   from '../components/ui/SectionLabel'
import RevealDiv      from '../components/ui/RevealDiv'
import personal       from '../data/personal.json'

export default function ContactPage() {
  const { email, phone, whatsapp } = personal

  const items = [
    { label: 'Email',     value: email,                href: `mailto:${email}`              },
    { label: 'Teléfono',  value: phone,                href: `tel:${phone.replace(/\s/g,'')}` },
    { label: 'WhatsApp',  value: `+${whatsapp}`,       href: `https://wa.me/${whatsapp}`    },
    { label: 'Ubicación', value: 'Cochabamba, Bolivia', href: null                          },
  ]

  return (
    <SectionWrapper id="contact">
      <RevealDiv style={{ maxWidth: 660, margin: '0 auto', textAlign: 'center' }}>
        <SectionLabel number="06" text="Contacto" />

        <h2
          className="syne"
          style={{ fontSize: 'clamp(34px,5.5vw,68px)', fontWeight: 800, lineHeight: 1.05, marginTop: 8, marginBottom: 22 }}
        >
          ¿Tienes un proyecto<br />
          <span style={{ color: '#f97316' }}>en mente?</span>
        </h2>

        <p style={{ color: '#b0b0b0', fontSize: 16, lineHeight: 1.9, marginBottom: 52 }}>
          Estoy disponible para proyectos freelance, consultoría Odoo o colaboración en productos SaaS.
          No dudes en escribirme.
        </p>

        {/* Botones */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 64 }}>
          <a href={`mailto:${email}`} className="btn-primary">✉ Escribirme</a>
          <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="btn-outline">
            📱 WhatsApp
          </a>
        </div>

        {/* Info strip */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: 24, paddingTop: 44, borderTop: '1px solid #242424',
        }}>
          {items.map(({ label, value, href }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 10, color: '#8a8a8a', letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 9 }}>
                {label}
              </div>
              {href ? (
                <a
                  href={href}
                  style={{ color: '#b0b0b0', fontSize: 13, textDecoration: 'none', transition: 'color .2s', display: 'block' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#f97316'}
                  onMouseLeave={e => e.currentTarget.style.color = '#b0b0b0'}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                >
                  {value}
                </a>
              ) : (
                <span style={{ color: '#b0b0b0', fontSize: 13 }}>{value}</span>
              )}
            </div>
          ))}
        </div>
      </RevealDiv>
    </SectionWrapper>
  )
}
