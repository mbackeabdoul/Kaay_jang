import { useState, useEffect } from 'react'
import { getLivePublic, rejoindreLivePublic, suivreDemandeLive } from '../api'
import { useAppel } from '../../../shared/hooks/useAppel'

const DELAI_VERIFICATION = 3000


export function useEntreeLivePublique(code) {
  const cleDemande = 'live_attente_' + code

  const [infos, setInfos] = useState(null)
  const [nomAffiche, setNomAffiche] = useState('')
  const [idDemande, setIdDemande] = useState(() => sessionStorage.getItem(cleDemande))
  const [etape, setEtape] = useState(() => (sessionStorage.getItem(cleDemande) ? 'attente' : 'accueil'))
  const [acces, setAcces] = useState(null)
  const { erreurs, setErreurs, chargement, appeler } = useAppel(true)

  function chargerInfos() {
    appeler(async () => {
      const reponse = await getLivePublic(code)
      setInfos(reponse?.data || reponse || null)
    })
  }

  useEffect(() => {
    chargerInfos()
  }, [code])

  useEffect(() => {
    if (etape !== 'attente' || !idDemande) return

    let actif = true

    async function verifier() {
      try {
        const reponse = await suivreDemandeLive(code, idDemande)
        if (!actif) return

        if (reponse.status === 'admitted') {
          sessionStorage.removeItem(cleDemande)
          setAcces(reponse)
          setEtape('salle')
        } else if (reponse.status === 'refused') {
          sessionStorage.removeItem(cleDemande)
          setEtape('refuse')
        }
      } catch (error) {
        if (!actif) return
        sessionStorage.removeItem(cleDemande)
        setErreurs(error.messages || ['Une erreur est survenue.'])
        setEtape('accueil')
      }
    }

    verifier()
    const minuteur = setInterval(verifier, DELAI_VERIFICATION)

    return () => {
      actif = false
      clearInterval(minuteur)
    }
  }, [etape, idDemande, code])

  async function entrer(event) {
    event.preventDefault()

    if (nomAffiche.trim().length < 2) {
      setErreurs(['Entrez au moins 2 caractères.'])
      return
    }

    await appeler(async () => {
      const reponse = await rejoindreLivePublic(code, nomAffiche.trim())

      if (reponse.status === 'admitted') {
        setAcces(reponse)
        setEtape('salle')
      } else {
        sessionStorage.setItem(cleDemande, reponse.participant_id)
        setIdDemande(reponse.participant_id)
        setEtape('attente')
      }
    })
  }

  function surSortie(raison, message) {
    setAcces(null)
    setEtape('accueil')
    if (raison === 'coupure') setErreurs([message])
  }

  function annulerDemande() {
    sessionStorage.removeItem(cleDemande)
    setIdDemande(null)
    setEtape('accueil')
  }

  return {
    infos,
    nomAffiche,
    setNomAffiche,
    etape,
    setEtape,
    acces,
    erreurs,
    chargement,
    chargerInfos,
    entrer,
    surSortie,
    annulerDemande,
  }
}
