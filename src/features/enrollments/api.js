import { client } from '../../shared/api/client'

export async function getMyEnrollments() {
  const response = await client.get('/enrollments/me')
  return response.data.data
}
export async function demanderInscription(courseId) {
  const response = await client.post('/courses/' + courseId + '/enroll')
  return response.data.data
}

export async function getDemandes(statut) {
  const response = await client.get('/enrollments/requests', {
    params: { status: statut, per_page: 100 },
  })
  return response.data.data
}

export async function getDemandesPage(params = {}) {
  const response = await client.get('/enrollments/requests', { params })
  return response.data
}

export async function approuverInscription(id) {
  const response = await client.patch('/enrollments/' + id + '/approve')
  return response.data.data
}

export async function refuserInscription(id) {
  const response = await client.patch('/enrollments/' + id + '/reject')
  return response.data.data
}