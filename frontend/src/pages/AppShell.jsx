import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { getUser } from '../lib/auth'
import { Button, Card, Input, Label, Badge } from '../components/ui.jsx'
import { buildCharacterSvg, defaultTraits, randomizeTraits } from '../lib/generateSvg'
import {
  Download, Save, Sparkles, Trash2, Wand2, Plus, ArrowRight, History,
  User as UserIcon, Shirt, Eye, Image as ImageIcon, CheckCircle,
  XCircle, Palette, Scissors, Glasses, Briefcase, Footprints, HardHat
} from 'lucide-react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import { Character } from '../components/Character3D'

export default function AppShell() {
  const nav = useNavigate()
  const u = getUser()
  const [traits, setTraits] = useState(defaultTraits())
  const [title, setTitle] = useState('New Concept')
  const [saved, setSaved] = useState([])
  const [aiNotes, setAiNotes] = useState('')
  const [genPrompt, setGenPrompt] = useState('')
  const [genImage, setGenImage] = useState(null)
  const [genPersona, setGenPersona] = useState(null)
  const [busy, setBusy] = useState(false)
  const [activeTab, setActiveTab] = useState('style')

  useEffect(() => {
    if (!u) nav('/login')
    else load()
  }, [u?.id, nav])

  const svg = useMemo(() => buildCharacterSvg(traits), [traits])

  async function load() {
    try {
      const r = await api.get('/api/designs')
      setSaved(r.data)
    } catch { }
  }

  async function save() {
    setBusy(true)
    try {
      const payload = genImage
        ? { title, imageUrl: genImage, tags: ['AI_GENERATED'] }
        : { title, traits, svg, tags: ['3D_PROCEDURAL'] }
      const r = await api.post('/api/designs', payload)
      setSaved([r.data, ...saved])
      // Success feedback could go here
    } finally { setBusy(false) }
  }

  function download() {
    if (genImage) {
      const link = document.createElement('a')
      link.href = genImage
      link.download = `${title.replace(/\s+/g, '_')}_specimen.png`
      link.target = "_blank"
      link.click()
    } else {
      const blob = new Blob([svg], { type: 'image/svg+xml' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${title.replace(/\s+/g, '_')}_design.svg`
      link.click()
      URL.revokeObjectURL(url)
    }
  }

  async function del(id) {
    if (!confirm('Delete this design?')) return;
    setBusy(true)
    try {
      await api.delete(`/api/designs/${id}`)
      setSaved(saved.filter(s => s._id !== id))
    } finally { setBusy(false) }
  }

  const [genStatus, setGenStatus] = useState('')

  async function aiGenerate() {
    if (!genPrompt) return;
    setBusy(true); setGenPersona(null); setGenImage(null); setGenStatus('Initializing Neural Core...');

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:5000'}/api/free/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: genPrompt, model: 'turbo' })
      });

      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const lines = value.split('\n');
        lines.forEach(line => {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.status === 'processing') setGenStatus(data.message);
              if (data.status === 'complete') setGenImage(data.imageUrl);
              if (data.status === 'error') {
                setGenStatus('Synthesis Error: ' + data.message);
                throw new Error(data.message); // This will break the while loop via the outer catch
              }
            } catch (err) {
              if (err.message.includes('JSON')) console.error("Stream Buffer Error:", err);
              else throw err;
            }
          }
        });
      }
    } catch (e) {
      console.error("Neural synthesis failed:", e)
      setGenStatus('Synthesis Error: ' + e.message)
    } finally { setBusy(false) }
  }

  return (
    <div className="mx-auto max-w-[1600px] px-6 py-6 min-h-screen text-slate-200 selection:bg-indigo-500/30">
      <div className="flex flex-col xl:flex-row gap-10 items-start">

        {/* Workspace Sidebar - Cyber Theme */}
        <div className="w-full xl:w-[460px] shrink-0 space-y-6">
          <header className="space-y-1">
            <h1 className="text-6xl font-outfit font-black tracking-tighter text-white">STUDIO<span className="text-indigo-500">.</span></h1>
            <p className="text-zinc-500 font-bold uppercase tracking-[0.2em] text-[10px]">Neural Avatar Interface [v3.1]</p>
          </header>

          <div className="flex gap-1.5 bg-zinc-900/80 p-1.5 rounded-[24px] border border-white/5 backdrop-blur-md">
            <TabB active={activeTab === 'style'} onClick={() => { setActiveTab('style'); setGenImage(null); }} icon={<Scissors size={13} />}>Refinement</TabB>
            <TabB active={activeTab === 'body'} onClick={() => { setActiveTab('body'); setGenImage(null); }} icon={<Shirt size={13} />}>Apparel</TabB>
            <TabB active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} icon={<Sparkles size={13} />}>Neural</TabB>
            <TabB active={activeTab === 'history'} onClick={() => setActiveTab('history')} icon={<History size={13} />}>Archive</TabB>
          </div>

          <Card className="premium-card p-8 space-y-6 overflow-y-auto max-h-[75vh] custom-scrollbar border border-white/5 bg-zinc-900/40">
            {activeTab === 'style' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <section className="space-y-3">
                  <Label className="text-[9px] uppercase tracking-[0.25em] font-black text-zinc-500">Subject Designation</Label>
                  <Input value={title} onChange={e => setTitle(e.target.value)} className="studio-input h-12 bg-black/60" />
                </section>

                <section className="space-y-4">
                  <Label className="text-[9px] uppercase tracking-[0.25em] font-black text-zinc-500">Neural Hair Architecture</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(idx => (
                      <OptionBtn key={idx} active={traits.hairStyle === idx} onClick={() => setTraits({ ...traits, hairStyle: idx })}>
                        Style {idx}
                      </OptionBtn>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <ColorInput label="Pigment: Hair" value={traits.hairColor} onChange={c => setTraits({ ...traits, hairColor: c })} />
                    <ColorInput label="Dermis: Tone" value={traits.skinColor} onChange={c => setTraits({ ...traits, skinColor: c })} />
                  </div>
                </section>

                <section className="space-y-4 pt-4 border-t border-white/5">
                  <Label className="text-[9px] uppercase tracking-[0.25em] font-black text-zinc-500">Ocular & Mood Config</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] text-zinc-400">Iris Pigment</Label>
                      <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-xl border border-white/5">
                        <input type="color" value={traits.eyeColor} onChange={e => setTraits({ ...traits, eyeColor: e.target.value })} className="h-8 w-8 rounded-lg bg-zinc-800 border-none cursor-pointer" />
                        <span className="text-[10px] font-mono text-zinc-500">{traits.eyeColor}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] text-zinc-400">Ocular Shape</Label>
                      <select className="studio-input text-[10px] h-10 py-0" value={traits.eyeStyle} onChange={e => setTraits({ ...traits, eyeStyle: parseInt(e.target.value) })}>
                        <option value="0">STANDARD</option>
                        <option value="1">NARROW</option>
                        <option value="2">CLOSED</option>
                        <option value="3">ROBOTIC</option>
                        <option value="4">TIRED</option>
                        <option value="5">SPARKLE</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] text-zinc-400">Expression</Label>
                      <select className="studio-input text-[10px] h-10 py-0" value={traits.mood} onChange={e => setTraits({ ...traits, mood: e.target.value })}>
                        <option value="neutral">NEUTRAL</option>
                        <option value="happy">JOLLY</option>
                        <option value="sad">GLOOMY</option>
                        <option value="angry">FIERCE</option>
                        <option value="surprised">AMAZED</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] text-zinc-400">Head Gear</Label>
                      <select className="studio-input text-[10px] h-10 py-0" value={traits.headwear} onChange={e => setTraits({ ...traits, headwear: parseInt(e.target.value) })}>
                        <option value="0">NONE</option>
                        <option value="1">TACT_HELMET</option>
                        <option value="2">NEO_BEANIE</option>
                        <option value="3">IMP_CROWN</option>
                      </select>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {activeTab === 'body' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <section className="space-y-4">
                  <Label className="text-[9px] uppercase tracking-[0.25em] font-black text-zinc-500">Torso Core</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {['TEE', 'HOOD', 'EXEC', 'AEGIS', 'COAT', 'VEST'].map((n, i) => (
                      <OptionBtn key={i} active={traits.topType === i} onClick={() => setTraits({ ...traits, topType: i })}>{n}</OptionBtn>
                    ))}
                  </div>
                  <ColorInput label="Primary Hull Color" value={traits.topColor} onChange={c => setTraits({ ...traits, topColor: c })} />
                </section>

                <section className="space-y-4 pt-4 border-t border-white/5">
                  <Label className="text-[9px] uppercase tracking-[0.25em] font-black text-zinc-500">Lower Frame</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {['CARGO', 'SHORTS', 'SKIRT', 'FORMAL'].map((n, i) => (
                      <OptionBtn key={i} active={traits.bottomType === i} onClick={() => setTraits({ ...traits, bottomType: i })}>{n}</OptionBtn>
                    ))}
                  </div>
                  <ColorInput label="Frame Pigment" value={traits.bottomColor} onChange={c => setTraits({ ...traits, bottomColor: c })} />
                </section>

                <section className="space-y-4 pt-4 border-t border-white/5">
                  <Label className="text-[9px] uppercase tracking-[0.25em] font-black text-zinc-500">Footwear Interface</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {['KICKS', 'BOOTS', 'PRADA'].map((n, i) => (
                      <OptionBtn key={i} active={traits.shoeType === i} onClick={() => setTraits({ ...traits, shoeType: i })}>{n}</OptionBtn>
                    ))}
                  </div>
                  <ColorInput label="Traction Color" value={traits.shoeColor} onChange={c => setTraits({ ...traits, shoeColor: c })} />
                </section>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-black font-outfit text-indigo-500">Neural Vision</h3>
                    <Badge className="bg-white/5 text-zinc-500 border-white/10 text-[8px] tracking-widest uppercase">Powered by Groq + Multi-Engine T2I</Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-[9px] uppercase tracking-[0.25em] font-black text-zinc-500">Conceptual Seed</Label>
                  <textarea
                    value={genPrompt}
                    onChange={e => setGenPrompt(e.target.value)}
                    placeholder="E.g. Cyber Samurai, Neon Cityscape, Digital Nomad..."
                    className="w-full min-h-[140px] rounded-[24px] bg-black/60 border border-white/10 p-5 text-sm font-medium text-white focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all resize-none placeholder:text-zinc-700"
                  />
                  <Button onClick={aiGenerate} disabled={busy || !genPrompt} className="w-full h-14 rounded-[18px] bg-indigo-600 text-white font-black tracking-widest text-[11px] uppercase hover:bg-indigo-500 shadow-xl shadow-indigo-600/20 active:scale-95 transition-all">
                    {busy ? 'SYNTHESIZING_VECTORS...' : 'EXECUTE_VISUAL_GEN'}
                  </Button>
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-500">
                {saved.length === 0 && <p className="text-center py-10 text-zinc-600 text-xs font-bold uppercase tracking-widest">Archive Empty</p>}
                {saved.map(d => (
                  <div key={d._id} className="group flex items-center justify-between p-3 rounded-[20px] bg-black/40 border border-white/5 hover:border-indigo-500/30 transition-all hover:bg-zinc-900/60">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-zinc-800 border border-white/10 overflow-hidden flex items-center justify-center shadow-inner">
                        {d.imageUrl ? <img src={d.imageUrl} className="w-full h-full object-cover" /> : <UserIcon className="text-zinc-600" size={14} />}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-[11px] text-zinc-300 truncate">{d.title}</p>
                        <p className="text-[8px] font-black text-zinc-600 tracking-[0.2em] uppercase">ID_{d._id.slice(-6)}</p>
                      </div>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => del(d._id)} className="p-2 text-zinc-600 hover:text-rose-500 transition-colors"><Trash2 size={13} /></button>
                      <button onClick={() => { if (d.imageUrl) window.open(d.imageUrl); else setTraits(d.traits) }} className="p-2 text-zinc-600 hover:text-indigo-400 transition-colors"><ArrowRight size={13} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-6 border-t border-white/5 flex gap-2">
              <Button variant="ghost" className="h-12 w-12 rounded-xl text-zinc-500 hover:text-white hover:bg-zinc-800/50 border border-white/5 p-0" onClick={() => setTraits(randomizeTraits(traits))} title="Randomize">
                <Wand2 size={14} />
              </Button>
              <Button variant="ghost" className="h-12 w-12 rounded-xl text-zinc-500 hover:text-white hover:bg-zinc-800/50 border border-white/5 p-0" onClick={download} title="Download SVG">
                <Download size={14} />
              </Button>
              <Button variant="accent" className="flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-500 border border-indigo-500/50" onClick={save} disabled={busy}>
                <Save size={14} /> <span className="text-[10px] ml-1 uppercase font-black tracking-widest">Commit</span>
              </Button>
            </div>
          </Card>
        </div>

        {/* Viewport Area - Dark & Cinematic */}
        <div className="flex-1 w-full space-y-6">
          <div className="w-full flex justify-between items-center bg-zinc-900/40 p-2 pl-4 rounded-[20px] border border-white/5">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em]">
                Live_{genImage ? 'Neural_Stream' : 'Procedural_Engine'}
              </span>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0 rounded-xl text-zinc-500 hover:text-white" onClick={download} title="Download Current Design"><Download size={14} /></Button>
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0 rounded-xl text-zinc-500 hover:text-white" onClick={() => { setTraits(defaultTraits()); setGenImage(null); }} title="New Design"><Plus size={14} /></Button>
            </div>
          </div>

          <div className="relative aspect-square w-full max-w-[780px] mx-auto rounded-[50px] viewport-glow overflow-hidden border border-white/10 bg-black flex items-center justify-center">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_40%,rgba(99,102,241,0.15)_0%,transparent_70%)]" />

            {busy ? (
              <div className="relative z-20 flex flex-col items-center gap-6">
                <div className="relative">
                  <div className="h-24 w-24 rounded-full border-[1px] border-zinc-900 absolute inset-0" />
                  <div className="h-24 w-24 rounded-full border-t-[3px] border-indigo-500 animate-spin" />
                </div>
                <div className="text-center space-y-1">
                  <p className="font-outfit font-black text-indigo-400 tracking-[0.4em] uppercase text-xs animate-pulse">Neural_Synthesis</p>
                  <p className="text-zinc-600 font-bold text-[8px] uppercase tracking-widest">{genStatus}</p>
                </div>
              </div>
            ) : genImage ? (
              <div className="relative group w-full h-full p-10 overflow-hidden">
                <img src={genImage} className="w-full h-full object-cover rounded-[40px] shadow-2xl transition-all duration-1000 group-hover:scale-[1.03]" />
                <div className="absolute inset-x-0 bottom-14 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 text-center">
                  <Button variant="accent" onClick={save} className="bg-indigo-600 text-white px-8 py-5 rounded-[20px] font-black uppercase text-[10px] shadow-2xl tracking-widest transform transition active:scale-95">Commit Specimen</Button>
                  <Button variant="secondary" onClick={download} className="bg-white text-black px-8 py-5 rounded-[20px] font-black uppercase text-[10px] shadow-2xl tracking-widest transform transition active:scale-95 flex items-center gap-2">
                    <Download size={14} /> Exfiltrate
                  </Button>
                </div>
              </div>
            ) : (
              <div className="w-full h-full cursor-move">
                <Canvas shadows gl={{ antialias: true, alpha: true }} camera={{ position: [0, 1.2, 3.8], fov: 40 }}>
                  <ambientLight intensity={0.5} />
                  <spotLight position={[5, 10, 5]} angle={0.2} penumbra={1} intensity={1.5} castShadow />
                  <Character traits={traits} />
                  <OrbitControls enablePan={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 1.8} minDistance={2} maxDistance={6} />
                  <Environment preset="studio" />
                </Canvas>
              </div>
            )}

            {/* HUD Elements */}
            {!busy && !genImage && (
              <div className="absolute bottom-8 left-8 right-8 flex justify-between pointer-events-none">
                <div className="space-y-1">
                  <p className="text-[8px] font-black text-zinc-700 tracking-[0.4em] uppercase">Aesthetics_Pass</p>
                  <p className="text-[10px] font-bold text-zinc-500">HDR_ENABLED_4K</p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-[8px] font-black text-zinc-700 tracking-[0.4em] uppercase">Interface_Core</p>
                  <p className="text-[10px] font-bold text-zinc-500">REALTIME_SYNC</p>
                </div>
              </div>
            )}
          </div>

          <Card className="max-w-xl mx-auto p-4 bg-zinc-900/30 border border-white/5 shadow-sm rounded-[24px] flex items-center justify-center gap-10 text-[9px] font-black font-jakarta text-zinc-600 tracking-[0.3em] uppercase">
            <span className="flex items-center gap-2"><div className="h-1 w-1 rounded-full bg-indigo-500" /> GPU: ACCELERATED</span>
            <span className="flex items-center gap-2"><div className="h-1 w-1 rounded-full bg-indigo-500" /> VRAM: OPTIMIZED</span>
            <span className="flex items-center gap-2"><div className="h-1 w-1 rounded-full bg-indigo-500" /> ENGINE: UNIFIED</span>
          </Card>
        </div>

      </div>
    </div>
  )
}

function TabB({ children, active, onClick, icon }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 py-3 rounded-2xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-wider transition-all ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-zinc-500 hover:text-zinc-300'
        }`}
    >
      {icon} {children}
    </button>
  )
}

function OptionBtn({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`h-12 rounded-2xl border text-[10px] font-bold uppercase transition-all ${active
        ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20'
        : 'bg-black/40 border-white/5 text-zinc-500 hover:bg-zinc-900/50 hover:text-zinc-300'
        }`}
    >
      {children}
    </button>
  )
}

function ColorInput({ label, value, onChange }) {
  return (
    <div className="space-y-2">
      <Label className="text-[10px] uppercase font-black text-zinc-500">{label}</Label>
      <div className="flex items-center gap-3 bg-black/40 p-2 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
        <input type="color" value={value} onChange={e => onChange(e.target.value)} className="h-10 w-10 p-0.5 rounded-xl bg-transparent border-none appearance-none cursor-pointer" />
        <span className="text-xs font-mono font-bold text-zinc-500 uppercase">{value}</span>
      </div>
    </div>
  )
}
