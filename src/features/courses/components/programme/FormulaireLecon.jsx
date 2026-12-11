export default function FormulaireLecon({ lecon, surChangement, surEnvoi, surAnnuler, chargement }) {
  return (
    <form className="kj-form" onSubmit={surEnvoi} noValidate>
      <div className="form-group">
        <label htmlFor="titre-lecon">Titre de la leçon</label>
        <input
          id="titre-lecon"
          name="title"
          type="text"
          value={lecon.title}
          onChange={surChangement}
          placeholder="Ex. Variables et types"
        />
      </div>

      <div className="form-group">
        <label htmlFor="contenu-lecon">Contenu</label>
        <textarea
          id="contenu-lecon"
          name="content"
          rows="6"
          value={lecon.content}
          onChange={surChangement}
          placeholder="Le texte de la leçon…"
        />
      </div>

      <div className="studio-row-actions">
        <button type="submit" className="btn-royal btn-sm" disabled={chargement}>
          Ajouter la leçon
        </button>
        <button type="button" className="btn-outline btn-sm" onClick={surAnnuler}>
          Annuler
        </button>
      </div>
    </form>
  )
}
