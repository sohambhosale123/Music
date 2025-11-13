import React, { useState } from 'react'
import { api, setToken } from '@/services/api.js'

export default function Auth() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function submit(e) {
    e.preventDefault()
    setMessage('')
    try {
      const path = mode === 'login' ? '/auth/login' : '/auth/register'
      const res = await api.post(path, { email, password })
      if (res?.token) setToken(res.token)
      setMessage('Success!')
    } catch (e) {
      setMessage(e.message)
    }
  }
  return (
    <div className="max-w-sm mx-auto p-6 card">
      <div className="flex gap-2 mb-4">
        <button className={`btn ${mode==='login'?'btn-primary':'bg-gray-200'}`} onClick={()=>setMode('login')}>Login</button>
        <button className={`btn ${mode==='register'?'btn-primary':'bg-gray-200'}`} onClick={()=>setMode('register')}>Register</button>
      </div>
      <form onSubmit={submit} className="space-y-3">
        <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full border rounded-md px-3 py-2" required />
        <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full border rounded-md px-3 py-2" required />
        <button className="btn btn-primary w-full" type="submit">{mode==='login'? 'Login' : 'Create Account'}</button>
      </form>
      {message && <div className="mt-3 text-sm">{message}</div>}
    </div>
  )
}

