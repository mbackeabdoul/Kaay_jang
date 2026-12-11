import { useEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'

function heure(date) {
  return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}

export default function PanneauChat({ messages, surEnvoi }) {
  const [texte, setTexte] = useState('')
  const finListe = useRef(null)

  useEffect(() => {
    finListe.current?.scrollIntoView({ block: 'end' })
  }, [messages.length])

  function envoyer(evenement) {
    evenement.preventDefault()
    if (!texte.trim()) return
    surEnvoi(texte)
    setTexte('')
  }

  return (
    <>
      <div className="chat-liste">
        {messages.length === 0 && <p className="panneau-vide">Aucun message. Écrivez le premier !</p>}

        {messages.map((message) => (
          <div key={message.id} className={message.moi ? 'chat-message moi' : 'chat-message'}>
            <span className="chat-auteur">
              {message.moi ? 'Vous' : message.auteur} · {heure(message.heure)}
            </span>
            <p>{message.texte}</p>
          </div>
        ))}
        <div ref={finListe} />
      </div>

      <form className="chat-form" onSubmit={envoyer}>
        <input
          type="text"
          value={texte}
          onChange={(evenement) => setTexte(evenement.target.value)}
          placeholder="Écrire un message..."
          maxLength={500}
          aria-label="Votre message"
        />
        <button type="submit" className="chat-envoyer" disabled={!texte.trim()} aria-label="Envoyer">
          <Send size={16} />
        </button>
      </form>
    </>
  )
}
