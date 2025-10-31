import React from 'react'
import { Navigate } from 'react-router-dom'

function isTokenValid(token) {
  if (!token) return false
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return false
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')))
    if (!payload.exp) return true // no exp claim -> assume valid
    const now = Math.floor(Date.now() / 1000)
    return payload.exp > now
  } catch {
    return false
  }
}

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem('admin_token')
  if (!isTokenValid(token)) {
    // remove invalid token if any
    localStorage.removeItem('admin_token')
    return <Navigate to="/admin/login" replace />
  }
  return children
}
