import React, { useEffect, useMemo, useState } from 'react'
import { api } from '@/services/api.js'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [music, setMusic] = useState([])
  const [feedback, setFeedback] = useState([])
  const [error, setError] = useState('')
  const [form, setForm] = useState({ title: '', artist: '', genre: '', mood_tags: '', activity_tags: '', cover_url: '', audio_url: '' })
  const [editingId, setEditingId] = useState(null)

  const isAuthed = useMemo(()=>true, [])

  async function loadAll() {
    try {
      const [s, m, f] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/music'),
        api.get('/admin/feedback')
      ])
      setStats(s)
      setMusic(m)
      setFeedback(f)
    } catch (e) {
      setError(e.message)
    }
  }

  useEffect(()=>{ loadAll() }, [])

  function onEdit(item) {
    setEditingId(item.id)
    setForm({
      title: item.title || '',
      artist: item.artist || '',
      genre: item.genre || '',
      mood_tags: (item.mood_tags || []).join(','),
      activity_tags: (item.activity_tags || []).join(','),
      cover_url: item.cover_url || '',
      audio_url: item.audio_url || ''
    })
  }

  async function onSave(e) {
    e.preventDefault()
    const payload = {
      ...form,
      mood_tags: form.mood_tags ? form.mood_tags.split(',').map(s=>s.trim()).filter(Boolean) : [],
      activity_tags: form.activity_tags ? form.activity_tags.split(',').map(s=>s.trim()).filter(Boolean) : []
    }
    if (editingId) {
      await api.put(`/admin/music/${editingId}`, payload)
    } else {
      await api.post('/admin/music', payload)
    }
    setForm({ title: '', artist: '', genre: '', mood_tags: '', activity_tags: '', cover_url: '', audio_url: '' })
    setEditingId(null)
    await loadAll()
  }

  async function onDelete(id) {
    if (!confirm('Delete this track?')) return
    await api.del(`/admin/music/${id}`)
    await loadAll()
  }

  function exportCSV() {
    window.open('/api/admin/feedback/export', '_blank')
  }

  if (!isAuthed) return <div className="max-w-4xl mx-auto p-6">Not authorized.</div>

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <h2 className="text-2xl font-bold">Admin Dashboard</h2>
      {error && <div className="text-red-600">{error}</div>}

      <section className="grid md:grid-cols-3 gap-4">
        {stats ? (
          <>
            <div className="card p-4"><div className="text-sm text-gray-500">Users</div><div className="text-2xl font-bold">{stats.users}</div></div>
            <div className="card p-4"><div className="text-sm text-gray-500">Tracks</div><div className="text-2xl font-bold">{stats.tracks}</div></div>
            <div className="card p-4">
              <div className="text-sm text-gray-500">Top Liked</div>
              <div className="text-sm max-h-32 overflow-auto mt-2">
                {stats.topTracks?.map(t=> (
                  <div key={t.id} className="flex justify-between py-1"><span>{t.title}</span><span className="text-gray-500">{t.cnt}</span></div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="text-gray-500">Loading…</div>
        )}
      </section>

      <section className="grid md:grid-cols-2 gap-6 items-start">
        <div className="card p-4">
          <h3 className="font-semibold mb-3">{editingId ? 'Edit Track' : 'Create Track'}</h3>
          <form onSubmit={onSave} className="space-y-2">
            <input className="w-full border rounded px-3 py-2" placeholder="Title" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} required />
            <input className="w-full border rounded px-3 py-2" placeholder="Artist" value={form.artist} onChange={e=>setForm(f=>({...f,artist:e.target.value}))} required />
            <input className="w-full border rounded px-3 py-2" placeholder="Genre" value={form.genre} onChange={e=>setForm(f=>({...f,genre:e.target.value}))} />
            <input className="w-full border rounded px-3 py-2" placeholder="Mood tags (comma)" value={form.mood_tags} onChange={e=>setForm(f=>({...f,mood_tags:e.target.value}))} />
            <input className="w-full border rounded px-3 py-2" placeholder="Activity tags (comma)" value={form.activity_tags} onChange={e=>setForm(f=>({...f,activity_tags:e.target.value}))} />
            <input className="w-full border rounded px-3 py-2" placeholder="Cover URL" value={form.cover_url} onChange={e=>setForm(f=>({...f,cover_url:e.target.value}))} />
            <input className="w-full border rounded px-3 py-2" placeholder="Audio URL" value={form.audio_url} onChange={e=>setForm(f=>({...f,audio_url:e.target.value}))} required />
            <div className="flex gap-2 justify-end pt-2">
              {editingId && <button type="button" className="btn" onClick={()=>{setEditingId(null);setForm({ title:'', artist:'', genre:'', mood_tags:'', activity_tags:'', cover_url:'', audio_url:''})}}>Cancel</button>}
              <button className="btn btn-primary" type="submit">Save</button>
            </div>
          </form>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">Recent Feedback</h3>
            <button className="btn" onClick={exportCSV}>Export CSV</button>
          </div>
          <div className="max-h-64 overflow-auto text-sm divide-y">
            {feedback.map(f => (
              <div key={f.id} className="py-2 flex items-center justify-between">
                <div className="min-w-0">
                  <div className="font-medium truncate">{f.title}</div>
                  <div className="text-gray-500 truncate">{f.comment || '—'}</div>
                </div>
                <div className="text-gray-600">⭐ {f.rating}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold">Tracks</h3>
        </div>
        <div className="max-h-80 overflow-auto text-sm">
          <table className="w-full">
            <thead className="text-left text-gray-500">
              <tr><th className="py-2">Title</th><th>Artist</th><th>Genre</th><th></th></tr>
            </thead>
            <tbody className="divide-y">
              {music.map(item => (
                <tr key={item.id}>
                  <td className="py-2">{item.title}</td>
                  <td>{item.artist}</td>
                  <td>{item.genre || '—'}</td>
                  <td className="text-right">
                    <button className="btn" onClick={()=>onEdit(item)}>Edit</button>
                    <button className="btn" onClick={()=>onDelete(item.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

