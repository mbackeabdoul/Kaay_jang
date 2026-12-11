import { Video } from 'lucide-react'
import EtatVide from '../../../shared/components/EtatVide'
import Pagination from '../../../shared/components/Pagination'
import { useLivesSuivis } from '../hooks/useLivesSuivis'
import CarteLive from '../components/CarteLive'
import '../../../styles/cartes-cours.css'
import '../../../styles/composants.css'

export default function LivesApprenant() {
  const { lives, livesDeLaPage, meta, changerPage, erreurs, chargement } = useLivesSuivis()

  return (
    <>
      <div className="view-header">
        <div>
          <span className="eyebrow">Cours en direct</span>
          <h2 className="view-title">Lives de mes professeurs</h2>
          <p className="view-sub">Les lives des professeurs dont vous suivez un cours.</p>
        </div>
      </div>

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {!chargement && lives.length === 0 && erreurs.length === 0 && (
        <EtatVide
          Icone={Video}
          titre="Aucun live prévu pour l’instant"
          texte="Inscrivez-vous à un cours pour suivre ses lives."
          lien="/catalogue"
          texteLien="Explorer le catalogue"
        />
      )}

      <div className="lives-grille">
        {livesDeLaPage.map((live) => (
          <CarteLive key={live.id} live={live} />
        ))}
      </div>

      <Pagination meta={meta} surChangement={changerPage} />
    </>
  )
}
