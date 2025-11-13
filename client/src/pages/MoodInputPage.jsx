import React from 'react'
import MoodInput from '@/components/MoodInput.jsx'

export default function MoodInputPage() {
  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Describe Your Mood</h2>
      <MoodInput onSubmit={(payload)=> window.location.assign(`/recommend?payload=${encodeURIComponent(JSON.stringify(payload))}`)} />
    </div>
  )
}

