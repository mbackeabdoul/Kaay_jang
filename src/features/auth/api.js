import { client } from '../../shared/api/client'

export async function login(donnees) {
  const response = await client.post('/auth/login', donnees)
  return response.data.data
}

export async function register(donnees) {
  const response = await client.post('/auth/register', donnees)
  return response.data.data
}

export async function logout(refreshToken) {
  await client.post('/auth/logout', { refresh_token: refreshToken })
}
export async function refresh(refreshToken) {
  const response = await client.post('/auth/refresh', { refresh_token: refreshToken })
  return response.data.data
}

export async function forgotPassword(email) {
  const response = await client.post('/auth/forgot-password', { email })
  return response.data.data
}

export async function resetPassword(donnees) {
  const response = await client.post('/auth/reset-password', donnees)
  return response.data.data
}

export async function verifyEmail(token) {
  const response = await client.post('/auth/email/verify', { token })
  return response.data.data
}