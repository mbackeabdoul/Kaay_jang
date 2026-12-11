import { degradeDe, initiales } from '../../../shared/utils/couleurs'
import { nomsRoles } from '../../auth/roles'

const TONS_ROLES = { admin: 'bleu', teacher: 'violet', learner: 'vert' }

function dateCourte(valeur) {
  return valeur ? new Date(valeur).toLocaleDateString('fr-FR') : '—'
}

export default function LigneUtilisateur({ utilisateur, estMoi, surRole, surActivation, surDeconnexion, surJournal }) {
  return (
    <tr>
      <td>
        <div className="admin-utilisateur">
          <span className="admin-avatar" style={{ backgroundImage: degradeDe(utilisateur.name) }}>
            {initiales(utilisateur.name)}
          </span>
          <div>
            <strong>
              {utilisateur.name}
              {estMoi && ' (vous)'}
            </strong>
            <small>{utilisateur.email}</small>
          </div>
        </div>
      </td>
      <td>
        <span className={'pastille ' + TONS_ROLES[utilisateur.role]}>{nomsRoles[utilisateur.role]}</span>
      </td>
      <td>
        <span className={utilisateur.is_active ? 'pastille vert' : 'pastille rouge'}>
          {utilisateur.is_active ? 'Actif' : 'Désactivé'}
        </span>{' '}
        <span className={utilisateur.email_verified ? 'pastille bleu' : 'pastille or'}>
          {utilisateur.email_verified ? 'E-mail vérifié' : 'Non vérifié'}
        </span>
      </td>
      <td>{dateCourte(utilisateur.last_login_at)}</td>
      <td>{dateCourte(utilisateur.created_at)}</td>
      <td>
        <div className="admin-actions">
          <select
            value={utilisateur.role}
            onChange={(evenement) => surRole(utilisateur, evenement.target.value)}
            disabled={estMoi}
            aria-label={'Rôle de ' + utilisateur.name}
            title={estMoi ? 'Vous ne pouvez pas changer votre propre rôle' : 'Changer le rôle'}
          >
            <option value="learner">Apprenant</option>
            <option value="teacher">Enseignant</option>
            <option value="admin">Administrateur</option>
          </select>

          <button
            type="button"
            className="admin-mini-btn danger"
            onClick={() => surActivation(utilisateur)}
            disabled={estMoi}
            title={estMoi ? 'Vous ne pouvez pas désactiver votre propre compte' : ''}
          >
            {utilisateur.is_active ? 'Désactiver' : 'Réactiver'}
          </button>

          <button type="button" className="admin-mini-btn" onClick={() => surDeconnexion(utilisateur)}>
            Fermer ses sessions
          </button>

          <button type="button" className="admin-mini-btn" onClick={() => surJournal(utilisateur)}>
            Journal
          </button>
        </div>
      </td>
    </tr>
  )
}
