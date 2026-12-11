import toast from 'react-hot-toast'
import { couperMicroServeur, couperTousLesMicros } from '../api'
import { nomDe } from '../utils/format'

function messageErreur(error, parDefaut) {
  return (error.messages && error.messages[0]) || parDefaut
}


export function useControleMicros({ salle, moi, estHote, liveId, envoyer }) {
  async function couperMicroParticipant(participant) {
    if (!estHote || !moi || participant.isLocal || !participant.isMicrophoneEnabled) return

    try {
      const resultat = await couperMicroServeur(liveId, participant.identity)
      if (resultat.muted > 0) {
        toast.success('Micro de ' + nomDe(participant) + ' coupé.')
        await envoyer('controle-micro', { type: 'info' }, [participant.identity])
      } else {
        toast('Ce micro était déjà coupé.')
      }
    } catch (error) {
      toast.error(messageErreur(error, 'Impossible de couper le micro.'))
    }
  }

  async function couperTousLesMicrosApprenants() {
    if (!estHote || !moi) return

    const concernes = Array.from(salle.remoteParticipants.values()).filter((participant) => participant.isMicrophoneEnabled)
    if (concernes.length === 0) {
      toast('Aucun micro à couper.')
      return
    }

    try {
      await couperTousLesMicros(liveId)
      toast.success('Les micros des apprenants sont coupés.')
      await envoyer('controle-micro', { type: 'info' }, concernes.map((participant) => participant.identity))
    } catch (error) {
      toast.error(messageErreur(error, 'Impossible de couper les micros.'))
    }
  }

  function recevoir({ sujet, donnees, emetteurEstProf }) {
    if (sujet === 'controle-micro' && donnees.type === 'info' && emetteurEstProf && !estHote) {
      toast('Le professeur a coupé votre micro.')
    }
  }

  return { couperMicroParticipant, couperTousLesMicrosApprenants, recevoir }
}
