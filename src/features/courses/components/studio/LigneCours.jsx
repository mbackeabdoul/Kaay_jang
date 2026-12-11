import { Link } from 'react-router-dom'
import { Pencil, Trash2 } from 'lucide-react'
import { degradeDe, initiales } from '../../../../shared/utils/couleurs'

const STATUTS = {
  draft: { texte: 'Brouillon', ton: 'or' },
  published: { texte: 'Publié', ton: 'vert' },
  archived: { texte: 'Archivé', ton: 'gris' },
}

export default function LigneCours({ cours, surPublier, surArchiver, surSupprimer }) {
  const statut = STATUTS[cours.status]
  const styleImage = cours.image_url
    ? { backgroundImage: 'url("' + cours.image_url + '")' }
    : { backgroundImage: degradeDe(cours.title) }

  return (
    <tr>
      <td>
        <div className="cellule-cours">
          <span className="cellule-cours-image" style={styleImage}>
            {!cours.image_url && initiales(cours.title)}
          </span>
          <div>
            <strong>{cours.title}</strong>
            <small>{cours.category ? cours.category.name : 'Sans catégorie'}</small>
          </div>
        </div>
      </td>
      <td>
        <span className={'pastille ' + statut.ton}>{statut.texte}</span>
      </td>
      <td>{cours.created_at ? new Date(cours.created_at).toLocaleDateString('fr-FR') : '—'}</td>
      <td>
        <div className="actions-ligne">
          <Link to={'/cours/' + cours.id} className="btn-outline btn-sm">
            Voir
          </Link>

          {cours.status === 'draft' && (
            <button type="button" className="btn-royal btn-sm" onClick={() => surPublier(cours)}>
              Publier
            </button>
          )}

          {cours.status === 'published' && (
            <button type="button" className="btn-outline btn-sm" onClick={() => surArchiver(cours)}>
              Archiver
            </button>
          )}

          <Link to={'/enseignant/cours/' + cours.id} className="icon-btn" aria-label="Modifier">
            <Pencil size={15} />
          </Link>

          {cours.status === 'draft' && (
            <button type="button" className="icon-btn danger" aria-label="Supprimer le brouillon" onClick={() => surSupprimer(cours)}>
              <Trash2 size={15} />
            </button>
          )}
        </div>
      </td>
    </tr>
  )
}
