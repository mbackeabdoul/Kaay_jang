import { Link } from 'react-router-dom'
import { degradeDe, initiales } from '../../../shared/utils/couleurs'
import '../../../styles/cartes-cours.css'

export default function CarteCours({ cours, statut, libelleStatut, action }) {
  const aUneImage = Boolean(cours.image_url)
  const styleImage = aUneImage
    ? { backgroundImage: 'linear-gradient(rgba(18,38,77,0.05), rgba(18,38,77,0.25)), url("' + cours.image_url + '")' }
    : { backgroundImage: degradeDe(cours.title) }

  return (
    <article className="cours-carte">
      <Link to={'/cours/' + cours.id} className="cours-carte-image" style={styleImage} aria-label={cours.title}>
        {!aUneImage && <span className="cours-carte-initiales">{initiales(cours.title)}</span>}
        {cours.category && <span className="cours-carte-categorie">{cours.category.name}</span>}
        {statut && <span className={'cours-carte-statut ' + statut}>{libelleStatut}</span>}
      </Link>

      <div className="cours-carte-corps">
        <h3 className="cours-carte-titre">{cours.title}</h3>
        <p className="cours-carte-description">{cours.description || 'Aucune description pour le moment.'}</p>

        <div className="cours-carte-pied">
          <span>{cours.created_at ? 'Ajouté le ' + new Date(cours.created_at).toLocaleDateString('fr-FR') : ''}</span>
          {action || (
            <Link to={'/cours/' + cours.id} className="cours-carte-lien">
              Voir le cours →
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
