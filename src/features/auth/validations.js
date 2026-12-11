export function validerConnexion(form) {
  const messages = []

  if (!form.email.trim()) messages.push('L’adresse e-mail est obligatoire.')
  if (!form.password) messages.push('Le mot de passe est obligatoire.')

  return messages
}

function validerMotDePasse(motDePasse) {
  const messages = []

  if (motDePasse.length < 8) messages.push('Le mot de passe doit contenir au moins 8 caractères.')
  if (!/[A-Z]/.test(motDePasse)) messages.push('Le mot de passe doit contenir une majuscule.')
  if (!/[a-z]/.test(motDePasse)) messages.push('Le mot de passe doit contenir une minuscule.')
  if (!/[0-9]/.test(motDePasse)) messages.push('Le mot de passe doit contenir un chiffre.')

  return messages
}

export function validerInscription(form) {
  const messages = []

  if (form.name.trim().length < 2) messages.push('Le nom doit contenir au moins 2 caractères.')
  if (!form.email.trim()) messages.push('L’adresse e-mail est obligatoire.')
  messages.push(...validerMotDePasse(form.password))
  if (form.password !== form.password_confirmation) messages.push('Les deux mots de passe ne correspondent pas.')

  return messages
}

export function validerMotDePasseOublie(email) {
  const messages = []

  if (!email.trim()) messages.push('L’adresse e-mail est obligatoire.')

  return messages
}

export function validerReinitialisation(form) {
  const messages = []

  messages.push(...validerMotDePasse(form.password))
  if (form.password !== form.password_confirmation) messages.push('Les deux mots de passe ne correspondent pas.')

  return messages
}