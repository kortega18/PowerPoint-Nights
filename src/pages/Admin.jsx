import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

export default function Admin() {
  const [title, setTitle] = useState('')
  const [presentations, setPresentations] = useState([])

  useEffect(() => {
    loadPresentations()
  }, [])

  async function loadPresentations() {
    const { data } = await supabase.from('presentations').select('*')
    setPresentations(data)
  }

  async function addPresentation() {
    await supabase.from('presentations').insert([
      {
        name: title,
        is_active: true,
        is_finished: false
      }
    ])
    setTitle('')
    loadPresentations()
  }

  async function finishAll() {
    await supabase
      .from('settings')
      .update({ event_finished: true })
      .eq('id', 1)

    alert('All presentations complete!')
  }

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <input
        placeholder="Presentation Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={addPresentation}>Add Presentation</button>

      <h2>Current Presentations</h2>
      <ul>
        {presentations.map(p => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>

      <button onClick={finishAll}>That's All</button>
    </div>
  )
}