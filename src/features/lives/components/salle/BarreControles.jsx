import { Hand, MessageSquare, Mic, MicOff, MonitorOff, MonitorUp, PhoneOff, Users, Video, VideoOff } from 'lucide-react'
import { formaterDuree } from '../../utils/format'
import MenuPlus from './MenuPlus'
import MenuReactions from './MenuReactions'


export default function BarreControles({
  moi,
  connecte,
  estHote,
  secondes,
  panneau,
  nonLus,
  nombreMains,
  maMainLevee,
  appelPresence,
  nombreConfirmations,
  pleinEcran,
  actions,
}) {
  return (
    <div className="salle-controles">
      <span className="salle-duree" title="Temps passé dans le live">
        {formaterDuree(secondes)}
      </span>

      <button
        type="button"
        className={moi.isMicrophoneEnabled ? 'controle-btn' : 'controle-btn coupe'}
        onClick={actions.basculerMicro}
        disabled={!connecte}
        title={(moi.isMicrophoneEnabled ? 'Couper le micro' : 'Activer le micro') + ' (M)'}
        aria-label={moi.isMicrophoneEnabled ? 'Couper le micro' : 'Activer le micro'}
      >
        {moi.isMicrophoneEnabled ? <Mic size={22} /> : <MicOff size={22} />}
      </button>

      <button
        type="button"
        className={moi.isCameraEnabled ? 'controle-btn' : 'controle-btn coupe'}
        onClick={actions.basculerCamera}
        disabled={!connecte}
        title={(moi.isCameraEnabled ? 'Couper la caméra' : 'Activer la caméra') + ' (V)'}
        aria-label={moi.isCameraEnabled ? 'Couper la caméra' : 'Activer la caméra'}
      >
        {moi.isCameraEnabled ? <Video size={22} /> : <VideoOff size={22} />}
      </button>

      <button
        type="button"
        className={moi.isScreenShareEnabled ? 'controle-btn partage' : 'controle-btn'}
        onClick={actions.basculerEcran}
        disabled={!connecte}
        title={(moi.isScreenShareEnabled ? 'Arrêter le partage' : 'Partager mon écran') + ' (S)'}
        aria-label={moi.isScreenShareEnabled ? 'Arrêter le partage' : 'Partager mon écran'}
      >
        {moi.isScreenShareEnabled ? <MonitorOff size={22} /> : <MonitorUp size={22} />}
      </button>

      <button
        type="button"
        className={maMainLevee ? 'controle-btn main' : 'controle-btn'}
        onClick={actions.basculerMain}
        disabled={!connecte}
        title={(maMainLevee ? 'Baisser la main' : 'Lever la main') + ' (H)'}
        aria-label={maMainLevee ? 'Baisser la main' : 'Lever la main'}
      >
        <Hand size={22} />
      </button>

      <MenuReactions connecte={connecte} surReaction={actions.envoyerReaction} />

      <button
        type="button"
        className={panneau === 'chat' ? 'controle-btn partage' : 'controle-btn'}
        onClick={() => actions.basculerPanneau('chat')}
        title="Discussion (C)"
        aria-label="Discussion"
      >
        <MessageSquare size={22} />
        {nonLus > 0 && <span className="controle-badge">{nonLus > 9 ? '9+' : nonLus}</span>}
      </button>

      <button
        type="button"
        className={panneau === 'participants' ? 'controle-btn partage' : 'controle-btn'}
        onClick={() => actions.basculerPanneau('participants')}
        title="Participants"
        aria-label="Participants"
      >
        <Users size={22} />
        {nombreMains > 0 && <span className="controle-badge main">{nombreMains}</span>}
      </button>

      <MenuPlus
        estHote={estHote}
        connecte={connecte}
        appelPresence={appelPresence}
        nombreConfirmations={nombreConfirmations}
        pleinEcran={pleinEcran}
        surAppelPresence={actions.basculerAppelPresence}
        surQuiz={() => actions.basculerPanneau('quiz')}
        surCouperTous={actions.couperTous}
        surPleinEcran={actions.basculerPleinEcran}
        surDiagnostic={actions.basculerDiagnostic}
      />

      <button
        type="button"
        className="controle-btn quitter"
        onClick={actions.quitter}
        title="Quitter le live"
        aria-label="Quitter le live"
      >
        <PhoneOff size={22} />
      </button>
    </div>
  )
}
