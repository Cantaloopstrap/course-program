import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('/admin/login', { email, password })
      const token = res.data.token || (res.data && res.data.data && res.data.data.token)
      if (token) {
        localStorage.setItem('admin_token', token)
        navigate('/admin/registrations')
      } else {
        alert('Login failed')
      }
    } catch (err) {
      console.error(err)
      alert('Login error')
    }
  }

  return (
    <div>
      <h2>Admin Login</h2>
      <form onSubmit={submit}>
        <div>
          <label htmlFor="admin-email">Email</label>
          <input id="admin-email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
