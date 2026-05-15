import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { QRCodeCanvas } from 'qrcode.react'
import { supabase } from '../supabaseClient'

export default function Home() {
  const [leaderboard, setLeaderboard] = useState([])

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  async function fetchLeaderboard() {
    const { data } = await supabase
      .from('votes')
      .select('sway, presentations(name)')

    const grouped = {}

    data?.forEach(v => {
      const title = v.presentations.name
      if (!grouped[title]) grouped[title] = []
      grouped[title].push(v.sway)
    })

    const ranked = Object.entries(grouped)
      .map(([title, scores]) => ({
        title,
        avgSway: scores.reduce((a, b) => a + b, 0) / scores.length
      }))
      .sort((a, b) => b.avgSway - a.avgSway)

    setLeaderboard(ranked)
  }

  return (
    <div>
      <h1>PowerPoint Night Rankings</h1>
      <QRCodeCanvas value={window.location.origin + '/join'} />
      <Link to="/join">Join Voting</Link>

      <ul>
        {leaderboard.map((item, index) => (
          <li key={index}>
            {item.title}: {item.avgSway.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  )
}