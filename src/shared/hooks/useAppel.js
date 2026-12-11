import { useState } from 'react'

export function useAppel(chargementDepart = false) {
  const [erreurs, setErreurs] = useState([])
  const [chargement, setChargement] = useState(chargementDepart)

  async function appeler(fonction) {
    setErreurs([])
    setChargement(true)
    let reussi = true

    try {
      await fonction()
    } catch (error) {
      setErreurs(error.messages || ['Une erreur est survenue.'])
      reussi = false
    }

    setChargement(false)
    return reussi
  }

  return { erreurs, setErreurs, chargement, appeler }
}