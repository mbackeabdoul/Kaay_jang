import { useEffect, useState } from 'react'
import { REACTIONS } from '../constantes'
import { nomDe } from '../utils/format'
import { creerReaction } from '../utils/reactions'

const DUREE_AFFICHAGE = 3000


export function useReactions({ moi, envoyer }) {
  const [reactions, setReactions] = useState([])

  function ajouter(reaction) {
    setReactions((actuelles) => [...actuelles.slice(-29), reaction])
  }

  function recevoir({ sujet, donnees, participant }) {
    if (sujet === 'reaction' && REACTIONS.includes(donnees.emoji)) {
      ajouter(creerReaction(participant.identity, nomDe(participant), donnees.emoji))
    }
  }

  async function envoyerReaction(emoji) {
    if (!moi || !REACTIONS.includes(emoji)) return

    if (await envoyer('reaction', { emoji })) {
      ajouter(creerReaction(moi.identity, nomDe(moi), emoji))
    }
  }

  useEffect(() => {
    if (reactions.length === 0) return
    const minuteur = setTimeout(() => {
      const limite = Date.now() - DUREE_AFFICHAGE
      setReactions((actuelles) => actuelles.filter((reaction) => reaction.timestamp > limite))
    }, DUREE_AFFICHAGE)
    return () => clearTimeout(minuteur)
  }, [reactions])

  return { reactions, envoyerReaction, recevoir }
}
