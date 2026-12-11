import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { statutsLive, accesLive } from '../../libelles'

async function copierLien(live) {
  try {
    await navigator.clipboard.writeText(live.public_link)
    toast.success('Lien copié.')
  } catch {
    toast.error('Copie impossible. Sélectionnez le lien à la main : ' + live.public_link)
  }
}

export default function LigneLive({ live, surDemarrer, surTerminer }) {
  return (
    <article className="studio-row">
      <div>
        <span className={'live-statut ' + live.status}>{statutsLive[live.status]}</span>
        <h3>{live.title}</h3>
        <small>
          {accesLive[live.access_type]}
          {live.scheduled_at && ' · ' + new Date(live.scheduled_at).toLocaleString('fr-FR')}
        </small>
      </div>

      <div className="studio-row-actions">
        {live.public_link && live.status !== 'ended' && (
          <button type="button" className="btn-outline btn-sm" onClick={() => copierLien(live)}>
            Copier le lien
          </button>
        )}

        {live.status === 'scheduled' && (
          <button type="button" className="btn-royal btn-sm" onClick={() => surDemarrer(live)}>
            Démarrer
          </button>
        )}

        {live.status === 'live' && (
          <>
            <Link to={'/lives/' + live.id + '/salle'} className="btn-royal btn-sm">
              Entrer
            </Link>
            <button type="button" className="btn-outline btn-sm" onClick={() => surTerminer(live)}>
              Terminer
            </button>
          </>
        )}
      </div>
    </article>
  )
}
