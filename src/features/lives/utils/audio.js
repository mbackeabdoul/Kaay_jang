import { Track } from 'livekit-client'

export function brancherSon(piste) {
  if (piste.kind !== Track.Kind.Audio) return

  const elementSon = piste.attach()
  elementSon.dataset.salleLive = 'son'
  document.body.appendChild(elementSon)
}

export function debrancherSon(piste) {
  if (piste.kind !== Track.Kind.Audio) return

  piste.detach().forEach((elementSon) => elementSon.remove())
}

export function retirerTousLesSons() {
  document.querySelectorAll('[data-salle-live="son"]').forEach((elementSon) => elementSon.remove())
}

export function jouerSignalSonore(contexte, refSignal) {
  if (!contexte || contexte.state !== 'running') return false
  try {
    const oscillateur = contexte.createOscillator()
    const volume = contexte.createGain()
    const maintenant = contexte.currentTime
    oscillateur.type = 'sine'
    oscillateur.frequency.setValueAtTime(660, maintenant)
    oscillateur.frequency.setValueAtTime(880, maintenant + 0.16)
    volume.gain.setValueAtTime(0.0001, maintenant)
    volume.gain.linearRampToValueAtTime(0.22, maintenant + 0.02)
    volume.gain.setTargetAtTime(0.0001, maintenant + 0.28, 0.035)
    oscillateur.connect(volume)
    volume.connect(contexte.destination)

    refSignal.current = oscillateur
    oscillateur.onended = () => {
      if (refSignal.current === oscillateur) refSignal.current = null
    }
    oscillateur.start()
    oscillateur.stop(maintenant + 0.42)
    return true
  } catch {
    return false
  }
}

export function couperSignalSonore(refSignal) {
  const oscillateur = refSignal.current
  if (!oscillateur) return

  refSignal.current = null
  oscillateur.stop()
}
