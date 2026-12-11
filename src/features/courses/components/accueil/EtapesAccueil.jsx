const ETAPES = [
  {
    titre: 'Créez votre compte',
    texte: 'Inscrivez-vous en quelques secondes avec votre e-mail, puis confirmez-le pour activer votre espace.',
  },
  {
    titre: 'Demandez l’accès à un cours',
    texte: 'Parcourez le catalogue, choisissez un cours et envoyez votre demande. L’enseignant l’accepte ou non.',
  },
  {
    titre: 'Suivez le cours et les lives',
    texte: 'Retrouvez vos cours dans « Mes cours » et rejoignez les lives en direct avec votre enseignant.',
  },
]

export default function EtapesAccueil() {
  return (
    <section className="section-accueil">
      <div className="section-accueil-entete">
        <div>
          <span className="eyebrow">Comment ça marche</span>
          <h2>Commencer en trois étapes</h2>
        </div>
      </div>

      <div className="etapes-grille">
        {ETAPES.map((etape, index) => (
          <article key={etape.titre} className="etape">
            <span className="etape-numero">{index + 1}</span>
            <h3>{etape.titre}</h3>
            <p>{etape.texte}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
