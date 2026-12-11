import { useEffect } from 'react'

export function useFermetureAuClic(ouvert, refMenu, fermer) {
  useEffect(() => {
    if (!ouvert) return

    function surClic(evenement) {
      if (refMenu.current && !refMenu.current.contains(evenement.target)) fermer()
    }
    function surTouche(evenement) {
      if (evenement.key === 'Escape') fermer()
    }

    document.addEventListener('mousedown', surClic)
    document.addEventListener('keydown', surTouche)
    return () => {
      document.removeEventListener('mousedown', surClic)
      document.removeEventListener('keydown', surTouche)
    }
  }, [ouvert, refMenu, fermer])
}
