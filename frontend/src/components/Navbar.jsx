import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { clearSession, getUser } from '../lib/auth'
import { Button, Badge } from './ui.jsx'
import { Command, LogOut, LayoutDashboard, User, Zap, Globe, Shield } from 'lucide-react'

/**
 * Cyber-Dark Premium Navbar
 */
export default function Navbar() {
  const u = getUser()
  const nav = useNavigate()

  const logout = () => {
    clearSession()
    nav('/login')
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-black/60 backdrop-blur-2xl">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-8">

        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-4 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-indigo-600 shadow-xl shadow-indigo-600/20 group-hover:scale-105 transition-transform duration-500">
            <Command className="text-white" size={22} />
          </div>
          <div>
            <span className="font-outfit text-2xl font-black tracking-tighter text-white uppercase">Studio<span className="text-indigo-500">.</span></span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="h-1 w-1 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[7px] font-black text-zinc-500 uppercase tracking-[0.3em] block leading-none">Neural_Engine_Active</span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          <NavLink to="/#showcase">Showcase</NavLink>
          <NavLink to="/#ecosystem">Ecosystem</NavLink>
          <NavLink to="/#neural-archive">Neural_Archive</NavLink>
          <div className="h-4 w-[1px] bg-white/5" />
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5">
            <Globe size={12} className="text-zinc-500" />
            <span className="text-[9px] font-black text-zinc-400 uppercase tracking-widest leading-none">Node: Cluster_Alpha_01</span>
          </div>
        </div>

        {/* Auth Actions */}
        <div className="flex items-center gap-4">
          {u ? (
            <div className="flex items-center gap-4">
              <div className="hidden md:flex flex-col items-end mr-2">
                <span className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.2em] leading-none mb-1">Status</span>
                <span className="text-[10px] font-bold text-white uppercase tracking-wider">Online</span>
              </div>

              <Link to="/app">
                <Button className="rounded-[14px] h-12 px-8 bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/20 border-none transition-all active:scale-95">
                  <span className="text-[10px] font-black uppercase tracking-widest">Dashboard</span>
                  <Zap size={14} className="ml-2 fill-white text-white" />
                </Button>
              </Link>

              {u.role === 'ADMIN' && (
                <Link to="/admin">
                  <Button variant="ghost" className="rounded-[14px] h-12 px-5 bg-white/5 border-white/5 text-zinc-400 hover:text-white hover:bg-white/10">
                    <Shield size={16} />
                  </Button>
                </Link>
              )}

              <button
                onClick={logout}
                className="group flex h-12 w-12 items-center justify-center rounded-[14px] border border-white/5 bg-white/5 text-zinc-500 hover:text-rose-500 hover:border-rose-500/20 hover:bg-rose-500/5 transition-all active:scale-90"
                title="Disconnect Session"
              >
                <LogOut size={18} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <Link to="/login">
                <Button variant="ghost" className="h-12 px-6 rounded-[14px] font-black text-[10px] uppercase tracking-widest text-zinc-400 hover:text-white">Log In</Button>
              </Link>
              <Link to="/signup">
                <Button className="h-12 px-8 rounded-[14px] bg-white text-black hover:bg-zinc-200 font-black text-[10px] uppercase tracking-widest shadow-xl">Join Studio</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

function NavLink({ to, children }) {
  return (
    <Link
      to={to}
      className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition-all duration-300 relative group"
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-indigo-500 transition-all duration-300 group-hover:w-full" />
    </Link>
  )
}
