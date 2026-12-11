import { useEditeurProgramme } from '../hooks/useEditeurProgramme'
import CarteModule from './programme/CarteModule'

export default function EditeurProgramme({ coursId, modules, surChangement }) {
  const editeur = useEditeurProgramme({ coursId, surChangement })

  return (
    <>
      <div className="section-head">
        <h3>Programme du cours</h3>
        <span className="meta-chip">{modules.length} module(s)</span>
      </div>

      {editeur.erreurs.length > 0 && (
        <ul className="form-erreurs">
          {editeur.erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {modules.length === 0 && <p>Aucun module pour l’instant. Ajoutez le premier ci-dessous.</p>}

      <div className="studio-list">
        {modules.map((unModule, index) => (
          <CarteModule key={unModule.id} unModule={unModule} numero={index + 1} editeur={editeur} />
        ))}
      </div>

      <form className="kj-form" onSubmit={editeur.ajouterModule} noValidate>
        <div className="form-group">
          <label htmlFor="titre-module">Nouveau module</label>
          <input
            id="titre-module"
            type="text"
            value={editeur.titreModule}
            onChange={(event) => editeur.setTitreModule(event.target.value)}
            placeholder="Ex. Bases de Python"
          />
        </div>
        <button type="submit" className="btn-navy btn-sm" disabled={editeur.chargement}>
          + Ajouter le module
        </button>
      </form>
    </>
  )
}
