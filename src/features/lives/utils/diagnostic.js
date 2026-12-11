import { nomDe } from './format'

export function decrireSalle(salle) {
  const moi = salle.localParticipant
  const autres = Array.from(salle.remoteParticipants.values())

  const lignes = [
    'Connexion : ' + salle.state,
    'Son autorisé par le navigateur : ' + (salle.canPlaybackAudio ? 'oui' : 'NON'),
    'Moi : micro ' + (moi.isMicrophoneEnabled ? 'allumé' : 'coupé') + ', caméra ' + (moi.isCameraEnabled ? 'allumée' : 'coupée'),
    'Autres personnes dans la salle : ' + autres.length,
  ]

  autres.forEach((participant) => {
    const publications = Array.from(participant.trackPublications.values())
    const detail =
      publications.length === 0
        ? 'rien de publié (micro et caméra coupés ?)'
        : publications
            .map(
              (publication) =>
                publication.source + ' ' + (publication.track ? 'REÇU' : 'NON reçu') + (publication.isMuted ? ' (coupé)' : ''),
            )
            .join(', ')
    lignes.push('- ' + nomDe(participant) + ' : ' + detail)
  })

  return lignes.join('\n')
}
