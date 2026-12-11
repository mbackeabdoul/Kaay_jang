import { SearchX } from 'lucide-react'
import EtatVide from '../../../shared/components/EtatVide'
import LigneUtilisateur from './LigneUtilisateur'

export default function TableauUtilisateurs({ utilisateurs, idMoi, actions }) {
  if (utilisateurs.length === 0) {
    return <EtatVide Icone={SearchX} titre="Aucun utilisateur trouvé" texte="Changez la recherche ou les filtres." />
  }

  return (
    <div className="tableau-donnees">
      <table>
        <thead>
          <tr>
            <th>Utilisateur</th>
            <th>Rôle</th>
            <th>État</th>
            <th>Dernière connexion</th>
            <th>Inscrit le</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {utilisateurs.map((utilisateur) => (
            <LigneUtilisateur
              key={utilisateur.id}
              utilisateur={utilisateur}
              estMoi={utilisateur.id === idMoi}
              surRole={actions.modifierRole}
              surActivation={actions.basculerActivation}
              surDeconnexion={actions.deconnecter}
              surJournal={actions.ouvrirJournal}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
