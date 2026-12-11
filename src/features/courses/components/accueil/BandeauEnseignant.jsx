import { Link } from 'react-router-dom'

export default function BandeauEnseignant() {
  return (
    <section className="section-accueil derniere">
      <div className="bandeau-enseignant">
        <div>
          <h2>Vous enseignez ? Partagez vos cours.</h2>
          <p>
            Publiez vos cours, organisez votre programme, acceptez vos apprenants et animez des lives avec micro,
            caméra, quiz et appel de présence.
          </p>
        </div>
        <Link to="/inscription" className="btn-royal">
          Devenir enseignant
        </Link>
      </div>
    </section>
  )
}
