const baseURL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ||
  (typeof window !== 'undefined' ? `${window.location.origin}` : 'http://localhost:4000');

function getToken() {
  try {
    return localStorage.getItem('token') || '';
  } catch (_) {
    return '';
  }
}

async function request(path, { method = 'GET', body, headers = {} } = {}) {
  const url = path.startsWith('http') ? path : `${baseURL.replace(/\/$/, '')}/api${path.startsWith('/') ? path : `/${path}`}`
  const token = getToken()
  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers
    },
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include'
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `Request failed: ${res.status}`)
  }
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) return res.json()
  return res.text()
}

export const api = {
  get: (path, opts) => request(path, { ...(opts || {}), method: 'GET' }),
  post: (path, body, opts) => request(path, { ...(opts || {}), method: 'POST', body }),
  put: (path, body, opts) => request(path, { ...(opts || {}), method: 'PUT', body }),
  del: (path, opts) => request(path, { ...(opts || {}), method: 'DELETE' })
}

export function setToken(token) {
  try {
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  } catch (_) {}
}

