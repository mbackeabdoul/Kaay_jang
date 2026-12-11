import { identifiantUnique } from './format'

export function creerReaction(identity, auteur, emoji) {
  return {
    id: identifiantUnique(),
    identity,
    auteur,
    emoji,
    timestamp: Date.now(),
    positionX: 8 + Math.random() * 84,
    positionY: 4 + Math.random() * 18,
    derive: Math.round(Math.random() * 140 - 70),
    rotation: Math.round(Math.random() * 36 - 18),
    taille: Math.round(30 + Math.random() * 18),
    delai: Math.round(Math.random() * 140),
  }
}
