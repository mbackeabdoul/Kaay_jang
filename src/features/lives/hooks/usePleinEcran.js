import { useEffect, useState } from 'react'

export function usePleinEcran() {
  const [pleinEcran, setPleinEcran] = useState(false)

  useEffect(() => {
    function surChangement() {
      setPleinEcran(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', surChangement)
    return () => document.removeEventListener('fullscreenchange', surChangement)
  }, [])

  function basculerPleinEcran() {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else {
      document.documentElement.requestFullscreen().catch(() => {})
    }
  }

  return { pleinEcran, basculerPleinEcran }
}
