import { useEffect, useRef, useState } from 'react'
import { Volume2 } from 'lucide-react'
import { useAlertesSonores } from '../hooks/useAlertesSonores'
import { useAppareilsLocaux } from '../hooks/useAppareilsLocaux'
import { useAppelPresence } from '../hooks/useAppelPresence'
import { useChat } from '../hooks/useChat'
import { useControleMicros } from '../hooks/useControleMicros'
import { useDuree } from '../hooks/useDuree'
import { useEnvoiDonnees } from '../hooks/useEnvoiDonnees'
import { useMainsLevees } from '../hooks/useMainsLevees'
import { usePleinEcran } from '../hooks/usePleinEcran'
import { useQuizLive } from '../hooks/useQuizLive'
import { useRaccourcis } from '../hooks/useRaccourcis'
import { useReactions } from '../hooks/useReactions'
import { useSalleLivekit } from '../hooks/useSalleLivekit'
import { useVerificationAttention } from '../hooks/useVerificationAttention'
import { estProfesseur } from '../roles'
import { decrireSalle } from '../utils/diagnostic'
import { ordonnerParticipants } from '../utils/participants'
import PanneauSalle from './PanneauSalle'
import BandeauAppelPresence from './salle/BandeauAppelPresence'
import BandeauSollicitation from './salle/BandeauSollicitation'
import BarreControles from './salle/BarreControles'
import CalqueReactions from './salle/CalqueReactions'
import QuizApprenant from './salle/QuizApprenant'
import SceneVideo from './salle/SceneVideo'
import '../../../styles/lives-controle.css'

