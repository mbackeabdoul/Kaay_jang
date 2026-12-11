import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Bell } from 'lucide-react'
import { getDemandes, getMyEnrollments } from '../api'
import { useAuth } from '../../auth/AuthContext'
import { useAppel } from '../../../shared/hooks/useAppel'
import { lireDerniereLecture, enregistrerLecture } from '../../../shared/lib/session'

export default function Notifications({ ouvert, basculer }) {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState([])
  const [lueLe, setLueLe] = useState(lireDerniereLecture())
  const { appeler } = useAppel()

  function charger() {
    appeler(async () => {
      if (user.role === 'learner') {
        setNotifications(await chargerPourApprenant())
      } else {
        setNotifications(await chargerPourProf())
      }
    })
  }

  // Prof : les demandes en attente sur ses cours
  async function chargerPourProf() {
    const demandes = await getDemandes('pending')

    return demandes.map((demande) => ({
      id: demande.id,
      texte: demande.user.name + ' demande à rejoindre « ' + demande.course.title + ' »',
      date: demande.created_at,
      lien: '/enseignant/demandes',
      nouvelle: true,
    }))
  }

  // Apprenant : les réponses du prof à ses demandes (les 5 plus récentes)
  async function chargerPourApprenant() {
    const inscriptions = await getMyEnrollments()

    return inscriptions
      .filter((inscription) => inscription.status !== 'pending' && inscription.reviewed_at)
      .sort((a, b) => new Date(b.reviewed_at) - new Date(a.reviewed_at))
      .slice(0, 5)
      .map((inscription) => ({
        id: inscription.id,
        texte:
          'Votre inscription à « ' +
          inscription.course.title +
          ' » a été ' +
          (inscription.status === 'approved' ? 'acceptée.' : 'refusée.'),
        date: inscription.reviewed_at,
        lien: '/cours/' + inscription.course_id,
        nouvelle: lueLe === null || new Date(inscription.reviewed_at) > new Date(lueLe),
      }))
  }

  useEffect(() => {
    charger()

    if (ouvert && user.role === 'learner') {
      const maintenant = new Date().toISOString()
      enregistrerLecture(maintenant)
      setLueLe(maintenant)
    }
  }, [ouvert])

  const nouvelles = notifications.filter((notification) => notification.nouvelle).length

  return (
    <div className="notif-wrap">
      <button type="button" className="icon-notif-btn" onClick={basculer} aria-label="Notifications">
        <Bell size={21} />
        {nouvelles > 0 && <span className="notif-dot"></span>}
      </button>

      <div className={ouvert ? 'topbar-dropdown notif-dropdown open' : 'topbar-dropdown notif-dropdown'}>
        <div className="dropdown-head">
          <strong>Notifications</strong>
          <small>
            {user.role === 'learner' ? 'Réponses à vos demandes' : 'Demandes en attente'}
          </small>
        </div>

        {notifications.length === 0 && (
          <div className="notif-item">
            <div>
              <p>Rien pour l’instant.</p>
            </div>
          </div>
        )}

        {notifications.map((notification) => (
          <Link key={notification.id} to={notification.lien} className="notif-item">
            <span className="notif-badge-dot"></span>
            <div>
              <p>{notification.texte}</p>
              <small>{new Date(notification.date).toLocaleDateString('fr-FR')}</small>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}