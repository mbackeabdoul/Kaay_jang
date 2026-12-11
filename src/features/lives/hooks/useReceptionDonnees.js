import { useCallback } from 'react'
import toast from 'react-hot-toast'

const decodeur = new TextDecoder()

export default function useReceptionDonnees({
  estHoteRef,
  panneauRef,
  appelPresenceRef,
  setMessages,
  setNonLus,
  setMains,
  setReactions,
  setAppelPresence,
  setSollicitation,
  setSonSollicitationBloque,
  alertesSonoresActivesRef,
  contexteAudioRef,
  signalSonoreRef,
  setQuiz,
  nomDe,
  creerReaction,
  reactionsAutorisees,
  messagesGardes,
  jouerSignalSonore,
}) {
  return useCallback(
    (salle, contenu, participant, _mode, sujet) => {
      if (!participant) return

      let donnees
      try {
        donnees = JSON.parse(decodeur.decode(contenu))
      } catch {
        return
      }

      if (!donnees || typeof donnees !== 'object') return

      if (sujet === 'chat' && typeof donnees.texte === 'string' && donnees.texte.trim()) {
        const message = {
          id: Date.now() + '-' + Math.random(),
          auteur: nomDe(participant),
          texte: donnees.texte.slice(0, 500),
          heure: new Date(),
          moi: false,
        }
        setMessages((anciens) => [...anciens.slice(-(messagesGardes - 1)), message])
        if (panneauRef.current !== 'chat') setNonLus((nombre) => nombre + 1)
      }

      if (sujet === 'main') {
        setMains((actuelles) => {
          const copie = { ...actuelles }
          if (donnees.levee === true) copie[participant.identity] = true
          else delete copie[participant.identity]
          return copie
        })
      }

      if (sujet === 'reaction' && reactionsAutorisees.includes(donnees.emoji)) {
        const reaction = creerReaction(participant.identity, nomDe(participant), donnees.emoji)
        setReactions((actuelles) => [...actuelles.slice(-29), reaction])
      }

      if (sujet === 'presence' && typeof donnees.id === 'string') {
        if (donnees.type === 'start') {
          const nouvelAppel = {
            id: donnees.id,
            initiateur: participant.identity,
            confirmations: { [participant.identity]: nomDe(participant) },
          }
          appelPresenceRef.current = nouvelAppel
          setAppelPresence(nouvelAppel)
        } else if (donnees.type === 'confirm') {
          const actuel = appelPresenceRef.current
          if (actuel?.id === donnees.id) {
            const misAJour = {
              ...actuel,
              confirmations: { ...actuel.confirmations, [participant.identity]: nomDe(participant) },
            }
            appelPresenceRef.current = misAJour
            setAppelPresence(misAJour)
          }
        } else if (donnees.type === 'end') {
          const actuel = appelPresenceRef.current
          if (actuel?.id === donnees.id && actuel.initiateur === participant.identity) {
            appelPresenceRef.current = null
            setAppelPresence(null)
          }
        }
      }

      if (sujet === 'attention' && donnees.type === 'ping' && !estHoteRef.current) {
        setSollicitation({ id: Date.now(), professeur: nomDe(participant) })
        const joue = alertesSonoresActivesRef.current
          ? jouerSignalSonore(contexteAudioRef.current, signalSonoreRef)
          : false
        setSonSollicitationBloque(!joue)
      }

      if (
        sujet === 'controle-micro' &&
        donnees.type === 'mute' &&
        donnees.targetIdentity === salle.localParticipant.identity &&
        !estHoteRef.current
      ) {
        salle.localParticipant
          .setMicrophoneEnabled(false)
          .then(() => toast('Le professeur a coupé votre micro. Vous pouvez le réactiver quand vous le souhaitez.'))
          .catch((error) => {
            console.error('Coupure du micro impossible :', error)
            toast.error('Impossible de couper le micro. Vérifiez les permissions du navigateur.')
          })
      }

      if (sujet === 'quiz') {
        if (
          donnees.type === 'start' &&
          !estHoteRef.current &&
          typeof donnees.id === 'string' &&
          typeof donnees.question === 'string' &&
          Array.isArray(donnees.options) &&
          donnees.options.length >= 2 &&
          donnees.options.length <= 4 &&
          donnees.options.every((option) => typeof option === 'string')
        ) {
          setQuiz({
            id: donnees.id,
            question: donnees.question,
            options: donnees.options,
            professeur: participant.identity,
            bonneReponse: null,
            reponses: {},
            actif: true,
            reponse: null,
          })
        } else if (donnees.type === 'answer' && estHoteRef.current && Number.isInteger(donnees.reponse)) {
          setQuiz((actuel) => {
            if (
              !actuel?.actif ||
              actuel.id !== donnees.id ||
              donnees.reponse < 0 ||
              donnees.reponse >= actuel.options.length ||
              Object.hasOwn(actuel.reponses, participant.identity)
            ) {
              return actuel
            }

            return {
              ...actuel,
              reponses: { ...actuel.reponses, [participant.identity]: donnees.reponse },
            }
          })
        } else if (donnees.type === 'close' && !estHoteRef.current) {
          setQuiz((actuel) =>
            actuel?.id === donnees.id && actuel.professeur === participant.identity
              ? { ...actuel, actif: false }
              : actuel,
          )
        }
      }
    },
    [
      alertesSonoresActivesRef,
      appelPresenceRef,
      contexteAudioRef,
      creerReaction,
      estHoteRef,
      jouerSignalSonore,
      messagesGardes,
      nomDe,
      panneauRef,
      reactionsAutorisees,
      setAppelPresence,
      setMains,
      setMessages,
      setNonLus,
      setQuiz,
      setReactions,
      setSollicitation,
      setSonSollicitationBloque,
      signalSonoreRef,
    ],
  )
}
