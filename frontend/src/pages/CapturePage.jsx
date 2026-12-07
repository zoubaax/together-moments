import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Camera from '../features/camera/Camera'
import { useStripDraft } from '../features/strips/useStripDraft'
import { useInviteRoom } from '../features/strips/useInviteRoom'
const prompts = [
  'A smile just for them',
  'Reach toward each other',
  'Make your funniest face',
  'One last little kiss',
]
export default function CapturePage() {
  const { draft, setDraft } = useStripDraft()
  const navigate = useNavigate()
  const location = useLocation()
  const { id, room, error } = useInviteRoom()
  const retakeIndex = location.state?.retakeIndex
  const [index, setIndex] = useState(retakeIndex ?? 0)
  if (error)
    return (
      <section className="workspace">
        <h1>Couldn’t load this invitation.</h1>
        <p>{error}</p>
      </section>
    )
  if (id && !room)
    return (
      <section className="workspace">
        <h1>Opening your invitation…</h1>
      </section>
    )
  const record = (photo) => {
    const photos = [...draft.photos]
    photos[index] = photo
    setDraft({ ...draft, photos })
    if (retakeIndex !== undefined || index === 3)
      navigate(id ? `/invite/${id}/review` : '/review', { state: { room } })
    else setIndex(index + 1)
  }
  return (
    <section className="workspace capture-page">
      <div className="eyebrow">YOUR TURN · PHOTO {index + 1} OF 4</div>
      <h1>{id ? 'Match their moment.' : prompts[index]}</h1>
      <p>
        {id
          ? 'Use their photo as inspiration, then make it yours.'
          : 'Your person will see this pose when it’s their turn.'}
      </p>
      <Camera
        key={`${id || 'creator'}-${index}`}
        reference={room?.creator[index]}
        onCapture={record}
      />
      <div className="progress">
        {draft.photos.map((p, i) => (
          <button
            key={i}
            className={i === index ? 'active' : ''}
            onClick={() => setIndex(i)}
          >
            {p ? <img src={p} alt={`Photo ${i + 1}`} /> : i + 1}
          </button>
        ))}
      </div>
    </section>
  )
}
