import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { getDemandesPage, approuverInscription, refuserInscription } from '../api'
import { useAppel } from '../../../shared/hooks/useAppel'
import { useRecherche, usePage } from '../../../shared/hooks/useRecherche'

const DEMANDES_PAR_PAGE = 10


export function useDemandes() {
  const [statut, setStatut] = useState('pending')
  const [demandes, setDemandes] = useState([])
  const [meta, setMeta] = useState(null)
  const { saisie, setSaisie, recherche, tropCourt } = useRecherche()
  const [page, setPage] = usePage(statut, recherche)
  const { erreurs, chargement, appeler } = useAppel(true)

  function charger() {
    appeler(async () => {
      const reponse = await getDemandesPage({
        status: statut,
        page,
        per_page: DEMANDES_PAR_PAGE,
        ...(recherche ? { search: recherche } : {}),
      })

      if (reponse.data.length === 0 && page > 1) {
        setPage(page - 1)
        return
      }
      setDemandes(reponse.data)
      setMeta(reponse.meta)
    })
  }

  useEffect(() => {
    charger()
  }, [statut, page, recherche])

  async function decider(action, id, message) {
    const reussi = await appeler(async () => {
      await action(id)
      toast.success(message)
    })

    if (reussi) charger()
  }

  return {
    demandes,
    meta,
    erreurs,
    chargement,
    statut,
    setStatut,
    saisie,
    setSaisie,
    recherche,
    tropCourt,
    changerPage: setPage,
    accepter: (demande) => decider(approuverInscription, demande.id, 'Inscription acceptée.'),
    refuser: (demande) => decider(refuserInscription, demande.id, 'Demande refusée.'),
    retirerAcces: (demande) => decider(refuserInscription, demande.id, 'Accès retiré.'),
  }
}
