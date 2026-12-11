// Des dégradés pour les cartes sans image : le même texte donne toujours la même couleur.
const DEGRADES = [
  ['#1D5BBF', '#12264D'],
  ['#0E9F8E', '#0B4F63'],
  ['#7C3AED', '#3B1D8F'],
  ['#EA7A1A', '#B4361B'],
  ['#D6336C', '#7A1D4C'],
  ['#16A34A', '#0F5C3A'],
]

export function degradeDe(texte) {
  let somme = 0
  for (const lettre of texte || '') somme += lettre.charCodeAt(0)
  const [debut, fin] = DEGRADES[somme % DEGRADES.length]
  return 'linear-gradient(135deg, ' + debut + ', ' + fin + ')'
}

export function initiales(nom) {
  const mots = (nom || '?').trim().split(/\s+/)
  return (mots[0].charAt(0) + (mots.length > 1 ? mots[mots.length - 1].charAt(0) : '')).toUpperCase()
}
