import React from 'react'
import { Link } from 'react-router-dom'

export default function Browse() {
  const categories = ['Focus', 'Chill', 'Workout', 'Party', 'Sleep', 'Jazz']
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Browse</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((c,i)=> (
          <Link key={i} to={`/playlist/${c.toLowerCase()}`} className="card p-4 hover:shadow">
            <img src={`/covers/cover${(i%3)+1}.svg`} alt="cover" className="w-full h-36 object-cover rounded-md" />
            <div className="mt-2 font-medium">{c}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}

