import { client } from '../../shared/api/client'
import { enregistrerTokens, lireRefreshToken, viderSession } from '../../shared/lib/session'
import { refresh } from './api'

let enCours = null


function renouveler() {
  if (!enCours) {
    enCours = refresh(lireRefreshToken())
      .then(enregistrerTokens)
      .finally(() => {
        enCours = null
      })
  }
  return enCours
}

export function activerRenouvellement(surSessionExpiree) {
  const id = client.interceptors.response.use(undefined, async (erreur) => {
    const requete = erreur.requete

    const tokenExpire =
      erreur.status === 401 &&
      erreur.code === 'UNAUTHORIZED' &&
      requete &&
      !requete._dejaRejouee &&
      lireRefreshToken()

    if (!tokenExpire) {
      throw erreur
    }

    requete._dejaRejouee = true

    try {
      await renouveler()
    } catch {
      viderSession()
      surSessionExpiree()
      throw erreur
    }

    return client(requete)
  })

  return () => client.interceptors.response.eject(id)
}