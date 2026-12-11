import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Hand, Mic, Video } from 'lucide-react'
import { useAuth } from '../../../auth/AuthContext'
import { accueilParRole } from '../../../auth/roles'
import { MIN_LETTRES } from '../../../../shared/hooks/useRecherche'
import '../../../../styles/public.css'

export default function HeroAccueil() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [saisie, setSaisie] = useState('')

  function rechercher(evenement) {
    evenement.preventDefault()
    const terme = saisie.trim()
    navigate(terme.length >= MIN_LETTRES ? '/catalogue?q=' + encodeURIComponent(terme) : '/catalogue')
  }

  return (
    <section className="hero">
      <div className="hero-contenu">
        <div>
          <span className="hero-etiquette">Apprendre en direct, à votre rythme</span>
          <h1>
            Apprenez avec les meilleurs enseignants, <span>en direct</span> et en toute simplicité.
          </h1>
          <p className="hero-texte">
            Des cours structurés, des lives interactifs et un suivi clair de vos inscriptions. Trouvez votre cours,
            demandez l’accès et rejoignez la classe.
          </p>

          <form className="hero-recherche" onSubmit={rechercher}>
            <input
              type="search"
              value={saisie}
              onChange={(evenement) => setSaisie(evenement.target.value)}
              placeholder="Que voulez-vous apprendre ? (ex. Laravel)"
              aria-label="Rechercher un cours"
              maxLength={100}
            />
            <button type="submit" className="btn-royal">
              Rechercher
            </button>
          </form>

          <div className="hero-actions">
            <Link to="/catalogue" className="btn-outline">
              Explorer le catalogue
            </Link>
            {user ? (
              <Link to={accueilParRole[user.role]} className="btn-outline">
                Mon espace
              </Link>
            ) : (
              <Link to="/inscription" className="btn-outline">
                Créer un compte gratuit
              </Link>
            )}
          </div>

          <ul className="hero-points">
            <li>Lives avec vos enseignants</li>
            <li>Parcours par catégories</li>
            <li>Inscription en un clic</li>
          </ul>
        </div>

        <div className="hero-visuel" aria-hidden="true">
          <div className="hero-visuel-entete">
            <span>Cours en direct</span>
            <span className="hero-visuel-direct">EN DIRECT</span>
          </div>
          <div className="hero-visuel-grille">
            <div className="hero-visuel-tuile" style={{ background: 'linear-gradient(135deg,#1D5BBF,#12264D)' }}>
              PR
            </div>
            <div className="hero-visuel-tuile" style={{ background: 'linear-gradient(135deg,#0E9F8E,#0B4F63)' }}>
              AW
            </div>
            <div className="hero-visuel-tuile" style={{ background: 'linear-gradient(135deg,#7C3AED,#3B1D8F)' }}>
              MD
            </div>
            <div className="hero-visuel-tuile" style={{ background: 'linear-gradient(135deg,#EA7A1A,#B4361B)' }}>
              FS
            </div>
          </div>
          <div className="hero-visuel-barre">
            <span>
              <Mic size={18} />
            </span>
            <span>
              <Video size={18} />
            </span>
            <span>
              <Hand size={18} />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
