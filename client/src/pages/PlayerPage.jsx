import React from 'react'
import Player from '@/components/Player.jsx'

export default function PlayerPage() {
  const queue = [
    { title: 'Sunrise Drive', artist: 'A. Nova', src: 'https://samplelib.com/lib/preview/mp3/sample-3s.mp3', cover: '/covers/cover1.svg' },
    { title: 'Moonlight Chill', artist: 'L. Shade', src: 'https://samplelib.com/lib/preview/mp3/sample-6s.mp3', cover: '/covers/cover2.svg' },
    { title: 'Focus Flow', artist: 'K. Beam', src: 'https://samplelib.com/lib/preview/mp3/sample-9s.mp3', cover: '/covers/cover3.svg' }
  ]
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Player</h2>
      <Player queue={queue} />
    </div>
  )
}

