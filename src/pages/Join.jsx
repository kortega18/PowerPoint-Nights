import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'

export default function Join() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [presentations, setPresentations] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    loadPresentations()
  }, [])

  async function loadPresentations() {
    const { data } = await supabase
      .from('presentations')
      .select('*')
      .eq('is_active', true)

    setPresentations(data)
  }

  async function joinPresentation(id) {
    const { data } = await supabase
      .from('participants')
      .insert([{ name, phone }])
      .select()
      .single()

    localStorage.setItem('participantId', data.id)
    localStorage.setItem('phone', phone)

    if (phone === import.meta.env.VITE_ADMIN_PHONE) {
      navigate('/admin')
    } else {
      navigate(`/vote/${id}`)
    }
  }

  return (
    <div>
      <h1>Enter Your Info</h1>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />

      <h2>Select Presentation</h2>
      {presentations.map(p => (
        <button key={p.id} onClick={() => joinPresentation(p.id)}>
          {p.name}
        </button>
      ))}
    </div>
  )
}