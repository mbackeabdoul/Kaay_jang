import { useEffect, useRef, useState } from 'react'
import { MESSAGES_GARDES } from '../constantes'
import { identifiantUnique, nomDe } from '../utils/format'


export function useChat({ moi, envoyer, chatOuvert }) {
  const [messages, setMessages] = useState([])
  const [nonLus, setNonLus] = useState(0)
  const chatOuvertRef = useRef(chatOuvert)

  useEffect(() => {
    chatOuvertRef.current = chatOuvert
  })

  function ajouter(message) {
    setMessages((anciens) => [...anciens.slice(-(MESSAGES_GARDES - 1)), message])
  }

  function recevoir({ sujet, donnees, participant }) {
    if (sujet !== 'chat' || typeof donnees.texte !== 'string' || !donnees.texte.trim()) return

    ajouter({
      id: identifiantUnique(),
      auteur: nomDe(participant),
      texte: donnees.texte.slice(0, 500),
      heure: new Date(),
      moi: false,
    })
    if (!chatOuvertRef.current) setNonLus((nombre) => nombre + 1)
  }

  async function envoyerMessage(texte) {
    const propre = texte.trim().slice(0, 500)
    if (!propre || !moi) return

    if (await envoyer('chat', { texte: propre })) {
      ajouter({ id: identifiantUnique(), auteur: nomDe(moi), texte: propre, heure: new Date(), moi: true })
    }
  }

  function marquerCommeLus() {
    setNonLus(0)
  }

  return { messages, nonLus, envoyerMessage, marquerCommeLus, recevoir }
}
