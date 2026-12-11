import { useState } from 'react'
import { X } from 'lucide-react'

const formulaireVide = {
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  role: 'learner',
  is_active: true,
  email_verified: true,
}

export default function FenetreCreerUtilisateur({ surCreer, surFermer }) {
  const [formulaire, setFormulaire] = useState(formulaireVide)
  const [envoiEnCours, setEnvoiEnCours] = useState(false)

  function modifier(champ, valeur) {
    setFormulaire({ ...formulaire, [champ]: valeur })
  }

  async function envoyer(evenement) {
    evenement.preventDefault()
    setEnvoiEnCours(true)
    const reussi = await surCreer(formulaire)
    setEnvoiEnCours(false)
    if (reussi) surFermer()
  }

  return (
    <div className="fenetre-fond" role="dialog" aria-modal="true" aria-labelledby="titre-fenetre">
      <div className="fenetre">
        <div className="fenetre-entete">
          <h3 id="titre-fenetre">Ajouter un utilisateur</h3>
          <button type="button" className="fenetre-fermer" onClick={surFermer} aria-label="Fermer">
            <X size={20} />
          </button>
        </div>

        <form className="kj-form" onSubmit={envoyer} noValidate>
          <div className="form-group">
            <label htmlFor="nouveau-nom">Nom complet</label>
            <input id="nouveau-nom" type="text" value={formulaire.name} onChange={(e) => modifier('name', e.target.value)} />
          </div>

          <div className="form-group">
            <label htmlFor="nouveau-email">Adresse e-mail</label>
            <input id="nouveau-email" type="email" value={formulaire.email} onChange={(e) => modifier('email', e.target.value)} />
          </div>

          <div className="fenetre-ligne">
            <div className="form-group">
              <label htmlFor="nouveau-mdp">Mot de passe</label>
              <input id="nouveau-mdp" type="password" value={formulaire.password} onChange={(e) => modifier('password', e.target.value)} />
            </div>
            <div className="form-group">
              <label htmlFor="nouveau-mdp2">Confirmer</label>
              <input
                id="nouveau-mdp2"
                type="password"
                value={formulaire.password_confirmation}
                onChange={(e) => modifier('password_confirmation', e.target.value)}
              />
            </div>
          </div>
          <small className="recherche-aide">8 caractères minimum, avec une majuscule, une minuscule et un chiffre.</small>

          <div className="form-group">
            <label htmlFor="nouveau-role">Rôle</label>
            <select id="nouveau-role" value={formulaire.role} onChange={(e) => modifier('role', e.target.value)}>
              <option value="learner">Apprenant</option>
              <option value="teacher">Enseignant</option>
              <option value="admin">Administrateur</option>
            </select>
          </div>

          <div className="fenetre-cases">
            <label>
              <input type="checkbox" checked={formulaire.is_active} onChange={(e) => modifier('is_active', e.target.checked)} />
              Compte actif
            </label>
            <label>
              <input
                type="checkbox"
                checked={formulaire.email_verified}
                onChange={(e) => modifier('email_verified', e.target.checked)}
              />
              E-mail déjà vérifié
            </label>
          </div>

          <button type="submit" className="btn-royal btn-full" disabled={envoiEnCours}>
            Créer l’utilisateur
          </button>
        </form>
      </div>
    </div>
  )
}
