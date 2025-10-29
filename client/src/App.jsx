import React from 'react'

export default function App() {
  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="max-w-xl w-full bg-white shadow border rounded-2xl p-6">
        <h1 className="text-2xl font-bold mb-2">Mood Music</h1>
        <p className="text-gray-600 mb-4">
          React + Vite + Tailwind starter. API proxy at <code>/api</code> to server on port 4000.
        </p>
        <div className="flex gap-2">
          <a className="px-4 py-2 rounded bg-black text-white" href="https://vitejs.dev/" target="_blank" rel="noreferrer">Vite</a>
          <a className="px-4 py-2 rounded bg-purple-700 text-white" href="https://tailwindcss.com/" target="_blank" rel="noreferrer">Tailwind</a>
          <a className="px-4 py-2 rounded bg-slate-800 text-white" href="https://react.dev/" target="_blank" rel="noreferrer">React</a>
        </div>
      </div>
    </div>
  )
}
