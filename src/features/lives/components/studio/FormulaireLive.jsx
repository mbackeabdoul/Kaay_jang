import { useState } from 'react'
import { accesLive } from '../../libelles'

const formulaireVide = { titre: '', description: '', dateLive: '', typeAcces: 'followers', coursId: '' }

export default function FormulaireLive({ cours, chargement, surPlanifier }) {
  const [formulaire, setFormulaire] = useState(formulaireVide)

  function modifier(champ, valeur) {
    setFormulaire({ ...formulaire, [champ]: valeur })
  }

  async function envoyer(event) {
    event.preventDefault()

    const donnees = {
      title: formulaire.titre,
      access_type: formulaire.typeAcces,
      ...(formulaire.typeAcces === 'followers' ? { course_id: formulaire.coursId } : {}),
      ...(formulaire.description.trim() ? { description: formulaire.description } : {}),
      ...(formulaire.dateLive ? { scheduled_at: new Date(formulaire.dateLive).toISOString() } : {}),
    }

    if (await surPlanifier(donnees)) setFormulaire(formulaireVide)
  }

  return (
    <form className="kj-form live-formulaire" onSubmit={envoyer} noValidate>
      <div className="form-group">
        <label htmlFor="live-titre">Titre</label>
        <input
          id="live-titre"
          type="text"
          value={formulaire.titre}
          onChange={(event) => modifier('titre', event.target.value)}
          placeholder="Révision du chapitre 3"
        />
      </div>

      <div className="form-group">
        <label htmlFor="live-description">Description (facultative)</label>
        <textarea
          id="live-description"
          rows={2}
          value={formulaire.description}
          onChange={(event) => modifier('description', event.target.value)}
        />
      </div>

      <div className="live-formulaire-ligne">
        <div className="form-group">
          <label htmlFor="live-date">Date prévue (facultative)</label>
          <input
            id="live-date"
            type="datetime-local"
            value={formulaire.dateLive}
            onChange={(event) => modifier('dateLive', event.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="live-acces">Qui peut entrer</label>
          <select id="live-acces" value={formulaire.typeAcces} onChange={(event) => modifier('typeAcces', event.target.value)}>
            <option value="followers">{accesLive.followers}</option>
            <option value="public_direct">{accesLive.public_direct}</option>
            <option value="public_waiting">{accesLive.public_waiting}</option>
          </select>
        </div>
      </div>

      {formulaire.typeAcces === 'followers' && (
        <div className="form-group">
          <label htmlFor="live-cours">Cours concerné</label>
          <select id="live-cours" value={formulaire.coursId} onChange={(event) => modifier('coursId', event.target.value)}>
            <option value="">Choisir un cours</option>
            {cours.map((unCours) => (
              <option key={unCours.id} value={unCours.id}>
                {unCours.title}
              </option>
            ))}
          </select>
        </div>
      )}

      <button type="submit" className="btn-royal" disabled={chargement}>
        Programmer le live
      </button>
    </form>
  )
}
