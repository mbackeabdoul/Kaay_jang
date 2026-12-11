import toast from 'react-hot-toast'
import { demanderInscription } from '../api'
import { useAppel } from '../../../shared/hooks/useAppel'

export default function BoutonInscription({ coursId, statut, surChangement }) {
  const { erreurs, chargement, appeler } = useAppel()

  async function demander() {
    const reussi = await appeler(async () => {
      await demanderInscription(coursId)
      toast.success('Demande envoyee. Le professeur doit la valider.')
    })

    if (reussi) {
      surChangement()
    }
  }

  if (statut === 'pending') {
    return <p><strong>Demande en attente de validation</strong> par le professeur.</p>
  }

  if (statut === 'approved') {
    return <p><strong>Inscription acceptée.</strong> Tous les modules sont ouverts.</p>
  }

  return (
    <>
      {statut === 'rejected' && <p>Votre dernière demande a été refusée.</p>}

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      <button type="button" className="btn-royal btn-full" onClick={demander} disabled={chargement}>
        {statut === 'rejected' ? 'Refaire une demande' : 'Demander mon inscription'}
      </button>
    </>
  )
}