import { useEffect, useState } from 'react'

export const MIN_LETTRES = 3
const DELAI = 400

export function useRecherche(valeurDepart = '') {
  const [saisie, setSaisie] = useState(valeurDepart)
  const [recherche, setRecherche] = useState(valeurDepart.trim().length >= MIN_LETTRES ? valeurDepart.trim() : '')

  const terme = saisie.trim()
  const tropCourt = terme.length > 0 && terme.length < MIN_LETTRES

  useEffect(() => {
    const valide = terme.length >= MIN_LETTRES ? terme : ''
    const minuteur = setTimeout(() => setRecherche(valide), valide ? DELAI : 0)
    return () => clearTimeout(minuteur)
  }, [terme])

  return { saisie, setSaisie, recherche, tropCourt }
}


export function usePage(...cles) {
  const [page, setPage] = useState(1)
  const signature = cles.join('|')
  const [signatureVue, setSignatureVue] = useState(signature)

  if (signature !== signatureVue) {
    setSignatureVue(signature)
    setPage(1)
  }

  return [page, setPage]
}