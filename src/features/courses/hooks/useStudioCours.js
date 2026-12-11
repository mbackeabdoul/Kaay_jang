import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { getMesCoursPage, publishCourse, archiveCourse, deleteCourse } from '../api'
import { useAppel } from '../../../shared/hooks/useAppel'
import { useRecherche, usePage } from '../../../shared/hooks/useRecherche'

const COURS_PAR_PAGE = 10


export function useStudioCours() {
  const [cours, setCours] = useState([])
  const [meta, setMeta] = useState(null)
  const [filtre, setFiltre] = useState('all')
  const { saisie, setSaisie, recherche, tropCourt } = useRecherche()
  const [page, setPage] = usePage(filtre, recherche)
  const { erreurs, chargement, appeler } = useAppel(true)

  function charger() {
    appeler(async () => {
      const reponse = await getMesCoursPage({
        page,
        per_page: COURS_PAR_PAGE,
        ...(filtre !== 'all' ? { status: filtre } : {}),
        ...(recherche ? { search: recherche } : {}),
      })

      if (reponse.data.length === 0 && page > 1) {
        setPage(page - 1)
        return
      }
      setCours(reponse.data)
      setMeta(reponse.meta)
    })
  }

  useEffect(() => {
    charger()
  }, [page, filtre, recherche])

  async function agir(action, id, message) {
    const reussi = await appeler(async () => {
      await action(id)
      toast.success(message)
    })

    if (reussi) charger()
  }

  return {
    cours,
    meta,
    erreurs,
    chargement,
    filtre,
    setFiltre,
    saisie,
    setSaisie,
    recherche,
    tropCourt,
    changerPage: setPage,
    publier: (unCours) => agir(publishCourse, unCours.id, 'Cours publié.'),
    archiver: (unCours) => agir(archiveCourse, unCours.id, 'Cours archivé.'),
    supprimer: (unCours) => {
      if (window.confirm('Supprimer le brouillon « ' + unCours.title + ' » ?')) {
        agir(deleteCourse, unCours.id, 'Brouillon supprimé.')
      }
    },
  }
}
