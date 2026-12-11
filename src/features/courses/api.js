import { client } from '../../shared/api/client'

// export async function getCourses() {
//   const response = await client.get('/courses/public')
//   return response.data
// }

// params : { page, per_page, search, category }. Renvoie { data: [cours], meta: { page, total_pages, ... } }
export async function getCourses(params = {}) {
  const response = await client.get('/courses/public', { params })
  return response.data
}

export async function getCourse(id) {
  const response = await client.get('/courses/public/' + id)
  return response.data.data
}

export async function getContenuPublic(id) {
  const response = await client.get('/courses/public/' + id + '/content')
  return response.data.data
}

export async function getContenu(id) {
  const response = await client.get('/courses/' + id + '/content')
  return response.data.data
}

export async function getMesCours() {
  const response = await client.get('/courses', { params: { per_page: 100 } })
  return response.data.data
}

export async function getMesCoursPage(params = {}) {
  const response = await client.get('/courses', { params })
  return response.data
}
export async function createCourse(data) {
  const response = await client.post('/courses', data)
  return response.data.data
}

export async function updateCourse(id, data) {
  const response = await client.patch('/courses/' + id, data)
  return response.data.data
}

export async function publishCourse(id) {
  const response = await client.post('/courses/' + id + '/publish')
  return response.data.data
}

export async function archiveCourse(id) {
  const response = await client.post('/courses/' + id + '/archive')
  return response.data.data
}

export async function deleteCourse(id) {
  const response = await client.delete('/courses/' + id)
  return response.data.data
}

export async function createModule(courseId, data) {
  const response = await client.post('/courses/' + courseId + '/modules', data)
  return response.data.data
}

export async function createLesson(courseId, moduleId, data) {
  const response = await client.post(
    '/courses/' + courseId + '/modules/' + moduleId + '/lessons',
    data,
  )
  return response.data.data
}

export async function uploadImage(id, fichier) {
  const donnees = new FormData()
  donnees.append('image', fichier)

  const response = await client.post('/courses/' + id + '/image', donnees)
  return response.data.data
}

export async function deleteImage(id) {
  const response = await client.delete('/courses/' + id + '/image')
  return response.data.data
}

export async function getCategories() {
  const response = await client.get('/categories')
  return response.data.data
}