export default function SalleLive({ reglages, liveId, jeton, urlLivekit, estHote, surSortie }) {
  const [panneau, setPanneau] = useState(null) 
  const [diagnosticOuvert, setDiagnosticOuvert] = useState(false)


  const traitementRef = useRef({ donnees() {}, participantParti() {} })

  const livekit = useSalleLivekit({
    jeton,
    urlLivekit,
    reglages,
    estHote,
    surSortie,
    surDonnees: (sujet, donnees, participant) => traitementRef.current.donnees(sujet, donnees, participant),
    surParticipantParti: (participant) => traitementRef.current.participantParti(participant),
  })
  const { salle, moi, etat, connecte, erreur, setErreur, sonBloque } = livekit

  const envoyer = useEnvoiDonnees(moi)
  const alertes = useAlertesSonores()
  const chat = useChat({ moi, envoyer, chatOuvert: panneau === 'chat' })
  const mains = useMainsLevees({ moi, envoyer })
  const reactions = useReactions({ moi, envoyer })
  const presence = useAppelPresence({ moi, estHote, envoyer })
  const attention = useVerificationAttention({ moi, estHote, envoyer, alertes })
  const quiz = useQuizLive({ estHote, envoyer })
  const micros = useControleMicros({ salle, moi, estHote, liveId, envoyer })
  const appareils = useAppareilsLocaux({ moi, forcerRedessin: livekit.forcerRedessin, signalerErreur: setErreur })
  const secondes = useDuree(connecte)
  const { pleinEcran, basculerPleinEcran } = usePleinEcran()

  const gestionnaires = [chat.recevoir, mains.recevoir, reactions.recevoir, presence.recevoir, attention.recevoir, quiz.recevoir, micros.recevoir]

  useEffect(() => {
    traitementRef.current = {
      donnees(sujet, donnees, participant) {
        const message = { sujet, donnees, participant, emetteurEstProf: estProfesseur(participant, false) }
        gestionnaires.forEach((gerer) => gerer(message))
      },
      participantParti(participant) {
        mains.retirer(participant.identity)
        presence.retirer(participant.identity)
        attention.retirer(participant.identity)
      },
    }
  })

  function choisirOnglet(nom) {
    setPanneau(nom)
    if (nom === 'chat') chat.marquerCommeLus()
  }

  function basculerPanneau(nom) {
    if (panneau === nom) setPanneau(null)
    else choisirOnglet(nom)
  }

  useRaccourcis(
    connecte
      ? {
          m: appareils.basculerMicro,
          v: appareils.basculerCamera,
          s: appareils.basculerEcran,
          h: mains.basculerMain,
          c: () => basculerPanneau('chat'),
        }
      : {},
  )

  if (!salle) return <p>Préparation de la salle...</p>

  const participants = ordonnerParticipants(salle, estHote)

  const actions = {
    basculerMicro: appareils.basculerMicro,
    basculerCamera: appareils.basculerCamera,
    basculerEcran: appareils.basculerEcran,
    basculerMain: mains.basculerMain,
    envoyerReaction: reactions.envoyerReaction,
    basculerPanneau,
    basculerAppelPresence: presence.basculerAppelPresence,
    couperTous: micros.couperTousLesMicrosApprenants,
    basculerPleinEcran,
    basculerDiagnostic: () => setDiagnosticOuvert(!diagnosticOuvert),
    quitter: livekit.quitter,
  }

  return (
    <div className="salle">
      <div className="salle-principal">
        <CalqueReactions reactions={reactions.reactions} />

        {etat === 'connexion' && <p className="salle-message">Connexion au live...</p>}
        {erreur && <p className="salle-message erreur">{erreur}</p>}

        {presence.appelPresence && (
          <BandeauAppelPresence
            appelPresence={presence.appelPresence}
            estHote={estHote}
            moi={moi}
            nombreConfirmations={presence.nombreConfirmations}
            nombreApprenants={salle.remoteParticipants.size}
            surTerminer={presence.basculerAppelPresence}
            surConfirmer={presence.confirmerPresence}
          />
        )}

        {sonBloque && (
          <button type="button" className="salle-banniere salle-son" onClick={livekit.activerSon}>
            <Volume2 size={16} />
            Cliquez ici pour activer le son
          </button>
        )}

        {!estHote && !alertes.alertesActives && (
          <button type="button" className="salle-banniere salle-son" onClick={attention.activerAlertes}>
            <Volume2 size={16} />
            Activer les alertes sonores
          </button>
        )}

        {attention.sollicitation && (
          <BandeauSollicitation
            sollicitation={attention.sollicitation}
            secondes={attention.secondes}
            sonBloque={attention.sonBloque}
            surActiverSon={attention.activerAlertes}
            surRepondre={attention.accuserReception}
          />
        )}

        {!estHote && quiz.quiz && (
          <QuizApprenant
            quiz={quiz.quiz}
            envoiEnCours={quiz.envoiReponse}
            surReponse={quiz.repondreAuQuiz}
            surFermer={quiz.fermerQuiz}
          />
        )}

        {moi.isScreenShareEnabled && (
          <div className="salle-banniere">
            <span>Vous partagez votre écran.</span>
            <button type="button" className="btn-outline btn-sm" onClick={appareils.arreterPartage}>
              Arrêter le partage
            </button>
          </div>
        )}

        <SceneVideo participants={participants} estHote={estHote} mains={mains.mains} verifications={attention.verifications} />

        <BarreControles
          moi={moi}
          connecte={connecte}
          estHote={estHote}
          secondes={secondes}
          panneau={panneau}
          nonLus={chat.nonLus}
          nombreMains={mains.nombreMains}
          maMainLevee={mains.maMainLevee}
          appelPresence={presence.appelPresence}
          nombreConfirmations={presence.nombreConfirmations}
          pleinEcran={pleinEcran}
          actions={actions}
        />

        {diagnosticOuvert && <pre className="salle-diagnostic">{decrireSalle(salle)}</pre>}
      </div>

      {panneau && (
        <PanneauSalle
          onglet={panneau}
          surOnglet={choisirOnglet}
          fermer={() => setPanneau(null)}
          messages={chat.messages}
          surEnvoi={chat.envoyerMessage}
          participants={participants}
          mains={mains.mains}
          nonLus={chat.nonLus}
          estHote={estHote}
          surSolliciter={attention.solliciterParticipant}
          surCouperMicro={micros.couperMicroParticipant}
          surCouperTous={micros.couperTousLesMicrosApprenants}
          verifications={attention.verifications}
          quiz={quiz.quiz}
          surLancerQuiz={quiz.lancerQuiz}
          surCloreQuiz={quiz.cloreQuiz}
          surNouveauQuiz={quiz.fermerQuiz}
        />
      )}
    </div>
  )
}
