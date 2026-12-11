import axios from 'axios'
import { lireErreur } from './erreursApi'
import { lireAccessToken } from '../lib/session'

export const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

client.interceptors.request.use((config) => {
  const token = lireAccessToken()

  if (token) {
    config.headers.Authorization = 'Bearer ' + token
  }

  return config
})

client.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(lireErreur(error)),
)