import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ActivitySelect() {
  const [activity, setActivity] = useState('workout')
  const navigate = useNavigate()
  function next() {
    navigate(`/recommend?payload=${encodeURIComponent(JSON.stringify({ activity }))}`)
  }
  return (
    <div className="max-w-xl mx-auto p-6 card">
      <h2 className="text-xl font-semibold mb-3">Select Activity</h2>
      <select value={activity} onChange={(e)=>setActivity(e.target.value)} className="border rounded-md px-3 py-2 w-full">
        {['workout','study','relax','commute','party'].map(a=> <option key={a} value={a}>{a}</option>)}
      </select>
      <button className="btn btn-primary mt-3" onClick={next}>Continue</button>
    </div>
  )
}

