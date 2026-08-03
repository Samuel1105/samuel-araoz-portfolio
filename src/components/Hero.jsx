import { useNavigate } from 'react-router-dom'
import personal from '../data/personal.json'

export default function Hero() {
  const navigate = useNavigate()
  const { name, stats, available } = personal
  const [firstName, lastName] = name.split(' ')

  return (
    <div
      id="hero"
      className="hero-section"
      style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '140px 64px 80px',
        position: 'relative', overflow: 'hidden',
        backgroundImage: [
          'linear-gradient(rgba(249,115,22,.018) 1px, transparent 1px)',
          'linear-gradient(90deg, rgba(249,115,22,.018) 1px, transparent 1px)',
        ].join(', '),
        backgroundSize: '80px 80px',
      }}
    >
      {/* Ambient glows */}
      <div style={{ position:'absolute', top:'10%', right:'5%', width:800, height:800,
        background:'radial-gradient(circle, rgba(249,115,22,.05) 0%, transparent 60%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'5%', left:'2%', width:500, height:500,
        background:'radial-gradient(circle, rgba(59,130,246,.035) 0%, transparent 60%)', pointerEvents:'none' }} />
      {/* Transición suave hacia el footer */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 140,
        background: 'linear-gradient(to bottom, transparent, #060606)', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%' }}>

        {/* Badge disponibilidad */}
        {available && (
          <div className="hero-a" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(34,197,94,.06)', border: '1px solid rgba(34,197,94,.18)',
            borderRadius: 100, padding: '6px 18px', marginBottom: 40,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} className="pulse-green" />
            <span style={{ fontSize: 12, color: '#22c55e', fontWeight: 500 }}>Disponible para proyectos</span>
          </div>
        )}

        {/* Nombre */}
        <h1 className="syne hero-b" style={{
          fontSize: 'clamp(64px, 10vw, 118px)', fontWeight: 800,
          lineHeight: 0.9, color: '#fff', marginBottom: 8,
        }}>
          {firstName}
        </h1>
        <h1 className="syne hero-c" style={{
          fontSize: 'clamp(64px, 10vw, 118px)', fontWeight: 800,
          lineHeight: 0.9, marginBottom: 44,
        }}>
          <span style={{ color: '#f97316' }}>{lastName}</span>
          <span style={{ color: '#fff' }}>.</span>
        </h1>

        {/* Tagline */}
        <p className="hero-d" style={{
          fontSize: 'clamp(16px, 1.8vw, 20px)', color: '#b0b0b0',
          maxWidth: 540, lineHeight: 1.85, marginBottom: 52, fontWeight: 300,
        }}>
          Full Stack Developer especializado en{' '}
          <span style={{ color: '#f97316', fontWeight: 500 }}>Odoo</span> y{' '}
          <span style={{ color: '#3b82f6', fontWeight: 500 }}>DevOps</span>.
          Construyo ERPs, automatizaciones e infraestructura para empresas de Latinoamérica.
        </p>

        {/* CTAs */}
        <div className="hero-d" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={() => navigate('/proyectos')}>
            Ver Proyectos →
          </button>
          <button className="btn-outline" onClick={() => navigate('/contacto')}>
            Contactarme
          </button>
        </div>

        {/* Stats */}
        <div className="hero-e hero-stats" style={{
          display: 'flex', gap: 64, marginTop: 96, flexWrap: 'wrap',
          paddingTop: 48, borderTop: '1px solid #242424',
        }}>
          {stats.map(({ value, label }) => (
            <div key={label}>
              <div className="syne" style={{ fontSize: 42, fontWeight: 800, color: '#f97316', lineHeight: 1 }}>
                {value}
              </div>
              <div style={{ fontSize: 12, color: '#9a9a9a', marginTop: 8, letterSpacing: '.05em' }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
