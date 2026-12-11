import { useEffect, useRef, useState } from 'react'
import { Room, RoomEvent } from 'livekit-client'
import toast from 'react-hot-toast'
import { EVENEMENTS_QUI_REDESSINENT } from '../constantes'
import { brancherSon, debrancherSon, retirerTousLesSons } from '../utils/audio'
import { messageDeCoupure } from '../utils/coupure'
import { nomDe } from '../utils/format'
import { decoderMessage } from '../utils/messages'


export function useSalleLivekit({ jeton, urlLivekit, reglages, estHote, surSortie, surDonnees, surParticipantParti }) {
  const [salle, setSalle] = useState(null)
  const [etat, setEtat] = useState('connexion')
  const [erreur, setErreur] = useState('')
  const [sonBloque, setSonBloque] = useState(false)
  const [, setVersion] = useState(0)

  const quitteVolontairement = useRef(false)
  const connecteLe = useRef(0)
  const reglagesRef = useRef(reglages)
  const rappelsRef = useRef({})

  useEffect(() => {
    rappelsRef.current = { estHote, surSortie, surDonnees, surParticipantParti }
  })

  useEffect(() => {
    let actif = true
    let aEteConnecte = false
    const nouvelleSalle = new Room({ adaptiveStream: false, dynacast: false })

    function redessiner() {
      if (actif) setVersion((numero) => numero + 1)
    }

    EVENEMENTS_QUI_REDESSINENT.forEach((evenement) => nouvelleSalle.on(evenement, redessiner))
    nouvelleSalle.on(RoomEvent.TrackSubscribed, brancherSon)
    nouvelleSalle.on(RoomEvent.TrackUnsubscribed, debrancherSon)

    nouvelleSalle.on(RoomEvent.ParticipantConnected, (participant) => {
      const entreeTerminee = connecteLe.current && Date.now() - connecteLe.current > 2000
      if (actif && rappelsRef.current.estHote && entreeTerminee) toast(nomDe(participant) + ' a rejoint le live.')
    })

    nouvelleSalle.on(RoomEvent.ParticipantDisconnected, (participant) => {
      if (!actif) return
      rappelsRef.current.surParticipantParti(participant)
      if (rappelsRef.current.estHote && connecteLe.current) toast(nomDe(participant) + ' a quitté le live.')
    })

    nouvelleSalle.on(RoomEvent.DataReceived, (contenu, participant, _mode, sujet) => {
      if (!actif || !participant) return

      const donnees = decoderMessage(contenu)
      if (!donnees) return

      rappelsRef.current.surDonnees(sujet, donnees, participant)
    })

    nouvelleSalle.on(RoomEvent.AudioPlaybackStatusChanged, () => {
      if (actif) setSonBloque(!nouvelleSalle.canPlaybackAudio)
    })

    nouvelleSalle.on(RoomEvent.TrackSubscriptionFailed, (identifiantPiste, participant, raison) => {
      console.warn('Piste non reçue :', identifiantPiste, participant?.identity, raison)
      if (actif) setErreur("Une image ou un son n'a pas pu être reçu : " + (raison || 'raison inconnue'))
    })

    nouvelleSalle.on(RoomEvent.MediaDevicesError, (erreurMicroCamera) => {
      console.warn('Problème micro ou caméra :', erreurMicroCamera)
      if (actif) setErreur('Problème avec le micro ou la caméra : ' + erreurMicroCamera.message)
    })

    nouvelleSalle.on(RoomEvent.Disconnected, (motif) => {
      if (!actif) return
      setEtat('deconnecte')

      if (!aEteConnecte) return

      rappelsRef.current.surSortie?.(
        quitteVolontairement.current ? 'volontaire' : 'coupure',
        messageDeCoupure(motif),
      )
    })

    setSalle(nouvelleSalle)

    const minuteurConnexion = setTimeout(() => {
      nouvelleSalle
        .connect(urlLivekit, jeton)
        .then(() => {
          if (!actif) {
            nouvelleSalle.disconnect()
            return
          }
          aEteConnecte = true
          connecteLe.current = Date.now()
          setEtat('connecte')
          nouvelleSalle.startAudio().catch(() => {})

          const choix = reglagesRef.current
          if (choix && choix.micro) {
            nouvelleSalle.localParticipant
              .setMicrophoneEnabled(true, choix.idMicro ? { deviceId: choix.idMicro } : undefined)
              .catch(() => toast.error("Impossible d'activer le micro."))
          }
          if (choix && choix.camera) {
            nouvelleSalle.localParticipant
              .setCameraEnabled(true, choix.idCamera ? { deviceId: choix.idCamera } : undefined)
              .catch(() => toast.error("Impossible d'activer la caméra."))
          }
          redessiner()
        })
        .catch((error) => {
          console.error('Connexion LiveKit impossible :', error)
          if (actif) {
            setEtat('erreur')
            setErreur('Connexion au live impossible : ' + (error?.message || 'raison inconnue'))
          }
        })
    }, 0)

    return () => {
      actif = false
      clearTimeout(minuteurConnexion)
      nouvelleSalle.disconnect()
      retirerTousLesSons()
    }
  }, [jeton, urlLivekit])

  function activerSon() {
    salle
      .startAudio()
      .then(() => setSonBloque(false))
      .catch(() => {})
  }

  function quitter() {
    quitteVolontairement.current = true
    salle.disconnect()
  }

  function forcerRedessin() {
    setVersion((numero) => numero + 1)
  }

  return {
    salle,
    moi: salle ? salle.localParticipant : undefined,
    etat,
    connecte: etat === 'connecte',
    erreur,
    setErreur,
    sonBloque,
    activerSon,
    quitter,
    forcerRedessin,
  }
}
