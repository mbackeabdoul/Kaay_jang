export default function FiltresCategories({ categories, categorie, surChoix }) {
  if (categories.length === 0) return null

  return (
    <div className="filter-bar" aria-label="Filtrer par catégorie">
      <button
        type="button"
        className={categorie === 'all' ? 'filter-pill active' : 'filter-pill'}
        onClick={() => surChoix('all')}
      >
        Toutes
      </button>
      {categories.map((uneCategorie) => (
        <button
          key={uneCategorie.id}
          type="button"
          className={categorie === uneCategorie.slug ? 'filter-pill active' : 'filter-pill'}
          onClick={() => surChoix(uneCategorie.slug)}
        >
          {uneCategorie.name}
        </button>
      ))}
    </div>
  )
}
