import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { setSession, getUser } from '../lib/auth'
import { Button, Card, Input, Label, Badge } from '../components/ui.jsx'
import { Shield, Lock, Mail, ArrowRight } from 'lucide-react'

export default function AdminLogin() {
  const nav = useNavigate()
  const u = getUser()
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    const user = getUser()
    if (user?.role === 'ADMIN') nav('/admin/dashboard')
    else if (user) nav('/app')
  }, [nav])

  async function submit(e) {
    e.preventDefault()
    setLoading(true); setErr('')
    try {
      const r = await api.post('/api/auth/admin/login', { email, password })
      setSession(r.data.token, r.data.user)
      nav('/admin/dashboard')
    } catch {
      setErr('Restricted access. Invalid credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent" />

      <Card glass className="w-full max-w-md p-10 z-10 border-white/10">
        <div className="text-center mb-10">
          <div className="mx-auto h-16 w-16 bg-white/5 rounded-[22px] flex items-center justify-center mb-6 ring-1 ring-white/10 shadow-2xl">
            <Shield className="text-indigo-400" size={32} />
          </div>
          <Badge variant="zinc">Secure Terminal</Badge>
          <h2 className="text-3xl font-outfit font-black mt-4 text-white uppercase tracking-tighter">Admin Portal</h2>
          <p className="text-zinc-500 text-xs mt-2 uppercase tracking-widest font-black">Environment Authenticated</p>
        </div>

        <form onSubmit={submit} className="space-y-6">
          <div className="space-y-2">
            <Label>Systems Email</Label>
            <Input icon={Mail} value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@procedural.com" required />
          </div>
          <div className="space-y-2">
            <Label>Authorization Key</Label>
            <Input icon={Lock} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
          </div>

          {err && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold text-center">
              {err}
            </div>
          )}

          <Button disabled={loading} variant="primary" className="w-full h-14 bg-white text-black hover:bg-zinc-200">
            {loading ? 'Authenticating...' : 'Access Systems'}
            {!loading && <ArrowRight size={18} />}
          </Button>

          <p className="text-center text-[10px] text-zinc-600 uppercase tracking-widest leading-relaxed mt-8">
            This portal is restricted to system administrators. <br /> All login attempts are logged and monitored.
          </p>
        </form>
      </Card>
    </div>
  )
}
