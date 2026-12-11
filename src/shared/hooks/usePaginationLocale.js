import { useState } from 'react'

export function usePaginationLocale(elements, parPage) {
  const [page, setPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(elements.length / parPage))
  const pageCourante = Math.min(page, totalPages)
  const debut = (pageCourante - 1) * parPage

  return {
    elementsDeLaPage: elements.slice(debut, debut + parPage),
    meta: { page: pageCourante, per_page: parPage, total: elements.length, total_pages: totalPages },
    changerPage: setPage,
    revenirPage1: () => setPage(1),
  }
}
