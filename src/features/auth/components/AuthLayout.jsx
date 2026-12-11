import { Link } from 'react-router-dom'

export default function AuthLayout({ titre, sousTitre, children }) {
  return (
    <section className="auth-page-overlay">
      <div className="auth-split">
        <div className="auth-visual-panel">
          <div className="auth-grid-pattern"></div>
          <div className="auth-orb auth-orb-1"></div>
          <div className="auth-orb auth-orb-2"></div>

          <div className="auth-visual-top">
            <Link to="/catalogue" className="auth-brand-link" title="Voir le catalogue des cours">
              <svg width="38" height="38" viewBox="0 0 44 44" fill="none">
                <path d="M22 6L6 13.5L22 21L38 13.5L22 6Z" fill="#FFFFFF" />
                <path d="M12 17.5V23C12 25.5 16.5 27.5 22 27.5C27.5 27.5 32 25.5 32 23V17.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 29.5C12.5 28 17.5 28.5 22 31.5C26.5 28.5 31.5 28 36 29.5V37.5C31.5 36 26.5 36.5 22 39C17.5 36.5 12.5 36 8 37.5V29.5Z" stroke="#FFFFFF" strokeWidth="2.2" strokeLinejoin="round" />
              </svg>
              <span>Kaay Jang</span>
            </Link>
          </div>

          <div className="auth-visual-center">
            <span className="auth-badge-pill">
              <span className="auth-badge-dot"></span>Jangukaay en ligne
            </span>
            <h1>
              Apprenez aujourd’hui, <span>construisez demain.</span>
            </h1>
            <p>
              Rejoignez Kaay Jang pour suivre vos cours avec un suivi en temps réel.
            </p>
          </div>

          <div className="auth-visual-quote">
            <p>“Chaque jour est une nouvelle occasion d’apprendre.”</p>
            <span>— Kaay Jang</span>
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-card-shell">
            <div className="auth-card-head">
              <h2>{titre}</h2>
              <p>{sousTitre}</p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}