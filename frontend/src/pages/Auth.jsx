import React, { useState, useEffect } from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { api } from '../lib/api'
import { setSession, getUser } from '../lib/auth'
import { Button, Card, Input, Label, Badge } from '../components/ui.jsx'
import { Mail, Lock, User, ArrowRight } from 'lucide-react'

export default function Auth() {
  const nav = useNavigate()
  const loc = useLocation()
  const mode = loc.pathname.includes('signup') ? 'signup' : 'login'
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  useEffect(() => {
    if (getUser()) nav('/app')
  }, [nav])

  async function submit(e) {
    e.preventDefault()
    setLoading(true); setErr('')
    try {
      const url = mode === 'signup' ? '/api/auth/register' : '/api/auth/login'
      const payload = mode === 'signup' ? form : { email: form.email, password: form.password }
      const r = await api.post(url, payload)
      setSession(r.data.token, r.data.user)
      nav('/app')
    } catch {
      setErr('Invalid credentials or session expired')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center p-6 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full animate-pulse delay-700" />

      <Card glass className="w-full max-w-md p-10 z-10 border-white/10">
        <div className="text-center mb-10">
          <Badge variant={mode === 'signup' ? 'indigo' : 'purple'}>
            {mode === 'signup' ? 'New Creator' : 'Welcome Back'}
          </Badge>
          <h2 className="text-3xl font-outfit font-black mt-4 text-white">
            {mode === 'signup' ? 'Create Space' : 'Sign In'}
          </h2>
          <p className="text-zinc-500 text-sm mt-2">Access your procedural character studio.</p>
        </div>

        <form onSubmit={submit} className="space-y-6">
          {mode === 'signup' && (
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input
                icon={User}
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                required
              />
            </div>
          )}
          <div className="space-y-2">
            <Label>Email Address</Label>
            <Input
              icon={Mail}
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Password</Label>
            <Input
              icon={Lock}
              type="password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              required
            />
          </div>

          {err && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold text-center">
              {err}
            </div>
          )}

          <Button disabled={loading} variant="accent" className="w-full h-14">
            {loading ? 'Processing...' : (mode === 'signup' ? 'Create Account' : 'Enter Studio')}
            {!loading && <ArrowRight size={18} />}
          </Button>

          <div className="flex flex-col gap-4 text-center mt-8">
            <span className="text-sm text-zinc-500">
              {mode === 'signup' ? 'Already a member?' : 'New to the studio?'}
              <Link className="text-white font-bold ml-1 hover:underline" to={mode === 'signup' ? '/login' : '/signup'}>
                {mode === 'signup' ? 'Sign In' : 'Create One'}
              </Link>
            </span>
            <Link className="text-[10px] uppercase tracking-widest text-zinc-600 font-black hover:text-indigo-400 transition-colors" to="/admin">
              Admin Access
            </Link>
          </div>
        </form>
      </Card>
    </div>
  )
}
