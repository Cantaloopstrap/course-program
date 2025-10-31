import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'

import HalamanBeranda from './pages/HalamanBeranda'
import FormPendaftaran from './pages/FormPendaftaran'
import HalamanSukses from './pages/HalamanSukses'
import AdminLogin from './pages/admin/AdminLogin'
import DashboardPendaftar from './pages/admin/DashboardPendaftar'
import DashboardKursus from './pages/admin/DashboardKursus'
import ErrorBoundary from './components/ErrorBoundary'
import ProtectedRoute from './components/ProtectedRoute'
import AdminCourseForm from './pages/admin/AdminCourseForm'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<HalamanBeranda />} />
          <Route path="/daftar/:id" element={<FormPendaftaran />} />
          <Route path="/sukses" element={<HalamanSukses />} />

            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/registrations" element={<ProtectedRoute><DashboardPendaftar /></ProtectedRoute>} />
            <Route path="/admin/courses" element={<ProtectedRoute><DashboardKursus /></ProtectedRoute>} />
            <Route path="/admin/courses/new" element={<ProtectedRoute><AdminCourseForm /></ProtectedRoute>} />
            <Route path="/admin/courses/:id/edit" element={<ProtectedRoute><AdminCourseForm /></ProtectedRoute>} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  </React.StrictMode>
)
