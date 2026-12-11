import { useEffect, useRef } from 'react'


export function useRaccourcis(actions) {
  const actionsRef = useRef({})

  useEffect(() => {
    actionsRef.current = actions
  })

  useEffect(() => {
    function surTouche(evenement) {
      const cible = evenement.target
      const enSaisie =
        cible instanceof HTMLElement && (cible.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(cible.tagName))
      if (enSaisie || evenement.ctrlKey || evenement.metaKey || evenement.altKey) return

      const action = actionsRef.current[evenement.key.toLowerCase()]
      if (action) {
        evenement.preventDefault()
        action()
      }
    }
    window.addEventListener('keydown', surTouche)
    return () => window.removeEventListener('keydown', surTouche)
  }, [])
}
