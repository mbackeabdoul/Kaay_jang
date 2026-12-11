import { Link, NavLink, useNavigate } from 'react-router-dom'
// import { LayoutGrid, BookOpen, GraduationCap, Users, LogOut } from 'lucide-react'
import { useAuth } from '../../features/auth/AuthContext'
import { accueilParRole, nomsRoles } from '../../features/auth/roles'
// import { LayoutGrid, BookOpen, GraduationCap, Users, UserCheck, LogOut } from 'lucide-react'
import { LayoutDashboard, LayoutGrid, BookOpen, GraduationCap, Users, UserCheck, Video, LogOut } from 'lucide-react'
import Logo from '../../shared/components/Logo'

const liens = [
  { to: '/tableau-de-bord', texte: 'Tableau de bord', Icone: LayoutDashboard, roles: ['learner', 'teacher', 'admin'] },
  { to: '/catalogue', texte: 'Catalogue', Icone: LayoutGrid, roles: ['learner', 'teacher', 'admin'] },
  { to: '/mes-cours', texte: 'Mes cours', Icone: BookOpen, roles: ['learner'] },
  { to: '/enseignant', texte: 'Studio cours', Icone: GraduationCap, roles: ['teacher', 'admin'] },
  { to: '/admin', texte: 'Utilisateurs', Icone: Users, roles: ['admin'] },
  { to: '/enseignant/demandes', texte: 'Demandes', Icone: UserCheck, roles: ['teacher', 'admin'] },
  { to: '/lives', texte: 'Lives', Icone: Video, roles: ['learner'] },
  { to: '/enseignant/lives', texte: 'Mes lives', Icone: Video, roles: ['teacher'] },
]

export default function Sidebar({ ouvert, fermer }) {
  const { user, deconnecter } = useAuth()
  const navigate = useNavigate()

  const liensDuRole = liens.filter((lien) => lien.roles.includes(user.role))

  async function sortir() {
    await deconnecter()
    navigate('/connexion')
  }

  return (
    <aside id="app-sidebar" className={ouvert ? 'sidebar open' : 'sidebar ferme'} aria-label="Menu principal">
      <div className="sidebar-upper">
        <Link to={accueilParRole[user.role]} className="brand">
          <span className="brand-icon">
            <Logo />
          </span>
          <span className="brand-title">Kaay Jang</span>
        </Link>

        <div className="role-switcher-wrap">
          <span className="sidebar-label">Espace {nomsRoles[user.role]}</span>
        </div>

        <nav className="sidebar-nav">
          {liensDuRole.map((lien) => (
            <NavLink key={lien.to} to={lien.to} end className="nav-item" onClick={fermer}>
              <lien.Icone size={20} />
              <span>{lien.texte}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="sidebar-footer">
        <button type="button" className="nav-item nav-item-logout" onClick={sortir}>
          <LogOut size={20} />
          <span>
            Deconnexion
          </span>
        </button>
      </div>
    </aside>
  )
}