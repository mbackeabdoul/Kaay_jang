
export function useAppareilsLocaux({ moi, forcerRedessin, signalerErreur }) {
  async function basculer(activer, active) {
    try {
      await activer(!active)
      forcerRedessin()
    } catch {
      signalerErreur("Le navigateur a refusé l'accès. Autorisez le micro ou la caméra puis réessayez.")
    }
  }

  return {
    basculerMicro: () => basculer((valeur) => moi.setMicrophoneEnabled(valeur), moi.isMicrophoneEnabled),
    basculerCamera: () => basculer((valeur) => moi.setCameraEnabled(valeur), moi.isCameraEnabled),
    basculerEcran: () => basculer((valeur) => moi.setScreenShareEnabled(valeur), moi.isScreenShareEnabled),
    arreterPartage: () => basculer((valeur) => moi.setScreenShareEnabled(valeur), true),
  }
}
