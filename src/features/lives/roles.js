// Le rôle est écrit dans le jeton par le serveur : un apprenant ne peut pas le falsifier.
export function estProfesseur(participant, estHote) {
  if (participant.isLocal && estHote) return true
  if (!participant.metadata) return false

  try {
    return JSON.parse(participant.metadata).role === 'host'
  } catch {
    return false
  }
}

// Temps laissé à un apprenant pour répondre à une vérification d'attention
export const DELAI_REPONSE = 20

export const TEXTES_VERIFICATION = {
  attente: 'Vérification…',
  present: 'Présent',
  silence: 'Ne répond pas',
}
