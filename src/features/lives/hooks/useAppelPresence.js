import { useRef, useState } from 'react'
import { identifiantUnique, nomDe } from '../utils/format'


export function useAppelPresence({ moi, estHote, envoyer }) {
  const [appelPresence, setAppelPresence] = useState(null)
  const appelRef = useRef(null)

  function changerAppel(appel) {
    appelRef.current = appel
    setAppelPresence(appel)
  }

  function ajouterConfirmation(identity, nom) {
    const actuel = appelRef.current
    changerAppel({ ...actuel, confirmations: { ...actuel.confirmations, [identity]: nom } })
  }

  function recevoir({ sujet, donnees, participant, emetteurEstProf }) {
    if (sujet !== 'presence' || typeof donnees.id !== 'string') return

    if (donnees.type === 'start' && emetteurEstProf) {
      changerAppel({
        id: donnees.id,
        initiateur: participant.identity,
        confirmations: { [participant.identity]: nomDe(participant) },
      })
    } else if (donnees.type === 'confirm') {
      if (appelRef.current && appelRef.current.id === donnees.id) {
        ajouterConfirmation(participant.identity, nomDe(participant))
      }
    } else if (donnees.type === 'end' && emetteurEstProf) {
      const actuel = appelRef.current
      if (actuel && actuel.id === donnees.id && actuel.initiateur === participant.identity) changerAppel(null)
    }
  }

  function retirer(identity) {
    const actuel = appelRef.current
    if (!actuel || !actuel.confirmations[identity]) return

    const confirmations = { ...actuel.confirmations }
    delete confirmations[identity]
    changerAppel({ ...actuel, confirmations })
  }

  async function basculerAppelPresence() {
    if (!moi || !estHote) return

    const actuel = appelRef.current
    if (actuel) {
      if (await envoyer('presence', { type: 'end', id: actuel.id })) changerAppel(null)
      return
    }

    const nouvelAppel = {
      id: identifiantUnique(),
      initiateur: moi.identity,
      confirmations: { [moi.identity]: nomDe(moi) },
    }
    changerAppel(nouvelAppel)

    if (!(await envoyer('presence', { type: 'start', id: nouvelAppel.id }))) changerAppel(null)
  }

  async function confirmerPresence() {
    if (!moi || !appelPresence || appelPresence.confirmations[moi.identity]) return

    if (await envoyer('presence', { type: 'confirm', id: appelPresence.id })) {
      const actuel = appelRef.current
      if (!actuel || actuel.id !== appelPresence.id) return
      ajouterConfirmation(moi.identity, nomDe(moi))
    }
  }

  const nombreConfirmations = appelPresence
    ? Object.keys(appelPresence.confirmations).filter((identity) => identity !== appelPresence.initiateur).length
    : 0

  return { appelPresence, nombreConfirmations, basculerAppelPresence, confirmerPresence, recevoir, retirer }
}
