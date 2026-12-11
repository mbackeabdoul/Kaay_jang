import { Link } from 'react-router-dom'

export default function ActionsRapides({ actions }) {
  return (
    <div className="actions-rapides">
      {actions.map((action) => (
        <Link key={action.to} to={action.to} className="action-rapide">
          <span className="action-rapide-icone">
            <action.Icone size={20} />
          </span>
          <span>
            <strong>{action.texte}</strong>
            <small>{action.description}</small>
          </span>
        </Link>
      ))}
    </div>
  )
}
