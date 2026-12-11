import { useState } from 'react'
import { Track } from 'livekit-client'
import { estProfesseur } from '../../roles'
import { nomDe } from '../../utils/format'
import TuileVideo from './TuileVideo'

export default function SceneVideo({ participants, estHote, mains, verifications }) {
  const [epingle, setEpingle] = useState(null) 

  const ecranActif = participants.find((participant) => participant.getTrackPublication(Track.Source.ScreenShare)?.track)
  const participantEpingle = participants.find((participant) => participant.identity === epingle)
  const enGrand = ecranActif || participantEpingle
  const colonnes = Math.min(Math.ceil(Math.sqrt(participants.length)), 4)

  function tuileCamera(participant) {
    return (
      <TuileVideo
        key={participant.identity}
        participant={participant}
        source={Track.Source.Camera}
        epingle={epingle === participant.identity}
        surEpingler={() => setEpingle(epingle === participant.identity ? null : participant.identity)}
        mainLevee={Boolean(mains[participant.identity])}
        professeur={estProfesseur(participant, estHote)}
        verification={estHote ? verifications[participant.identity] : undefined}
      />
    )
  }

  if (!enGrand) {
    return (
      <div className="scene grille" style={{ '--colonnes': colonnes }}>
        {participants.map(tuileCamera)}
      </div>
    )
  }

  const personneEnGrand = ecranActif || participantEpingle
  const tuilesBande = participants
    .filter((participant) => participant.identity !== personneEnGrand.identity)
    .map(tuileCamera)

  return (
    <div className="scene avec-ecran">
      <div className="scene-principale">
        {ecranActif ? (
          <TuileVideo
            participant={ecranActif}
            source={Track.Source.ScreenShare}
            etiquette={'Écran de ' + nomDe(ecranActif)}
          />
        ) : (
          tuileCamera(participantEpingle)
        )}
      </div>
      <div className="scene-bande">{tuilesBande}</div>
    </div>
  )
}
