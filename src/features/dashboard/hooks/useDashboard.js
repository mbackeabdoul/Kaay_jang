import { useEffect, useState } from 'react'
import { getDashboard } from '../api'
import { useAppel } from '../../../shared/hooks/useAppel'

export function useDashboard() {
  const [donnees, setDonnees] = useState(null)
  const { erreurs, chargement, appeler } = useAppel(true)

  useEffect(() => {
    appeler(async () => {
      setDonnees(await getDashboard())
    })
  }, [])

  return { donnees, erreurs, chargement }
}
