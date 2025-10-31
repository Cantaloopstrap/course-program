import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Spinner from '../../components/Spinner'

function getAuthHeaders() {
  const token = localStorage.getItem('admin_token')
  return { Authorization: `Bearer ${token}` }
}

export default function DashboardKursus() {
  const [courses, setCourses] = useState([])
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)

  const fetchCourses = () => {
    setLoading(true)
    axios.get('/courses', { headers: getAuthHeaders() })
      .then(res => setCourses(res.data.data || res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchCourses() }, [])

  const remove = async (id) => {
    if (!confirm('Hapus kursus ini?')) return
    try {
      await axios.delete(`/courses/${id}`, { headers: getAuthHeaders() })
      fetchCourses()
    } catch (err) { console.error(err) }
  }

  if (loading) return <div className="spinner-center"><Spinner /></div>

  return (
    <div>
      <h2>Dashboard Kursus</h2>
      <button onClick={() => navigate('/admin/courses/new')}>Tambah Kursus Baru</button>
      <table>
        <thead>
          <tr>
            <th>Nama Kursus</th>
            <th>Durasi</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {(courses || []).map(c => (
            <tr key={c.id}>
              <td>{c.nama_kursus}</td>
              <td>{c.durasi}</td>
              <td>
                <button onClick={() => navigate(`/admin/courses/${c.id}/edit`)}>Edit</button>
                <button onClick={() => remove(c.id)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
