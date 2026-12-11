import { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { DELAI_REPONSE } from '../roles'
import { identifiantUnique, nomDe } from '../utils/format'

const DELAI_ENTRE_DEUX_SIGNAUX = 15000
const INTERVALLE_SON = 2000
const REPETITIONS_MAX = 14


export function useVerificationAttention({ moi, estHote, envoyer, alertes }) {
  const [verifications, setVerifications] = useState({})
  const [sollicitation, setSollicitation] = useState(null)
  const [secondes, setSecondes] = useState(DELAI_REPONSE)
  const [sonBloque, setSonBloque] = useState(false)

  const idsRef = useRef({})
  const minuteursRef = useRef({})
  const dernierSignalRef = useRef({})
  const repetitionRef = useRef(null)

  function changerEtat(identity, etat) {
    setVerifications((actuelles) => ({ ...actuelles, [identity]: etat }))
  }


  async function solliciterParticipant(participant) {
    if (!estHote || !moi || participant.isLocal) return

    if (verifications[participant.identity] === 'attente') {
      toast.error('Une vérification est déjà en cours pour cette personne.')
      return
    }

    const maintenant = Date.now()
    const dernierSignal = dernierSignalRef.current[participant.identity] || 0
    if (maintenant - dernierSignal < DELAI_ENTRE_DEUX_SIGNAUX) {
      toast.error('Attendez quelques secondes avant de renvoyer un signal à cette personne.')
      return
    }

    const id = identifiantUnique()
    if (!(await envoyer('attention', { type: 'ping', id }, [participant.identity]))) return

    dernierSignalRef.current[participant.identity] = maintenant
    idsRef.current[participant.identity] = id
    changerEtat(participant.identity, 'attente')
    toast.success('Vérification envoyée à ' + nomDe(participant) + '.')

    clearTimeout(minuteursRef.current[participant.identity])
    minuteursRef.current[participant.identity] = setTimeout(() => {
      if (idsRef.current[participant.identity] !== id) return
      changerEtat(participant.identity, 'silence')
      toast.error(nomDe(participant) + ' ne répond pas.')
    }, (DELAI_REPONSE + 2) * 1000)
  }

  function retirer(identity) {
    clearTimeout(minuteursRef.current[identity])
    delete idsRef.current[identity]
    setVerifications((actuelles) => {
      if (!actuelles[identity]) return actuelles
      const copie = { ...actuelles }
      delete copie[identity]
      return copie
    })
  }


  function demarrerSon() {
    setSonBloque(!alertes.sonner())

    clearInterval(repetitionRef.current)
    let repetitions = 0
    repetitionRef.current = setInterval(() => {
      repetitions += 1
      if (repetitions > REPETITIONS_MAX) clearInterval(repetitionRef.current)
      else alertes.sonner()
    }, INTERVALLE_SON)
  }

  async function accuserReception() {
    clearInterval(repetitionRef.current)
    alertes.arreter()
    if (sollicitation) {
      await envoyer('attention', { type: 'ok', id: sollicitation.id }, [sollicitation.professeurIdentity])
    }
    setSollicitation(null)
    setSonBloque(false)
  }

  async function activerAlertes() {
    if (await alertes.activer()) setSonBloque(false)
  }


  function recevoir({ sujet, donnees, participant, emetteurEstProf }) {
    if (sujet !== 'attention' || typeof donnees.id !== 'string') return

    if (donnees.type === 'ping' && emetteurEstProf && !estHote) {
      setSollicitation({ id: donnees.id, professeur: nomDe(participant), professeurIdentity: participant.identity })
      setSecondes(DELAI_REPONSE)
      demarrerSon()
    }

    if (donnees.type === 'ok' && estHote && idsRef.current[participant.identity] === donnees.id) {
      clearTimeout(minuteursRef.current[participant.identity])
      changerEtat(participant.identity, 'present')
      toast.success(nomDe(participant) + ' est bien là.')
    }
  }

  const idSollicitation = sollicitation ? sollicitation.id : null
  useEffect(() => {
    if (!idSollicitation) return
    const minuteur = setInterval(() => setSecondes((valeur) => (valeur > 0 ? valeur - 1 : 0)), 1000)
    return () => clearInterval(minuteur)
  }, [idSollicitation])

  useEffect(
    () => () => {
      clearInterval(repetitionRef.current)
      Object.values(minuteursRef.current).forEach((minuteur) => clearTimeout(minuteur))
    },
    [],
  )

  return {
    verifications,
    sollicitation,
    secondes,
    sonBloque,
    solliciterParticipant,
    accuserReception,
    activerAlertes,
    recevoir,
    retirer,
  }
}
