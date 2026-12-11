import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getCourses, getCategories } from '../api'
import { useAppel } from '../../../shared/hooks/useAppel'
import { useRecherche, usePage } from '../../../shared/hooks/useRecherche'


export function useCatalogue(coursParPage) {
  const [parametres] = useSearchParams()
  const [courses, setCourses] = useState([])
  const [meta, setMeta] = useState(null)
  const [categories, setCategories] = useState([])
  const [categorie, setCategorie] = useState(parametres.get('categorie') || 'all')
  const { saisie, setSaisie, recherche, tropCourt } = useRecherche(parametres.get('q') || '')
  const [page, setPage] = usePage(recherche, categorie)
  const { erreurs, chargement, appeler } = useAppel(true)

  useEffect(() => {
    let annule = false

    appeler(async () => {
      const reponse = await getCourses({
        page,
        per_page: coursParPage,
        ...(recherche ? { search: recherche } : {}),
        ...(categorie !== 'all' ? { category: categorie } : {}),
      })
      if (annule) return
      setCourses(reponse.data)
      setMeta(reponse.meta)
    })

    return () => {
      annule = true
    }
  }, [page, recherche, categorie, coursParPage])

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]))
  }, [])

  function changerPage(numero) {
    setPage(numero)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return {
    courses,
    meta,
    categories,
    categorie,
    setCategorie,
    saisie,
    setSaisie,
    recherche,
    tropCourt,
    erreurs,
    chargement,
    changerPage,
  }
}
