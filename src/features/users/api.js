import { client } from '../../shared/api/client'

export async function getMe() {
  const response = await client.get('/auth/me')
  return response.data.data
}

export async function resendVerification() {
  const response = await client.post('/auth/email/verification-notification')
  return response.data.data
}

export async function getUtilisateursPage(params = {}) {
  const response = await client.get('/users', { params })
  return response.data
}

export async function creerUtilisateur(donnees) {
  const response = await client.post('/users', donnees)
  return response.data.data
}

export async function changerRole(id, role) {
  const response = await client.patch('/users/' + id + '/role', { role })
  return response.data.data
}

export async function changerActivation(id, estActif) {
  const response = await client.patch('/users/' + id + '/active', { is_active: estActif })
  return response.data.data
}

export async function revoquerSessions(id) {
  const response = await client.post('/users/' + id + '/revoke-sessions')
  return response.data.data
}

export async function getEvenementsSecurite(id) {
  const response = await client.get('/users/' + id + '/security-events')
  return response.data.data
}
