export class ErreurApi extends Error {
  constructor(messages, status, code, requete) {
    super(messages[0])
    this.messages = messages
    this.status = status
    this.code = code
    this.requete = requete
  }
}

export function lireErreur(error) {
  if (!error.response) {
    return new ErreurApi(['Impossible de joindre le serveur.'], 0)
  }

  const { status, data } = error.response
  const code = data?.error?.code
  const champs = data?.error?.details?.fieldErrors

  if (champs) {
    return new ErreurApi(Object.values(champs).flat(), status, code, error.config)
  }

  return new ErreurApi(
    [data?.error?.message ?? 'Une erreur est survenue.'],
    status,
    code,
    error.config,
  )
}