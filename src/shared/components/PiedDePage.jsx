import { Link } from 'react-router-dom'
import Logo from './Logo'

const ANNEE = new Date().getFullYear()

export default function PiedDePage() {
  return (
    <footer className="pied-de-page">
      <div className="pied-de-page-contenu">
        <div className="pied-de-page-marque">
          <Link to="/" className="brand public-brand">
            <span className="brand-icon">
              <Logo taille={30} />
            </span>
            <span className="brand-title">Kaay Jang</span>
          </Link>
          <p>
            Kaay Jang veut dire « viens apprendre ». Des cours structurés, des lives avec vos enseignants et un suivi
            simple de vos inscriptions.
          </p>
        </div>

        <nav className="pied-de-page-colonne" aria-label="Plateforme">
          <h4>Plateforme</h4>
          <Link to="/">Accueil</Link>
          <Link to="/catalogue">Catalogue des cours</Link>
          <Link to="/inscription">Créer un compte</Link>
          <Link to="/connexion">Connexion</Link>
        </nav>

        <nav className="pied-de-page-colonne" aria-label="Apprenants">
          <h4>Apprenants</h4>
          <Link to="/catalogue">Trouver un cours</Link>
          <Link to="/mes-cours">Mes cours</Link>
          <Link to="/lives">Lives en direct</Link>
        </nav>

        <nav className="pied-de-page-colonne" aria-label="Enseignants">
          <h4>Enseignants</h4>
          <Link to="/inscription">Devenir enseignant</Link>
          <Link to="/enseignant">Studio de cours</Link>
          <Link to="/enseignant/lives">Mes lives</Link>
        </nav>
      </div>

      <div className="pied-de-page-bas">
        <span>© {ANNEE} Kaay Jang. Tous droits réservés.</span>
        <span>Fait à Dakar, Sénégal</span>
      </div>
    </footer>
  )
}
