import { Link } from 'react-router-dom'

export default function EtatVide({ Icone, titre, texte, lien, texteLien }) {
  return (
    <div className="etat-vide">
      {Icone && (
        <span className="etat-vide-icone">
          <Icone size={28} />
        </span>
      )}
      <h3>{titre}</h3>
      {texte && <p>{texte}</p>}
      {lien && (
        <Link to={lien} className="btn-royal btn-sm">
          {texteLien}
        </Link>
      )}
    </div>
  )
}
