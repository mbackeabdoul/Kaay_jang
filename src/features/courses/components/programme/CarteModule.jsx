import FormulaireLecon from './FormulaireLecon'

export default function CarteModule({ unModule, numero, editeur }) {
  return (
    <div className="builder-module-card">
      <div className="builder-module-head">
        <div className="acc-title-wrap">
          <span className="module-index">{String(numero).padStart(2, '0')}</span>
          <div>
            <strong>{unModule.title}</strong>
            <span className="acc-sub">{unModule.lessons.length} leçon(s)</span>
          </div>
        </div>
        <button type="button" className="btn-outline btn-sm" onClick={() => editeur.ouvrirFormulaire(unModule.id)}>
          + Ajouter une leçon
        </button>
      </div>

      <div>
        {unModule.lessons.map((uneLecon) => (
          <div key={uneLecon.id} className="lesson-row">
            <span className="lesson-name">{uneLecon.title}</span>
          </div>
        ))}
      </div>

      {editeur.moduleAvecFormulaire === unModule.id && (
        <FormulaireLecon
          lecon={editeur.lecon}
          surChangement={editeur.changerLecon}
          surEnvoi={editeur.ajouterLecon}
          surAnnuler={editeur.fermerFormulaire}
          chargement={editeur.chargement}
        />
      )}
    </div>
  )
}
