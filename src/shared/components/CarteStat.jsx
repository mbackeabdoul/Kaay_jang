export default function CarteStat({ Icone, valeur, libelle, ton = 'bleu', note }) {
  return (
    <article className={'carte-stat ton-' + ton}>
      <span className="carte-stat-icone">
        <Icone size={22} />
      </span>
      <div className="carte-stat-texte">
        <strong>{valeur}</strong>
        <span>{libelle}</span>
        {note && <small>{note}</small>}
      </div>
    </article>
  )
}
