import React, { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { Card, Button, Badge } from '../components/ui.jsx'
import { Users, Layout, Zap, Trash2, Shield, Activity, BarChart3, Search, Globe, Server, Lock, Cpu } from 'lucide-react'

export default function AdminDashboard() {
    const [data, setData] = useState(null)
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)

    async function load() {
        try {
            const [analytics, userList] = await Promise.all([
                api.get('/api/admin/analytics'),
                api.get('/api/admin/users')
            ])
            setData(analytics.data)
            setUsers(userList.data)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { load() }, [])

    async function moderateUser(id) {
        if (!confirm('TERMINATE_USER_ACCOUNT? This action will purge all associated data.')) return;
        await api.delete(`/api/admin/users/${id}`)
        setUsers(users.filter(u => u._id !== id))
        load()
    }

    async function moderateDesign(id) {
        if (!confirm('PURGE_ASSET_FROM_CENTRAL_STORAGE?')) return;
        await api.delete(`/api/admin/designs/${id}`)
        load()
    }

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-black">
            <div className="space-y-4 text-center">
                <Cpu className="mx-auto text-indigo-500 animate-spin" size={48} />
                <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-[0.4em]">Decrypting_System_Metrics...</p>
            </div>
        </div>
    )

    return (
        <div className="mx-auto max-w-[1600px] px-8 py-16 space-y-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <Badge variant="purple" className="font-mono tracking-widest text-[9px]">L7_CLEARANCE_REQUIRED</Badge>
                    <h2 className="text-5xl font-outfit font-black tracking-tighter text-white">SYSTEM<span className="text-gradient">_INTELLIGENCE</span></h2>
                    <p className="text-zinc-500 font-medium font-mono text-xs uppercase tracking-widest opacity-60">Real-time Platform Oversite & Moderation Gateway</p>
                </div>
                <div className="flex gap-4">
                    <StatusIndicator label="DB_SYNC" status="ACTIVE" color="emerald" />
                    <StatusIndicator label="API_GW" status="OPTIMAL" color="indigo" />
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <StatCard icon={<Users size={20} />} label="Total_Creators" value={data?.stats?.users} trend={`+${Math.floor(data?.stats?.users * 0.1)}`} suffix="UNITS" />
                <StatCard icon={<Layout size={20} />} label="Asset_Pool" value={data?.stats?.designs} trend={`+${Math.floor(data?.stats?.designs * 0.2)}`} suffix="DESIGNS" />
                <StatCard icon={<Zap size={20} />} label="AI_Compute_Requests" value={data?.stats?.aiRequests} trend="+84" suffix="OPS" />
                <StatCard icon={<Globe size={20} />} label="Network_Nodes" value={String(data?.stats?.activeModels || 1).padStart(3, '0')} trend="STABLE" suffix="CLUSTER" />
            </div>

            <div className="grid xl:grid-cols-[1fr_400px] gap-12">
                {/* Content Streams */}
                <div className="space-y-8">
                    <Card glass className="p-10 space-y-8 border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                            <Activity size={120} />
                        </div>
                        <div className="flex items-center justify-between border-b border-white/5 pb-6 relative z-10">
                            <div className="space-y-1">
                                <h3 className="text-2xl font-outfit font-black flex items-center gap-3"><BarChart3 size={24} className="text-indigo-400" /> ASSET_MODERATION</h3>
                                <p className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase">Live Content Stream</p>
                            </div>
                            <Button variant="ghost" className="text-[10px] font-black h-10 px-6 bg-white/5 uppercase tracking-widest">Global_Purge_Logs</Button>
                        </div>

                        <div className="grid gap-4 max-h-[600px] overflow-y-auto pr-4 custom-scrollbar relative z-10">
                            {data?.recentDesigns?.map(d => (
                                <div key={d._id} className="flex items-center justify-between p-6 rounded-[32px] bg-black/40 border border-white/5 group hover:border-indigo-500/30 transition-all">
                                    <div className="flex items-center gap-6 min-w-0">
                                        <div className="h-16 w-16 rounded-2xl bg-zinc-950 border border-white/10 flex items-center justify-center p-0.5 group-hover:bg-indigo-500/5 transition-colors overflow-hidden">
                                            {d.imageUrl ? <img src={d.imageUrl} className="w-full h-full object-cover" /> : <span className="text-[8px] text-zinc-700 font-mono font-black rotate-90 uppercase">SVG_UNIT</span>}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="font-outfit font-black text-lg tracking-tight truncate group-hover:text-indigo-400 transition-colors uppercase">{d.title}</p>
                                            <p className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase mt-1">Creator: {d.userId?.name || 'UNKNOWN'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="hidden md:block text-right">
                                            <p className="text-[10px] font-mono font-black text-zinc-700 uppercase tracking-widest">Captured_At</p>
                                            <p className="text-xs text-zinc-500 font-mono">{new Date(d.createdAt).toLocaleTimeString()}</p>
                                        </div>
                                        <Button variant="danger" className="h-12 w-12 !p-0 rounded-2xl opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all shadow-lg shadow-red-500/10" onClick={() => moderateDesign(d._id)}>
                                            <Trash2 size={18} />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Access Logs */}
                <div className="space-y-8">
                    <Card glass className="p-10 space-y-8 border-white/5">
                        <h3 className="text-xl font-outfit font-black flex items-center gap-3 border-b border-white/5 pb-6">
                            <Shield size={20} className="text-purple-400" /> USER_GRID
                        </h3>
                        <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
                            {users.map(u => (
                                <div key={u._id} className="group flex items-center justify-between p-5 rounded-2xl border border-white/5 bg-black/40 hover:bg-zinc-900/50 transition-colors">
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div className="h-10 w-10 rounded-xl bg-zinc-950 border border-white/5 flex items-center justify-center">
                                            {u.role === 'ADMIN' ? <Lock size={16} className="text-purple-500" /> : <Globe size={16} className="text-zinc-700" />}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="font-bold text-xs truncate group-hover:text-indigo-400 transition-colors uppercase">{u.name}</p>
                                            <p className="text-[9px] text-zinc-600 font-mono truncate tracking-tight">{u.email}</p>
                                        </div>
                                    </div>
                                    {u.role !== 'ADMIN' && (
                                        <button onClick={() => moderateUser(u._id)} className="p-2 text-zinc-700 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all">
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                    {u.role === 'ADMIN' && <Badge variant="purple" className="text-[8px] h-4">ROOT</Badge>}
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="p-8 bg-indigo-500/5 border-indigo-500/20 space-y-4">
                        <div className="flex items-center gap-3">
                            <Server className="text-indigo-400" size={18} />
                            <h4 className="text-xs font-black uppercase tracking-widest text-indigo-200">System_Snapshot</h4>
                        </div>
                        <div className="space-y-2">
                            <div className="h-1 w-full bg-indigo-950 rounded-full overflow-hidden">
                                <div className="h-full w-[40%] bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.5)]" />
                            </div>
                            <div className="flex justify-between text-[9px] font-mono text-indigo-400/60 font-black">
                                <span>CORE_COMPUTE_IDLE</span>
                                <span>40%_USED</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}

function StatCard({ icon, label, value, trend, suffix }) {
    return (
        <Card className="p-10 overflow-hidden relative group border-white/5 bg-zinc-950/40">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-700">
                {icon}
            </div>
            <div className="relative z-10 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center ring-1 ring-indigo-500/20">
                        {icon}
                    </div>
                    <span className="text-[10px] font-mono font-black uppercase tracking-[0.2em] text-zinc-500">{label}</span>
                </div>
                <div>
                    <div className="flex items-baseline gap-3">
                        <span className="text-5xl font-outfit font-black tracking-tighter text-white">{String(value).padStart(3, '0')}</span>
                        <span className="text-[10px] font-mono font-black text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/10">{trend}</span>
                    </div>
                    <p className="text-[9px] font-mono font-black text-zinc-600 mt-2 tracking-[0.4em] uppercase">{suffix}</p>
                </div>
            </div>
        </Card>
    )
}

function StatusIndicator({ label, status, color }) {
    const colors = {
        emerald: 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]',
        indigo: 'bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.5)]',
    }
    return (
        <div className="flex flex-col items-end gap-1.5 bg-black/40 px-6 py-3 rounded-2xl border border-white/5">
            <span className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest">{label}</span>
            <div className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${colors[color]}`} />
                <span className="text-[10px] font-black font-mono text-zinc-300 tracking-tighter">{status}</span>
            </div>
        </div>
    )
}
