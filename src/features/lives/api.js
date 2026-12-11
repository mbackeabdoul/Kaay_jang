import { client } from '../../shared/api/client'

export async function planifierLive(donnees) {
  const response = await client.post('/lives', donnees)
  return response.data.data
}

export async function getMesLives() {
  const response = await client.get('/lives', { params: { per_page: 100 } })
  return response.data.data
}

export async function demarrerLive(id) {
  const response = await client.post('/lives/' + id + '/start')
  return response.data.data
}

export async function terminerLive(id) {
  const response = await client.post('/lives/' + id + '/end')
  return response.data.data
}

export async function getParticipants(id, statut) {
  const response = await client.get('/lives/' + id + '/participants', {
    params: { status: statut, per_page: 100 },
  })
  return response.data.data
}

export async function admettreParticipant(id, participantId) {
  const response = await client.patch('/lives/' + id + '/participants/' + participantId + '/admit')
  return response.data.data
}

export async function refuserParticipant(id, participantId) {
  const response = await client.patch('/lives/' + id + '/participants/' + participantId + '/refuse')
  return response.data.data
}

export async function retirerParticipant(id, participantId) {
  const response = await client.patch('/lives/' + id + '/participants/' + participantId + '/remove')
  return response.data.data
}

export async function rejoindreLive(id) {
  const response = await client.post('/lives/' + id + '/join')
  return response.data.data
}

export async function getLivesSuivis() {
  const response = await client.get('/lives/following')
  return response.data.data
}

export async function getLivePublic(code) {
  const response = await client.get('/lives/public/' + code)
  return response.data.data
}

export async function rejoindreLivePublic(code, nom) {
  const response = await client.post('/lives/public/' + code + '/join', { display_name: nom })
  return response.data.data
}

export async function suivreDemandeLive(code, participantId) {
  const response = await client.get('/lives/public/' + code + '/participants/' + participantId)
  return response.data.data
}

export async function couperMicroServeur(id, identity) {
  const response = await client.post('/lives/' + id + '/mute', { identity })
  return response.data.data
}

export async function couperTousLesMicros(id) {
  const response = await client.post('/lives/' + id + '/mute-all')
  return response.data.data
}
