import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import Pagination from '../../../shared/components/Pagination'
import { useAuth } from '../../auth/AuthContext'
import { useUtilisateurs } from '../hooks/useUtilisateurs'
import FenetreCreerUtilisateur from '../components/FenetreCreerUtilisateur'
import FiltresUtilisateurs from '../components/FiltresUtilisateurs'
import TableauUtilisateurs from '../components/TableauUtilisateurs'
import TiroirJournal from '../components/TiroirJournal'
import '../../../styles/admin.css'
import '../../../styles/composants.css'

export default function Administration() {
  const { user } = useAuth()
  const admin = useUtilisateurs()
  const [creationOuverte, setCreationOuverte] = useState(false)
  const [utilisateurJournal, setUtilisateurJournal] = useState(null)

  const { chargement, erreurs, meta } = admin

  return (
    <>
      <div className="view-header">
        <div>
          <span className="eyebrow">Administration</span>
          <h2 className="view-title">Utilisateurs</h2>
          <p className="view-sub">
            {meta ? meta.total + ' compte(s) trouvé(s). ' : ''}Gérez les rôles, l’état des comptes et les sessions.
          </p>
        </div>
        <button type="button" className="btn-royal" onClick={() => setCreationOuverte(true)}>
          <UserPlus size={17} /> Ajouter un utilisateur
        </button>
      </div>

      <FiltresUtilisateurs filtres={admin.filtres} />

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {chargement && admin.utilisateurs.length === 0 && <p>Chargement des utilisateurs...</p>}

      {(!chargement || admin.utilisateurs.length > 0) && (
        <TableauUtilisateurs
          utilisateurs={admin.utilisateurs}
          idMoi={user.id}
          actions={{
            modifierRole: admin.modifierRole,
            basculerActivation: admin.basculerActivation,
            deconnecter: admin.deconnecter,
            ouvrirJournal: setUtilisateurJournal,
          }}
        />
      )}

      <Pagination meta={meta} surChangement={admin.changerPage} />

      {creationOuverte && (
        <FenetreCreerUtilisateur surCreer={admin.creer} surFermer={() => setCreationOuverte(false)} />
      )}

      {utilisateurJournal && <TiroirJournal utilisateur={utilisateurJournal} surFermer={() => setUtilisateurJournal(null)} />}
    </>
  )
}
