// Spotify integration stubs: Client Credentials and track metadata fetch
// Ensure env vars: SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET

const TOKEN_URL = 'https://accounts.spotify.com/api/token'
const TRACKS_URL = 'https://api.spotify.com/v1/tracks'

let cachedToken = null
let cachedTokenExp = 0

export async function getClientCredentialsToken() {
  const now = Date.now()
  if (cachedToken && now < cachedTokenExp) return cachedToken
  const clientId = process.env.SPOTIFY_CLIENT_ID || 'YOUR_CLIENT_ID'
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET || 'YOUR_CLIENT_SECRET'
  const creds = Buffer.from(`${clientId}:${clientSecret}`).toString('base64')
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${creds}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({ grant_type: 'client_credentials' })
  })
  if (!res.ok) {
    throw new Error(`Spotify token error: ${res.status}`)
  }
  const data = await res.json()
  cachedToken = data.access_token
  cachedTokenExp = now + (data.expires_in - 30) * 1000
  return cachedToken
}

export async function fetchTrackMetadata(spotifyId) {
  const token = await getClientCredentialsToken()
  const res = await fetch(`${TRACKS_URL}/${spotifyId}`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  if (!res.ok) throw new Error(`Spotify track error: ${res.status}`)
  const t = await res.json()
  return {
    id: t.id,
    title: t.name,
    artist: t.artists?.map(a=>a.name).join(', '),
    duration_ms: t.duration_ms,
    cover_url: t.album?.images?.[0]?.url,
    uri: t.uri
  }
}

// Authorization Code flow (user connect) - stub
// Implement redirect to: https://accounts.spotify.com/authorize?client_id=...&response_type=code&redirect_uri=...&scope=user-read-email
// Then exchange code for tokens on server and store per user. Not implemented here.
export function getAuthorizeUrl({ clientId, redirectUri, scopes = ['user-read-email'] }) {
  const url = new URL('https://accounts.spotify.com/authorize')
  url.searchParams.set('client_id', clientId)
  url.searchParams.set('response_type', 'code')
  url.searchParams.set('redirect_uri', redirectUri)
  url.searchParams.set('scope', scopes.join(' '))
  return url.toString()
}




