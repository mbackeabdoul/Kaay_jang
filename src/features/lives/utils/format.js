export function nomDe(participant) {
  return participant.name || participant.identity
}

export function identifiantUnique() {
  return Date.now() + '-' + Math.random()
}

export function formaterDuree(secondes) {
  const heures = Math.floor(secondes / 3600)
  const minutes = String(Math.floor((secondes % 3600) / 60)).padStart(2, '0')
  const reste = String(secondes % 60).padStart(2, '0')
  return heures > 0 ? heures + ':' + minutes + ':' + reste : minutes + ':' + reste
}
