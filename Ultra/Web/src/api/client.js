const API_URL = '/api'

export async function api(endpoint, options = {}) {
  const token = localStorage.getItem('token')
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers
  }
  const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Erro na requisição')
  return data
}

export const auth = {
  login: (email, password) => api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  signup: (name, email, password) => api('/auth/signup', { method: 'POST', body: JSON.stringify({ name, email, password }) })
}

export const content = {
  list: (params = {}) => api('/content?' + new URLSearchParams(params).toString()),
  get: (id) => api(`/content/${id}`),
  create: (data) => api('/content', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => api(`/content/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => api(`/content/${id}`, { method: 'DELETE' }),
  uploadImage: (id, file) => {
    const formData = new FormData()
    formData.append('image', file)
    return fetch(`/api/content/${id}/upload-image`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      body: formData
    }).then(r => r.json())
  },
  uploadVideo: (id, file) => {
    const formData = new FormData()
    formData.append('video', file)
    return fetch(`/api/content/${id}/upload-video`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      body: formData
    }).then(r => r.json())
  }
}

export const subscriptions = {
  list: () => api('/subscriptions')
}
