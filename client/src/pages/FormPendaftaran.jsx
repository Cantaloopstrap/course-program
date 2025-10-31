import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function FormPendaftaran() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/register', {
        nama_lengkap: nama,
        email,
        kursus_id: Number(id)
      })
      navigate('/sukses')
    } catch (err) {
      console.error(err)
      alert('Gagal mendaftar')
    }
  }

  return (
    <div>
      <h2>Form Pendaftaran</h2>
      <form onSubmit={submit}>
        <div>
          <label htmlFor="nama-input">Nama Lengkap</label>
          <input id="nama-input" value={nama} onChange={e => setNama(e.target.value)} />
        </div>
        <div>
          <label htmlFor="email-input">Email</label>
          <input id="email-input" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <button type="submit">Daftar</button>
      </form>
    </div>
  )
}
