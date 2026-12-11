export default function RepartitionBarres({ lignes }) {
  const maximum = Math.max(1, ...lignes.map((ligne) => ligne.valeur))

  return (
    <ul className="repartition">
      {lignes.map((ligne) => (
        <li key={ligne.libelle}>
          <div className="repartition-texte">
            <span>{ligne.libelle}</span>
            <strong>{ligne.valeur}</strong>
          </div>
          <div className="repartition-piste">
            <div
              className={'repartition-barre ton-' + (ligne.ton || 'bleu')}
              style={{ width: Math.round((ligne.valeur / maximum) * 100) + '%' }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}
