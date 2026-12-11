import { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { couperSignalSonore, jouerSignalSonore } from '../utils/audio'


export function useAlertesSonores() {
  const [alertesActives, setAlertesActives] = useState(false)
  const contexteRef = useRef(null)
  const signalRef = useRef(null)
  const activesRef = useRef(false)

  useEffect(
    () => () => {
      couperSignalSonore(signalRef)
      const contexte = contexteRef.current
      if (contexte && contexte.state !== 'closed') {
        contexte.close().catch((error) => console.warn('Fermeture du son impossible :', error))
      }
    },
    [],
  )

  async function activer() {
    try {
      if (!contexteRef.current) {
        if (!window.AudioContext) throw new Error('Ce navigateur ne prend pas en charge les alertes sonores.')
        contexteRef.current = new window.AudioContext()
      }

      const contexte = contexteRef.current
      if (contexte.state !== 'running') await contexte.resume()
      if (!jouerSignalSonore(contexte, signalRef)) {
        throw new Error('Le navigateur n’a pas autorisé la lecture du son.')
      }

      activesRef.current = true
      setAlertesActives(true)
      return true
    } catch (error) {
      console.error('Activation des alertes sonores impossible :', error)
      toast.error(error.message || 'Impossible d’activer les alertes sonores.')
      return false
    }
  }

  function sonner() {
    return activesRef.current ? jouerSignalSonore(contexteRef.current, signalRef) : false
  }

  function arreter() {
    couperSignalSonore(signalRef)
  }

  return { alertesActives, activer, sonner, arreter }
}
