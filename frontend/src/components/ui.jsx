import React from 'react'
import clsx from 'clsx'

export function Button({ className, variant = 'primary', size = 'md', ...props }) {
    const base = 'inline-flex items-center justify-center gap-2 rounded-2xl font-bold transition-all duration-300 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100'

    const sizes = {
        sm: 'px-4 py-2 text-xs',
        md: 'px-6 py-3 text-sm',
        lg: 'px-8 py-4 text-base'
    }

    const variants = {
        primary: 'bg-white text-zinc-950 hover:bg-zinc-200 shadow-xl shadow-white/5',
        ghost: 'bg-zinc-900/50 text-zinc-300 hover:bg-zinc-800 hover:text-white border border-white/5 backdrop-blur-sm',
        danger: 'bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20',
        accent: 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30'
    }

    return <button className={clsx(base, sizes[size], variants[variant], className)} {...props} />
}

export function Input({ className, icon: Icon, ...props }) {
    return (
        <div className="relative group w-full">
            {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" size={18} />}
            <input
                className={clsx(
                    'w-full rounded-2xl bg-zinc-950/50 border border-white/5 py-3 text-sm outline-none transition-all focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10',
                    Icon ? 'pl-11 pr-4' : 'px-4',
                    className
                )}
                {...props}
            />
        </div>
    )
}

export function Card({ className, glass = false, ...props }) {
    return (
        <div
            className={clsx(
                'rounded-3xl border border-white/5',
                glass ? 'bg-zinc-900/40 backdrop-blur-xl' : 'bg-zinc-950/40',
                className
            )}
            {...props}
        />
    )
}

export function Label({ className, ...props }) {
    return <label className={clsx('text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-2 block', className)} {...props} />
}

export function Badge({ children, variant = 'indigo' }) {
    const variants = {
        indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
        purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
        zinc: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
        red: 'bg-red-500/10 text-red-400 border-red-500/20',
    }
    return <span className={clsx('px-2 py-0.5 rounded-full text-[10px] font-bold border', variants[variant])}>{children}</span>
}
