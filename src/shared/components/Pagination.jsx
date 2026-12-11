import { ChevronLeft, ChevronRight } from 'lucide-react'
import '../../styles/categories.css'

function listerPages(courante, total) {
  const pages = []

  for (let numero = 1; numero <= total; numero++) {
    const estProche = numero >= courante - 1 && numero <= courante + 1

    if (numero === 1 || numero === total || estProche) {
      pages.push(numero)
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...')
    }
  }

  return pages
}

export default function Pagination({ meta, surChangement }) {
  if (!meta || meta.total_pages <= 1) return null

  const pages = listerPages(meta.page, meta.total_pages)

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="btn-outline btn-sm"
        aria-label="Page précédente"
        title="Page précédente"
        disabled={meta.page <= 1}
        onClick={() => surChangement(meta.page - 1)}
      >
        <ChevronLeft size={18} aria-hidden="true" />
      </button>

      {pages.map((numero, index) =>
        numero === '...' ? (
          <span key={'points-' + index} className="pagination-points" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={numero}
            type="button"
            className={numero === meta.page ? 'btn-royal btn-sm' : 'btn-outline btn-sm'}
            aria-label={'Page ' + numero}
            aria-current={numero === meta.page ? 'page' : undefined}
            onClick={() => surChangement(numero)}
          >
            {numero}
          </button>
        ),
      )}

      <button
        type="button"
        className="btn-outline btn-sm"
        aria-label="Page suivante"
        title="Page suivante"
        disabled={meta.page >= meta.total_pages}
        onClick={() => surChangement(meta.page + 1)}
      >
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </nav>
  )
}
