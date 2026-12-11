import { initiales, degradeDe } from '../../../shared/utils/couleurs'

export default function TableauDemandes({ demandes, surAccepter, surRefuser, surRetirer }) {
  return (
    <div className="tableau-donnees">
      <table>
        <thead>
          <tr>
            <th>Apprenant</th>
            <th>Cours</th>
            <th>Demande du</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {demandes.map((demande) => (
            <tr key={demande.id}>
              <td>
                <div className="admin-utilisateur">
                  <span className="admin-avatar" style={{ backgroundImage: degradeDe(demande.user.name) }}>
                    {initiales(demande.user.name)}
                  </span>
                  <div>
                    <strong>{demande.user.name}</strong>
                    <small>{demande.user.email}</small>
                  </div>
                </div>
              </td>
              <td>{demande.course.title}</td>
              <td>{new Date(demande.created_at).toLocaleDateString('fr-FR')}</td>
              <td>
                <div className="actions-ligne">
                  {demande.status !== 'approved' && (
                    <button type="button" className="btn-royal btn-sm" onClick={() => surAccepter(demande)}>
                      Accepter
                    </button>
                  )}
                  {demande.status === 'pending' && (
                    <button type="button" className="btn-outline btn-sm" onClick={() => surRefuser(demande)}>
                      Refuser
                    </button>
                  )}
                  {demande.status === 'approved' && (
                    <button type="button" className="btn-outline btn-sm" onClick={() => surRetirer(demande)}>
                      Retirer l’accès
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
