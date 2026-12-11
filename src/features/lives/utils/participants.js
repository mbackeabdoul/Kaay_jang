import { estProfesseur } from '../roles'

export function ordonnerParticipants(salle, estHote) {
  const moi = salle.localParticipant
  const autres = Array.from(salle.remoteParticipants.values())

  return [moi, ...autres].sort((a, b) => Number(estProfesseur(b, estHote)) - Number(estProfesseur(a, estHote)))
}
