import { Link } from 'react-router-dom'
import CarteCours from '../../courses/components/CarteCours'

const LIBELLES = {
  pending: 'En attente',
  approved: 'Acceptée',
  rejected: 'Refusée',
}

export default function CarteInscription({ inscription }) {
  const cours = inscription.course

  return (
    <CarteCours
      cours={cours}
      statut={inscription.status}
      libelleStatut={LIBELLES[inscription.status]}
      action={
        <Link to={'/cours/' + cours.id} className="cours-carte-lien">
          {inscription.status === 'approved' ? 'Continuer →' : 'Voir le cours →'}
        </Link>
      }
    />
  )
}
