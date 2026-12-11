import toast from 'react-hot-toast'
import { encoderMessage } from '../utils/messages'


export function useEnvoiDonnees(moi) {
  async function envoyer(sujet, donnees, destinationIdentities) {
    try {
      await moi.publishData(encoderMessage(donnees), {
        reliable: true,
        topic: sujet,
        ...(destinationIdentities ? { destinationIdentities } : {}),
      })
      return true
    } catch {
      toast.error('Envoi impossible : la connexion au live est instable.')
      return false
    }
  }

  return envoyer
}
