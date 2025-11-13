import React from 'react'
import { Link } from 'react-router-dom'
import MoodInput from '@/components/MoodInput.jsx'

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Mood Music</h1>
        <nav className="flex gap-4 text-sm">
          <Link to="/browse">Browse</Link>
          <Link to="/player">Player</Link>
          <Link to="/auth">Login</Link>
        </nav>
      </header>
      <section className="grid md:grid-cols-2 gap-6">
        <MoodInput onSubmit={(payload)=> window.location.assign(`/recommend?payload=${encodeURIComponent(JSON.stringify(payload))}`)} />
        <div className="card p-6">
          <h2 className="font-semibold mb-2">Featured Playlists</h2>
          <div className="grid grid-cols-3 gap-3">
            {[1,2,3,4,5,6].map(i => (
              <Link to="/playlist/featured" key={i} className="block">
                <img src={`/covers/cover${(i%3)+1}.svg`} alt="cover" className="w-full rounded-md object-cover" />
                <div className="mt-1 text-sm">Vibes #{i}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

