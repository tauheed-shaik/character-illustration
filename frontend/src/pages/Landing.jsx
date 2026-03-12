import React, { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Button, Card, Badge } from '../components/ui.jsx'
import { Wand2, Sparkles, Zap, Layers, Share2, MousePointer2, Box, Command } from 'lucide-react'
import { getUser } from '../lib/auth'

export default function Landing() {
  const nav = useNavigate()
  const { hash } = useLocation()
  const u = getUser()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''))
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])

  const handleHeroCTA = () => {
    if (u) {
      if (u.role === 'ADMIN') nav('/admin/dashboard')
      else nav('/app')
    } else {
      nav('/signup')
    }
  }

  const handleSubCTA = () => {
    if (u) nav('/app')
    else nav('/login')
  }

  return (
    <div className="relative min-h-screen bg-slate-50 overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150vw] h-[100vh] bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.08)_0%,transparent_50%)]" />
      <div className="absolute top-[20%] left-[-10%] w-96 h-96 bg-indigo-500/5 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-rose-500/5 blur-[120px] rounded-full animate-pulse delay-1000" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-32 pb-40">
        <header className="text-center space-y-12 mb-32">
          <Badge className="bg-white text-indigo-600 border-none shadow-xl shadow-indigo-500/5 px-8 py-3 rounded-full font-black tracking-widest text-[10px] uppercase">
            Version 3.0 • Neural Engine Enabled
          </Badge>

          <h1 className="font-outfit text-7xl md:text-9xl font-black leading-[0.9] tracking-tighter text-slate-900">
            Create <br /> <span className="text-gradient">Iconic</span> Avatars.
          </h1>

          <p className="mx-auto max-w-2xl text-xl text-slate-500 font-medium leading-relaxed">
            The world's most advanced procedural character studio. <br />
            Design 3D-ready models with AI-powered creative intelligence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <Button size="lg" className="h-20 px-12 rounded-[28px] bg-indigo-600 text-white font-black text-lg shadow-2xl shadow-indigo-500/30 hover:scale-105 transition-transform" onClick={handleHeroCTA}>
              {u ? 'Enter Dashboard' : 'Launch Studio'} <Zap size={20} className="ml-2 fill-white" />
            </Button>
            <Button size="lg" variant="ghost" className="h-20 px-12 rounded-[28px] border border-slate-200 bg-white font-black text-lg text-slate-900" onClick={handleSubCTA}>
              {u ? 'View Gallery' : 'Live Demo Studio'}
            </Button>
          </div>
        </header>

        {/* Hero Interactive Preview */}
        <div id="showcase" className="relative group mx-auto max-w-[1000px] scroll-mt-32">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 rounded-[60px] blur-2xl opacity-10 group-hover:opacity-20 transition duration-1000" />
          <Card className="premium-card p-4 bg-white relative overflow-hidden border-none cursor-crosshair">
            <div className="absolute inset-0 bg-slate-50/50 backdrop-blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop"
              className="w-full h-auto rounded-[40px] shadow-sm relative z-10 grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
              alt="Studio 3D Preview"
            />
            <div className="absolute bottom-12 left-12 z-20 space-y-2">
              <div className="flex gap-2">
                <Badge className="bg-black/80 text-white backdrop-blur-md px-4 py-2 text-[10px] font-black uppercase">Active Rendering</Badge>
                <Badge className="bg-indigo-600 text-white backdrop-blur-md px-4 py-2 text-[10px] font-black uppercase">4K Viewport</Badge>
              </div>
            </div>
          </Card>
        </div>

        {/* Modular Systems Grid */}
        <div id="ecosystem" className="mt-60 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 scroll-mt-32">
          <FeatureCard
            icon={<Box size={32} className="text-indigo-600" />}
            title="3D Modular Engine"
            desc="Swap hairstyles, apparel, and accessories with perfect anatomical fit."
          />
          <FeatureCard
            icon={<Sparkles size={32} className="text-rose-500" />}
            title="Neural Diffusion"
            desc="Generate hyper-stylezed characters instantly from simple text prompts."
          />
          <FeatureCard
            icon={<Command size={32} className="text-purple-600" />}
            title="Pro Export Stack"
            desc="One-click export to 1024px PNG or source SVG for animation workflows."
          />
        </div>
      </div>

      <footer id="neural-archive" className="mt-40 border-t border-slate-100 py-32 bg-white/50 backdrop-blur-sm text-center space-y-8">
        <h2 className="text-4xl font-black font-outfit text-slate-900">Start Designing Today.</h2>
        <p className="text-slate-400 font-medium">Join 50,000+ creators building the future of digital identity.</p>
        <Button className="h-16 px-12 rounded-2xl bg-indigo-600 text-white font-bold" onClick={handleHeroCTA}>
          {u ? 'Return to Studio' : 'Get Started for Free'}
        </Button>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, desc }) {
  return (
    <Card className="premium-card p-12 space-y-6 hover:bg-white transition-all group border-none">
      <div className="h-16 w-16 rounded-[24px] bg-slate-50 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div className="space-y-3">
        <h3 className="text-2xl font-black font-outfit text-slate-900 tracking-tight">{title}</h3>
        <p className="text-slate-500 font-medium leading-relaxed">{desc}</p>
      </div>
    </Card>
  )
}
