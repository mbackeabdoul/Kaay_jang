import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { getMesLives, planifierLive, demarrerLive, terminerLive } from '../api'
import { getMesCours } from '../../courses/api'
import { useAppel } from '../../../shared/hooks/useAppel'

function enTableau(reponse) {
  return Array.isArray(reponse) ? reponse : reponse?.data || []
}


export function useMesLives() {
  const [lives, setLives] = useState([])
  const [cours, setCours] = useState([])
  const { erreurs, chargement, appeler } = useAppel(true)

  function charger() {
    appeler(async () => {
      setLives(enTableau(await getMesLives()))
    })
  }

  useEffect(() => {
    charger()
    getMesCours()
      .then((reponse) => setCours(enTableau(reponse)))
      .catch(() => setCours([]))
  }, [])

  async function planifier(donnees) {
    const reussi = await appeler(async () => {
      await planifierLive(donnees)
      toast.success('Live programmé.')
    })

    if (reussi) charger()
    return reussi
  }

  function demarrer(live) {
    return appeler(async () => {
      await demarrerLive(live.id)
    })
  }

  async function terminer(live) {
    if (!window.confirm('Terminer « ' + live.title + ' » ?')) return

    const reussi = await appeler(async () => {
      await terminerLive(live.id)
      toast.success('Live terminé.')
    })

    if (reussi) charger()
  }

  return { lives, cours, erreurs, chargement, planifier, demarrer, terminer }
}
