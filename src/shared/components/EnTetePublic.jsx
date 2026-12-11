import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useAuth } from '../../features/auth/AuthContext'
import { accueilParRole } from '../../features/auth/roles'
import Logo from './Logo'

export default function EnTetePublic() {
  const { user } = useAuth()
  const [menuOuvert, setMenuOuvert] = useState(false)

  function fermer() {
    setMenuOuvert(false)
  }

  return (
    <header className="entete-public">
      <div className="entete-public-contenu">
        <Link to="/" className="brand public-brand" onClick={fermer}>
          <span className="brand-icon">
            <Logo taille={30} />
          </span>
          <span className="brand-title">Kaay Jang</span>
        </Link>

        <nav className={menuOuvert ? 'entete-public-nav ouvert' : 'entete-public-nav'} aria-label="Navigation principale">
          <NavLink to="/" end onClick={fermer}>
            Accueil
          </NavLink>
          <NavLink to="/catalogue" onClick={fermer}>
            Catalogue
          </NavLink>

          <div className="entete-public-comptes">
            {user ? (
              <Link to={accueilParRole[user.role]} className="btn-royal" onClick={fermer}>
                Mon espace
              </Link>
            ) : (
              <>
                <Link to="/connexion" className="btn-outline" onClick={fermer}>
                  Connexion
                </Link>
                <Link to="/inscription" className="btn-royal" onClick={fermer}>
                  Créer un compte
                </Link>
              </>
            )}
          </div>
        </nav>

        <button
          type="button"
          className="entete-public-burger"
          onClick={() => setMenuOuvert(!menuOuvert)}
          aria-expanded={menuOuvert}
          aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {menuOuvert ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
