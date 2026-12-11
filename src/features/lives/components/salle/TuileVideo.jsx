import { useEffect, useRef } from 'react'
import { ConnectionQuality, Track } from 'livekit-client'
import { Hand, MicOff, Pin, PinOff, WifiOff } from 'lucide-react'
import { TEXTES_VERIFICATION } from '../../roles'
import { nomDe } from '../../utils/format'

export default function TuileVideo({ participant, source, etiquette, epingle, surEpingler, mainLevee, professeur, verification }) {
  const refVideo = useRef(null)
  const publication = participant.getTrackPublication(source)
  const piste = publication?.track
  const imageVisible = Boolean(piste) && !publication.isMuted
  const estEcran = source === Track.Source.ScreenShare
  const reseauFaible =
    participant.connectionQuality === ConnectionQuality.Poor || participant.connectionQuality === ConnectionQuality.Lost

  useEffect(() => {
    const elementVideo = refVideo.current
    if (!piste || !elementVideo) return

    piste.attach(elementVideo)
    return () => {
      piste.detach(elementVideo)
    }
  }, [piste, imageVisible])

  const nom = nomDe(participant)
  const classes = ['tuile']
  if (estEcran) classes.push('ecran')
  if (participant.isSpeaking && !estEcran) classes.push('parle')
  if (mainLevee) classes.push('main-levee')

  return (
    <div className={classes.join(' ')}>
      {imageVisible ? (
        <video ref={refVideo} autoPlay playsInline muted />
      ) : (
        <div className="tuile-centre">
          <span className="tuile-avatar">{nom.charAt(0).toUpperCase()}</span>
        </div>
      )}

      {mainLevee && !estEcran && (
        <span className="tuile-main" title="Main levée">
          <Hand size={16} />
        </span>
      )}

      {verification && !estEcran && (
        <span className={'tuile-verif ' + verification}>{TEXTES_VERIFICATION[verification]}</span>
      )}

      {reseauFaible && !estEcran && (
        <span className="tuile-reseau" title="Connexion faible">
          <WifiOff size={14} />
        </span>
      )}

      {surEpingler && (
        <button
          type="button"
          className="tuile-epingle"
          onClick={surEpingler}
          title={epingle ? 'Désépingler' : 'Épingler en grand'}
          aria-label={epingle ? 'Désépingler ' + nom : 'Épingler ' + nom}
        >
          {epingle ? <PinOff size={15} /> : <Pin size={15} />}
        </button>
      )}

      <span className="tuile-nom">
        {!estEcran && !participant.isMicrophoneEnabled && <MicOff size={14} />}
        {etiquette || nom}
        {participant.isLocal && !etiquette ? ' (vous)' : ''}
        {professeur && !estEcran && <span className="badge-prof">Prof</span>}
      </span>
    </div>
  )
}
