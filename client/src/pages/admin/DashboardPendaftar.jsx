import React, { useEffect, useState } from 'react'
import axios from 'axios'

function getAuthHeaders() {
  const token = localStorage.getItem('admin_token')
  return { Authorization: `Bearer ${token}` }
}

export default function DashboardPendaftar() {
  const [data, setData] = useState([])
  const [page, setPage] = useState(1)
  const [size] = useState(10)

  const fetchData = () => {
    axios.get(`/registrations?page=${page}&size=${size}`, { headers: getAuthHeaders() })
      .then(res => setData(res.data.data || res.data.data))
      .catch(err => console.error(err))
  }

  useEffect(() => { fetchData() }, [page])

  const remove = async (id) => {
    if (!confirm('Hapus pendaftar ini?')) return
    try {
      await axios.delete(`/registrations/${id}`, { headers: getAuthHeaders() })
      fetchData()
    } catch (err) { console.error(err) }
  }

  return (
    <div>
      <h2>Dashboard Pendaftar</h2>
      <table>
        <thead>
          <tr>
            <th>Nama</th>
            <th>Email</th>
            <th>Nama Kursus</th>
            <th>Tanggal Daftar</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {(data || []).map(r => (
            <tr key={r.id}>
              <td>{r.nama_lengkap}</td>
              <td>{r.email}</td>
              <td>{r.kursus?.nama_kursus}</td>
              <td>{new Date(r.tanggal_daftar).toLocaleString()}</td>
              <td><button onClick={() => remove(r.id)}>Hapus</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <button onClick={() => setPage(p => Math.max(1, p-1))}>Prev</button>
        <span> Page {page} </span>
        <button onClick={() => setPage(p => p+1)}>Next</button>
      </div>
    </div>
  )
}
