import { useEffect, useState } from 'react'
import { getLivesSuivis } from '../api'
import { useAppel } from '../../../shared/hooks/useAppel'
import { usePaginationLocale } from '../../../shared/hooks/usePaginationLocale'

const DELAI_RAFRAICHISSEMENT = 10000
const LIVES_PAR_PAGE = 9


export function useLivesSuivis() {
  const [lives, setLives] = useState([])
  const { erreurs, chargement, appeler } = useAppel(true)

  function charger() {
    appeler(async () => {
      const reponse = await getLivesSuivis()
      setLives(Array.isArray(reponse) ? reponse : reponse?.data || [])
    })
  }

  useEffect(() => {
    charger()
    const minuteur = setInterval(charger, DELAI_RAFRAICHISSEMENT)
    return () => clearInterval(minuteur)
  }, [])

  const ordre = { live: 0, scheduled: 1, ended: 2 }
  const tries = [...lives].sort((a, b) => (ordre[a.status] ?? 3) - (ordre[b.status] ?? 3))
  const pagination = usePaginationLocale(tries, LIVES_PAR_PAGE)

  return {
    lives,
    livesDeLaPage: pagination.elementsDeLaPage,
    meta: pagination.meta,
    changerPage: pagination.changerPage,
    erreurs,
    chargement,
  }
}
