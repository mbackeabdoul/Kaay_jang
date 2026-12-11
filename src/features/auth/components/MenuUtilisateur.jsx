import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown, LogOut, User } from 'lucide-react'
import { useAuth } from '../AuthContext'
import { nomsRoles } from '../roles'

export default function MenuUtilisateur({ ouvert, basculer }) {
  const { user, deconnecter } = useAuth()
  const navigate = useNavigate()

  async function sortir() {
    await deconnecter()
    navigate('/connexion')
  }

  return (
    <div className={ouvert ? 'user-menu-wrap open' : 'user-menu-wrap'}>
      <button type="button" className="user-chip-btn" onClick={basculer}>
        <span className="user-avatar-circle">{user.name.charAt(0).toUpperCase()}</span>
        <span className="user-name-text">
          {user.name} ({nomsRoles[user.role]})
        </span>
        <ChevronDown className="user-chevron" size={15} />
      </button>

      <div className={ouvert ? 'topbar-dropdown open' : 'topbar-dropdown'}>
        <div className="dropdown-head">
          <strong>{user.name}</strong>
          <small>{user.email}</small>
        </div>

        <Link to="/profil" className="dropdown-action">
          <User size={16} />
          Mon profil
        </Link>

        <button type="button" className="dropdown-action danger" onClick={sortir}>
          <LogOut size={16} />
          Déconnexion
        </button>
      </div>
    </div>
  )
}