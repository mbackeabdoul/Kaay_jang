export function validerCours(form) {
  const messages = []

  if (form.title.trim().length < 3) {
    messages.push('Le titre doit contenir au moins 3 caractères.')
  }
  if (form.title.trim().length > 200) {
    messages.push('Le titre ne doit pas dépasser 200 caractères.')
  }
  if (form.description.trim().length > 5000) {
    messages.push('La description ne doit pas dépasser 5000 caractères.')
  }

  return messages
}

export function validerModule(titre) {
  const messages = []

  if (titre.trim().length < 2) {
    messages.push('Le titre du module doit contenir au moins 2 caractères.')
  }

  return messages
}

export function validerLecon(form) {
  const messages = []

  if (form.title.trim().length < 2) {
    messages.push('Le titre de la leçon doit contenir au moins 2 caractères.')
  }
  if (!form.content.trim()) {
    messages.push('Le contenu de la leçon est obligatoire.')
  }

  return messages
}