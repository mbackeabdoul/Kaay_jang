import { useEffect, useState } from 'react'
import { getMyEnrollments } from '../api'
import { useAppel } from '../../../shared/hooks/useAppel'
import { usePaginationLocale } from '../../../shared/hooks/usePaginationLocale'

const PAR_PAGE = 9


export function useMesInscriptions() {
  const [inscriptions, setInscriptions] = useState([])
  const [statut, setStatut] = useState('all')
  const { erreurs, chargement, appeler } = useAppel(true)

  useEffect(() => {
    appeler(async () => {
      setInscriptions(await getMyEnrollments())
    })
  }, [])

  const filtrees = statut === 'all' ? inscriptions : inscriptions.filter((inscription) => inscription.status === statut)
  const pagination = usePaginationLocale(filtrees, PAR_PAGE)

  const compteurs = {
    all: inscriptions.length,
    approved: inscriptions.filter((inscription) => inscription.status === 'approved').length,
    pending: inscriptions.filter((inscription) => inscription.status === 'pending').length,
    rejected: inscriptions.filter((inscription) => inscription.status === 'rejected').length,
  }

  function choisirStatut(nouveau) {
    setStatut(nouveau)
    pagination.revenirPage1()
  }

  return {
    inscriptions,
    inscriptionsDeLaPage: pagination.elementsDeLaPage,
    meta: pagination.meta,
    changerPage: pagination.changerPage,
    statut,
    choisirStatut,
    compteurs,
    erreurs,
    chargement,
  }
}
