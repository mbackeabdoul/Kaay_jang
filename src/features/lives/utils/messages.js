const encodeur = new TextEncoder()
const decodeur = new TextDecoder()

export function encoderMessage(donnees) {
  return encodeur.encode(JSON.stringify(donnees))
}

export function decoderMessage(contenu) {
  try {
    const donnees = JSON.parse(decodeur.decode(contenu))
    return donnees && typeof donnees === 'object' ? donnees : null
  } catch {
    return null
  }
}
