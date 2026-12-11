import { Link } from 'react-router-dom'
import { Radio } from 'lucide-react'
import EtatVide from '../../../shared/components/EtatVide'
import PanneauCarte from '../../../shared/components/PanneauCarte'

function quand(live) {
  if (live.status === 'live') return 'En cours maintenant'
  return live.scheduled_at ? new Date(live.scheduled_at).toLocaleString('fr-FR') : 'Date à confirmer'
}

export default function ProchainsLives({ lives, lienLive, texteLien }) {
  return (
    <PanneauCarte titre="Prochains lives" sousTitre={lives.length > 0 ? lives.length + ' à venir' : ''}>
      {lives.length === 0 ? (
        <EtatVide Icone={Radio} titre="Aucun live prévu" texte="Les prochaines séances en direct apparaîtront ici." />
      ) : (
        <ul className="liste-simple">
          {lives.map((live) => (
            <li key={live.id}>
              <div>
                <strong>{live.title}</strong>
                <small>{quand(live)}</small>
              </div>
              <Link to={lienLive(live)} className={live.status === 'live' ? 'btn-royal btn-sm' : 'btn-outline btn-sm'}>
                {live.status === 'live' ? 'Rejoindre' : texteLien}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PanneauCarte>
  )
}
