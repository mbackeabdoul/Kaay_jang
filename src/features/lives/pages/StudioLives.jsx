import { useNavigate } from 'react-router-dom'
import { useMesLives } from '../hooks/useMesLives'
import FormulaireLive from '../components/studio/FormulaireLive'
import LigneLive from '../components/studio/LigneLive'
import ResumeLives from '../components/studio/ResumeLives'

export default function StudioLives() {
  const navigate = useNavigate()
  const { lives, cours, erreurs, chargement, planifier, demarrer, terminer } = useMesLives()

  async function demarrerEtEntrer(live) {
    if (await demarrer(live)) navigate('/lives/' + live.id + '/salle')
  }

  return (
    <>
      <div className="view-header">
        <div>
          <span className="eyebrow">Studio Pédagogique</span>
          <h2 className="view-title">Mes lives</h2>
          <p className="view-sub">Programmez un cours en direct, puis démarrez-le quand vous êtes prêt.</p>
        </div>
      </div>

      <ResumeLives lives={lives} />

      <FormulaireLive cours={cours} chargement={chargement} surPlanifier={planifier} />

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {!chargement && lives.length === 0 && erreurs.length === 0 && <p>Aucun live pour l’instant.</p>}

      <div className="studio-list">
        {lives.map((live) => (
          <LigneLive key={live.id} live={live} surDemarrer={demarrerEtEntrer} surTerminer={terminer} />
        ))}
      </div>
    </>
  )
}
