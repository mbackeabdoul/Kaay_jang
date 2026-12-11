import { useAuth } from '../../auth/AuthContext'
import { nomsRoles } from '../../auth/roles'
import { useDashboard } from '../hooks/useDashboard'
import TableauAdmin from '../components/TableauAdmin'
import TableauApprenant from '../components/TableauApprenant'
import TableauEnseignant from '../components/TableauEnseignant'
import '../../../styles/composants.css'

export default function TableauDeBord() {
  const { user } = useAuth()
  const { donnees, erreurs, chargement } = useDashboard()

  const aujourdhui = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <>
      <div className="tableau-bienvenue">
        <div>
          <h2>Bonjour, {user.name.split(' ')[0]} 👋</h2>
          <p>Espace {nomsRoles[user.role].toLowerCase()} · {aujourdhui}</p>
        </div>
      </div>

      {chargement && <p>Chargement du tableau de bord...</p>}

      {erreurs.length > 0 && (
        <ul className="form-erreurs">
          {erreurs.map((erreur, index) => (
            <li key={index}>{erreur}</li>
          ))}
        </ul>
      )}

      {donnees && donnees.role === 'learner' && <TableauApprenant donnees={donnees} />}
      {donnees && donnees.role === 'teacher' && <TableauEnseignant donnees={donnees} />}
      {donnees && donnees.role === 'admin' && <TableauAdmin donnees={donnees} />}
    </>
  )
}
