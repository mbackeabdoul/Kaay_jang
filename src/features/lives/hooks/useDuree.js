import { useEffect, useState } from 'react'

export function useDuree(actif) {
  const [secondes, setSecondes] = useState(0)

  useEffect(() => {
    if (!actif) return
    const minuteur = setInterval(() => setSecondes((valeur) => valeur + 1), 1000)
    return () => clearInterval(minuteur)
  }, [actif])

  return secondes
}
