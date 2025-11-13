import React, { useEffect, useMemo, useState } from 'react'
import { api } from '@/services/api.js'

export default function RecommendResult() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const payload = useMemo(()=>{
    const params = new URLSearchParams(window.location.search)
    const raw = params.get('payload')
    try { return raw ? JSON.parse(raw) : {} } catch { return {} }
  }, [])

  useEffect(()=>{
    api.post('/recommend', payload).then(setData).catch(e=>setError(e.message))
  }, [])

  const items = data?.playlists || Array.from({ length: 6 }).map((_, i) => ({
    id: `rec-${i}`,
    title: `Recommended ${i+1}`,
    cover: `/covers/cover${(i%3)+1}.svg`
  }))

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Your Recommendations</h2>
      {error && <div className="text-red-600 mb-3">{error}</div>}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.map((p)=> (
          <div key={p.id} className="card p-4">
            <img src={p.cover} alt="cover" className="w-full h-40 object-cover rounded-md" />
            <div className="mt-2 font-medium">{p.title}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

