import { client } from '../../shared/api/client'

export async function getDashboard() {
  const response = await client.get('/dashboard')
  return response.data.data
}
