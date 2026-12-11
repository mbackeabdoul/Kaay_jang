import { DisconnectReason } from 'livekit-client'

export function messageDeCoupure(motif) {
  switch (motif) {
    case DisconnectReason.ROOM_DELETED:
    case DisconnectReason.ROOM_CLOSED:
      return 'Le live est terminé.'
    case DisconnectReason.PARTICIPANT_REMOVED:
      return 'Le professeur vous a retiré du live.'
    case DisconnectReason.DUPLICATE_IDENTITY:
      return 'Vous êtes déjà dans ce live depuis un autre onglet ou un autre appareil.'
    case DisconnectReason.JOIN_FAILURE:
    case DisconnectReason.SIGNAL_CLOSE:
    case DisconnectReason.STATE_MISMATCH:
      return 'Connexion au live perdue. Vérifiez votre réseau.'
    default:
      return 'Vous avez été déconnecté du live.'
  }
}
