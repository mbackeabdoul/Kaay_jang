import { useEffect, useRef, useState } from 'react'
import { Mic, MicOff, Video, VideoOff } from 'lucide-react'

export default function EcranEssai({ estHote, surEntrer }) {
  const [micro, setMicro] = useState(estHote)
  const [camera, setCamera] = useState(estHote)
  const [idMicro, setIdMicro] = useState('')
  const [idCamera, setIdCamera] = useState('')
  const [micros, setMicros] = useState([])
  const [cameras, setCameras] = useState([])
  const [niveau, setNiveau] = useState(0)
  const [erreur, setErreur] = useState('')

  const refVideo = useRef(null)
  const refFlux = useRef(null)

  function arreterFlux() {
    if (refFlux.current) {
      refFlux.current.getTracks().forEach((piste) => piste.stop())
      refFlux.current = null
    }
  }

  useEffect(() => {
    let actif = true
    let contexte = null
    let animation = null

    async function demarrer() {
      arreterFlux()
      setNiveau(0)
      if (!micro && !camera) return

      try {
        const flux = await navigator.mediaDevices.getUserMedia({
          audio: micro ? (idMicro ? { deviceId: { exact: idMicro } } : true) : false,
          video: camera ? (idCamera ? { deviceId: { exact: idCamera } } : true) : false,
        })

        if (!actif) {
          flux.getTracks().forEach((piste) => piste.stop())
          return
        }

        refFlux.current = flux
        setErreur('')
        if (refVideo.current) refVideo.current.srcObject = flux

        const appareils = await navigator.mediaDevices.enumerateDevices()
        if (!actif) return
        setMicros(appareils.filter((appareil) => appareil.kind === 'audioinput'))
        setCameras(appareils.filter((appareil) => appareil.kind === 'videoinput'))

        if (micro && window.AudioContext) {
          contexte = new window.AudioContext()
          const analyseur = contexte.createAnalyser()
          analyseur.fftSize = 256
          contexte.createMediaStreamSource(flux).connect(analyseur)
          const valeurs = new Uint8Array(analyseur.fftSize)

          function mesurer() {
            analyseur.getByteTimeDomainData(valeurs)
            let maximum = 0
            valeurs.forEach((valeur) => {
              maximum = Math.max(maximum, Math.abs(valeur - 128))
            })
            setNiveau(Math.min(100, Math.round((maximum / 128) * 220)))
            animation = requestAnimationFrame(mesurer)
          }
          mesurer()
        }
      } catch {
        if (actif) setErreur("Le navigateur a refusé l'accès, ou l'appareil est introuvable. Vérifiez les permissions.")
      }
    }

    demarrer()

    return () => {
      actif = false
      if (animation) cancelAnimationFrame(animation)
      if (contexte) contexte.close().catch(() => {})
      arreterFlux()
    }
  }, [micro, camera, idMicro, idCamera])

  function entrer() {
    arreterFlux()
    surEntrer({ micro, camera, idMicro, idCamera })
  }

  return (
    <div className="essai">
      <h3 className="essai-titre">Avant d’entrer</h3>
      <p className="essai-texte">Vérifiez votre image et votre micro. Vous pourrez les changer pendant le live.</p>

      <div className="essai-apercu">
        {camera ? <video ref={refVideo} autoPlay playsInline muted /> : <span>Caméra coupée</span>}
      </div>

      {micro && (
        <div className="essai-niveau" title="Niveau du micro">
          <div className="essai-niveau-barre" style={{ width: niveau + '%' }} />
        </div>
      )}

      {erreur && <p className="form-erreurs">{erreur}</p>}

      <div className="essai-boutons">
        <button
          type="button"
          className={micro ? 'controle-btn' : 'controle-btn coupe'}
          onClick={() => setMicro(!micro)}
          title={micro ? 'Couper le micro' : 'Activer le micro'}
          aria-label={micro ? 'Couper le micro' : 'Activer le micro'}
        >
          {micro ? <Mic size={22} /> : <MicOff size={22} />}
        </button>
        <button
          type="button"
          className={camera ? 'controle-btn' : 'controle-btn coupe'}
          onClick={() => setCamera(!camera)}
          title={camera ? 'Couper la caméra' : 'Activer la caméra'}
          aria-label={camera ? 'Couper la caméra' : 'Activer la caméra'}
        >
          {camera ? <Video size={22} /> : <VideoOff size={22} />}
        </button>
      </div>

      {micros.length > 0 && (
        <label className="essai-champ">
          Micro
          <select value={idMicro} onChange={(evenement) => setIdMicro(evenement.target.value)}>
            <option value="">Micro par défaut</option>
            {micros.map((appareil) => (
              <option key={appareil.deviceId} value={appareil.deviceId}>
                {appareil.label || 'Micro'}
              </option>
            ))}
          </select>
        </label>
      )}

      {cameras.length > 0 && (
        <label className="essai-champ">
          Caméra
          <select value={idCamera} onChange={(evenement) => setIdCamera(evenement.target.value)}>
            <option value="">Caméra par défaut</option>
            {cameras.map((appareil) => (
              <option key={appareil.deviceId} value={appareil.deviceId}>
                {appareil.label || 'Caméra'}
              </option>
            ))}
          </select>
        </label>
      )}

      <button type="button" className="btn-royal essai-entrer" onClick={entrer}>
        Rejoindre le live
      </button>
    </div>
  )
}
