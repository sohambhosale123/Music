import React from 'react'
import { useParams } from 'react-router-dom'

export default function PlaylistPage() {
  const { id } = useParams()
  const items = Array.from({ length: 10 }).map((_, i) => ({
    title: `Track ${i+1}`,
    artist: 'Various',
    duration: '3:2' + (i%10)
  }))
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <div className="flex items-center gap-4">
        <img src="/covers/cover2.svg" alt="cover" className="w-28 h-28 rounded object-cover" />
        <div>
          <div className="text-sm text-gray-500">Playlist</div>
          <h2 className="text-2xl font-bold">{id}</h2>
        </div>
      </div>
      <ul className="divide-y">
        {items.map((t,i)=> (
          <li key={i} className="py-2 flex items-center justify-between">
            <div>
              <div className="font-medium">{t.title}</div>
              <div className="text-sm text-gray-500">{t.artist}</div>
            </div>
            <div className="text-sm text-gray-500">{t.duration}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

