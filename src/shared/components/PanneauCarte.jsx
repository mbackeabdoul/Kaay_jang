export default function PanneauCarte({ titre, sousTitre, children }) {
  return (
    <section className="panneau-carte">
      <header className="panneau-carte-entete">
        <h3>{titre}</h3>
        {sousTitre && <span>{sousTitre}</span>}
      </header>
      <div className="panneau-carte-corps">{children}</div>
    </section>
  )
}
