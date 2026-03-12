import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import AdminLogin from './pages/AdminLogin'
import AppShell from './pages/AppShell'
import AdminDashboard from './pages/AdminDashboard'
import { isAuthed, getUser } from './lib/auth'

export default function App() {
  const u = getUser()
  const isAdmin = u?.role === 'ADMIN'
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/signup" element={<Auth />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={isAdmin ? <AdminDashboard /> : <Navigate to="/admin" replace />} />
        <Route path="/app" element={isAuthed() ? <AppShell /> : <Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
