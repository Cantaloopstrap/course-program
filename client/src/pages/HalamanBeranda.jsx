import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import Spinner from '../components/Spinner'

export default function HalamanBeranda() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    axios
      .get('/courses')
      .then((res) => {
        // Normalize response to an array to avoid runtime errors when server
        // returns { data: [...] } or directly [...]
        const payload = res && res.data;
        let list = [];
        if (Array.isArray(payload)) list = payload;
        else if (payload && Array.isArray(payload.data)) list = payload.data;
        else if (payload && Array.isArray(payload.courses)) list = payload.courses;
        setCourses(list);
        setLoading(false)
      })
      .catch((err) => {
        console.error(err);
        setCourses([]);
        setError(err.message || 'Error loading courses')
        setLoading(false)
      });
  }, []);

  if (loading) return <div className="spinner-center"><Spinner /></div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      <h1>Daftar Kursus</h1>
      {courses.length === 0 ? (
        <p>Tidak ada kursus tersedia.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
          {courses.map(c => (
            <div key={c.id} style={{ border: '1px solid #ddd', padding: 12 }}>
              <h3>{c.nama_kursus}</h3>
              <p>Durasi: {c.durasi}</p>
              <Link to={`/daftar/${c.id}`}>Daftar</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
