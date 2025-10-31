import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

function getAuthHeaders() {
  const token = localStorage.getItem('admin_token')
  return { Authorization: `Bearer ${token}` }
}

function fetchCourse(id) {
  return axios.get(`/courses/${id}`, { headers: getAuthHeaders() })
}

export default function AdminCourseForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const [nama, setNama] = useState('')
  const [durasi, setDurasi] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isEdit) {
      setLoading(true)
      fetchCourse(id)
        .then(res => {
          const course = res.data.data || res.data
          setNama(course.nama_kursus || '')
          setDurasi(course.durasi || '')
        })
        .catch(err => console.error(err))
        .finally(() => setLoading(false))
    }
  }, [id, isEdit])

  const submit = async (e) => {
    e.preventDefault()
    try {
      const payload = { nama_kursus: nama, durasi }
      if (isEdit) {
        await axios.put(`/courses/${id}`, payload, { headers: getAuthHeaders() })
      } else {
        await axios.post('/courses', payload, { headers: getAuthHeaders() })
      }
      navigate('/admin/courses')
    } catch (err) {
      console.error(err)
      alert('Gagal menyimpan kursus')
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <h2>{isEdit ? 'Edit Kursus' : 'Tambah Kursus'}</h2>
      <form onSubmit={submit}>
        <div>
          <label htmlFor="nama_kursus">Nama Kursus</label>
          <input id="nama_kursus" value={nama} onChange={e => setNama(e.target.value)} />
        </div>
        <div>
          <label htmlFor="durasi">Durasi</label>
          <input id="durasi" value={durasi} onChange={e => setDurasi(e.target.value)} />
        </div>
        <button type="submit">Simpan</button>
      </form>
    </div>
  )
}
