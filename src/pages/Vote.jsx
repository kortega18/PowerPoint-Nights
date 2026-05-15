import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import RatingSlider from '../components/RatingSlider'

export default function Vote() {
  const { id } = useParams()
  const participantId = localStorage.getItem('participantId')
  const [preScore, setPreScore] = useState(0)
  const [postScore, setPostScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const navigate = useNavigate()

  async function submitVote() {
    await supabase.from('votes').insert([
      {
        participant_id: participantId,
        presentation_id: id,
        pre_score: preScore,
        post_score: postScore,
        sway: postScore - preScore
      }
    ])

    navigate('/')
  }

  return (
    <div>
      {!finished ? (
        <>
          <h1>How much do you believe this now?</h1>
          <RatingSlider value={preScore} setValue={setPreScore} />
          <button onClick={() => setFinished(true)}>Presentation Done</button>
        </>
      ) : (
        <>
          <h1>How believable is it now?</h1>
          <RatingSlider value={postScore} setValue={setPostScore} />
          <button onClick={submitVote}>Submit</button>
        </>
      )}
    </div>
  )
}