import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, SignInButton } from '@clerk/react'
import { useStripDraft } from '../features/strips/useStripDraft'
import { useInviteRoom } from '../features/strips/useInviteRoom'
import Strip from '../features/strips/Strip'
import { api } from '../services/api'
export default function ReviewPage() {
  const { draft, setDraft } = useStripDraft()
  const { getToken, isSignedIn } = useAuth()
  const { id, room, error: loadError } = useInviteRoom()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  if (loadError)
    return (
      <section className="workspace">
        <h1>Couldn’t load this invitation.</h1>
        <p>{loadError}</p>
      </section>
    )
  if (id && !room)
    return (
      <section className="workspace">
        <h1>Opening your invitation…</h1>
      </section>
    )
  const submit = async () => {
    setBusy(true)
    setError('')
    try {
      if (id) {
        const inviteToken = sessionStorage.getItem(`invite:${id}`)
        await api(`/strips/${id}/photos`, {
          method: 'POST',
          body: { photos: draft.photos },
          inviteToken,
        })
        setDraft({ ...draft, photos: Array(4).fill(null) })
        navigate(`/invite/${id}?token=${inviteToken}`)
      } else {
        const result = await api('/strips', {
          method: 'POST',
          body: draft,
          getToken,
        })
        sessionStorage.setItem(`invite:${result.id}`, result.inviteToken)
        setDraft({ ...draft, photos: Array(4).fill(null) })
        navigate(`/strips/${result.id}`)
      }
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="workspace review-layout">
      <div>
        <div className="eyebrow">LOOKING GOOD</div>
        <h1>Your half is ready.</h1>
        <p>Your partner will see these photos and match your poses.</p>
        {!id && (
          <label className="field">
            A little caption (optional)
            <input
              maxLength="80"
              value={draft.caption}
              onChange={(e) => setDraft({ ...draft, caption: e.target.value })}
              placeholder="Our little moments"
            />
          </label>
        )}
        {!isSignedIn && !id ? (
          <SignInButton mode="modal">
            <button className="primary">Sign in to create the link</button>
          </SignInButton>
        ) : (
          <button
            className="primary"
            disabled={busy || draft.photos.some((p) => !p)}
            onClick={submit}
          >
            {busy
              ? 'Saving…'
              : id
                ? 'Complete our strip'
                : 'Create partner link'}
          </button>
        )}
        {error && <p className="error">{error}</p>}
        <p className="privacy-note">
          Photos are private and available for seven days. Anyone with the
          invite link can see your photos and complete the strip.
        </p>
      </div>
      <Strip
        creator={room?.creator || draft.photos}
        partner={room ? draft.photos : Array(4).fill(null)}
        template={room?.template || draft.template}
        caption={room?.caption || draft.caption}
      />
      <div className="retakes">
        {draft.photos.map((_, i) => (
          <button
            key={i}
            onClick={() =>
              navigate(id ? `/invite/${id}/capture` : '/capture', {
                state: { room, retakeIndex: i },
              })
            }
          >
            Retake photo {i + 1}
          </button>
        ))}
      </div>
    </section>
  )
}
