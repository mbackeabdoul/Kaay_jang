import FormulaireEntreeLive from './FormulaireEntreeLive'

export default function CarteLivePublic({ entree }) {
  const { infos, etape, erreurs, chargement } = entree

  return (
    <div className="live-public live-public-carte white-card">
      {chargement && !infos && <p>Chargement...</p>}

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {infos && (
        <>
          <span className="eyebrow">Cours en direct</span>
          <h2 className="view-title">{infos.title}</h2>
          {infos.teacher_name && <p>Avec {infos.teacher_name}</p>}
          {infos.description && <p>{infos.description}</p>}
          {infos.scheduled_at && <p>Prévu le {new Date(infos.scheduled_at).toLocaleString('fr-FR')}</p>}

          {etape === 'attente' && (
            <>
              <p>Votre demande est envoyée. Le professeur va vous laisser entrer, gardez cette page ouverte.</p>
              <button type="button" className="btn-outline" onClick={entree.annulerDemande}>
                Annuler ma demande
              </button>
            </>
          )}

          {etape === 'refuse' && (
            <>
              <p>Le professeur n’a pas accepté votre demande.</p>
              <button type="button" className="btn-outline" onClick={() => entree.setEtape('accueil')}>
                Refaire une demande
              </button>
            </>
          )}

          {etape === 'accueil' && infos.status === 'scheduled' && (
            <>
              <p>Ce live n’a pas encore commencé.</p>
              <button type="button" className="btn-outline" onClick={entree.chargerInfos}>
                Vérifier à nouveau
              </button>
            </>
          )}

          {etape === 'accueil' && infos.status === 'ended' && <p>Ce live est terminé.</p>}

          {etape === 'accueil' && infos.status === 'live' && (
            <FormulaireEntreeLive
              nom={entree.nomAffiche}
              surNom={entree.setNomAffiche}
              surEnvoi={entree.entrer}
              chargement={chargement}
              avecAttente={infos.access_type === 'public_waiting'}
            />
          )}
        </>
      )}
    </div>
  )
}
