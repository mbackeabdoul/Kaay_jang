export default function FiltresPastilles({ options, valeur, surChoix, etiquette }) {
  return (
    <div className="filter-bar" aria-label={etiquette}>
      {options.map((option) => (
        <button
          key={option.cle}
          type="button"
          className={valeur === option.cle ? 'filter-pill active' : 'filter-pill'}
          onClick={() => surChoix(option.cle)}
        >
          {option.texte}
          {option.compteur !== undefined ? ' (' + option.compteur + ')' : ''}
        </button>
      ))}
    </div>
  )
}
