import { Link } from 'react-router-dom'
import { CalendarDays, UserRound } from 'lucide-react'
import { statutsLive } from '../libelles'

export default function CarteLive({ live }) {
  return (
    <article className={live.status === 'live' ? 'live-carte en-direct' : 'live-carte'}>
      <span className={'live-statut ' + live.status}>{statutsLive[live.status]}</span>
      <h3>{live.title}</h3>

      <div className="live-carte-info">
        {live.teacher_name && (
          <span>
            <UserRound size={14} /> {live.teacher_name}
          </span>
        )}
        {live.scheduled_at && (
          <span>
            <CalendarDays size={14} /> {new Date(live.scheduled_at).toLocaleString('fr-FR')}
          </span>
        )}
      </div>

      <div className="live-carte-pied">
        {live.status === 'live' ? (
          <Link to={'/lives/' + live.id + '/salle'} className="btn-royal btn-sm">
            Rejoindre
          </Link>
        ) : (
          <small>{live.status === 'ended' ? 'Live terminé' : 'Pas encore commencé'}</small>
        )}
      </div>
    </article>
  )
}
