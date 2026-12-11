import { useState } from 'react'

export function useMainsLevees({ moi, envoyer }) {
  const [mains, setMains] = useState({})

  function changerMain(identity, levee) {
    setMains((actuelles) => {
      const copie = { ...actuelles }
      if (levee) copie[identity] = true
      else delete copie[identity]
      return copie
    })
  }

  function recevoir({ sujet, donnees, participant }) {
    if (sujet === 'main') changerMain(participant.identity, donnees.levee === true)
  }

  function retirer(identity) {
    setMains((actuelles) => {
      if (!actuelles[identity]) return actuelles
      const copie = { ...actuelles }
      delete copie[identity]
      return copie
    })
  }

  async function basculerMain() {
    if (!moi) return
    const levee = !mains[moi.identity]

    if (await envoyer('main', { levee })) changerMain(moi.identity, levee)
  }

  return {
    mains,
    nombreMains: Object.keys(mains).length,
    maMainLevee: moi ? Boolean(mains[moi.identity]) : false,
    basculerMain,
    recevoir,
    retirer,
  }
}
