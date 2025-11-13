import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from '@/pages/Home.jsx'
import Browse from '@/pages/Browse.jsx'
import PlayerPage from '@/pages/PlayerPage.jsx'
import MoodInputPage from '@/pages/MoodInputPage.jsx'
import ActivitySelect from '@/pages/ActivitySelect.jsx'
import Auth from '@/pages/Auth.jsx'
import PlaylistPage from '@/pages/PlaylistPage.jsx'
import AdminDashboard from '@/pages/AdminDashboard.jsx'
import RecommendResult from '@/pages/RecommendResult.jsx'
import Settings from '@/pages/Settings.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-10 bg-white/70 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-bold">Mood Music</Link>
          <nav className="flex gap-4 text-sm">
            <Link to="/browse">Browse</Link>
            <Link to="/mood">Mood</Link>
            <Link to="/player">Player</Link>
            <Link to="/admin">Admin</Link>
            <Link to="/settings">Settings</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/player" element={<PlayerPage />} />
          <Route path="/mood" element={<MoodInputPage />} />
          <Route path="/activity" element={<ActivitySelect />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/playlist/:id" element={<PlaylistPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/recommend" element={<RecommendResult />} />
        </Routes>
      </main>
      <footer className="border-t py-6 text-center text-sm text-gray-500">© 2025 Mood Music</footer>
    </div>
  )
}
