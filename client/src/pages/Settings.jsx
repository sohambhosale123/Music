import React from 'react'

export default function Settings() {
  const clientId = 'YOUR_SPOTIFY_CLIENT_ID' // replace in deployment
  const redirectUri = window.location.origin + '/spotify/callback' // set this in Spotify Dashboard
  const scopes = ['user-read-email']

  function connectSpotify() {
    const url = new URL('https://accounts.spotify.com/authorize')
    url.searchParams.set('client_id', clientId)
    url.searchParams.set('response_type', 'code')
    url.searchParams.set('redirect_uri', redirectUri)
    url.searchParams.set('scope', scopes.join(' '))
    window.location.href = url.toString()
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <h2 className="text-2xl font-bold">Settings</h2>
      <div className="card p-4">
        <h3 className="font-semibold mb-2">Spotify</h3>
        <p className="text-sm text-gray-600 mb-3">Connect your Spotify account to enhance recommendations. This is optional. Do not paste tokens in the client.</p>
        <button className="btn btn-primary" onClick={connectSpotify}>Connect Spotify</button>
        <p className="text-xs text-gray-500 mt-2">Configure CLIENT_ID and redirect URI in your environment and Spotify Dashboard.</p>
      </div>
    </div>
  )
}




