export function lireAccessToken() {
  return localStorage.getItem('access_token')
}

export function lireRefreshToken() {
  return localStorage.getItem('refresh_token')
}

// export function lireUtilisateur() {
//   return JSON.parse(localStorage.getItem('user'))
// }
export function lireUtilisateur() {
  if (!lireAccessToken()) return null

  return JSON.parse(localStorage.getItem('user'))
}

export function enregistrerTokens(data) {
  localStorage.setItem('access_token', data.access_token)
  localStorage.setItem('refresh_token', data.refresh_token)
}

export function enregistrerSession(data) {
  enregistrerTokens(data)
  localStorage.setItem('user', JSON.stringify(data.user))
}

export function viderSession() {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  localStorage.removeItem('user')
  localStorage.removeItem('notifications_lues_le')
}

export function lireDerniereLecture() {
  return localStorage.getItem('notifications_lues_le')
}

export function enregistrerLecture(date) {
  localStorage.setItem('notifications_lues_le', date)
}