import { useEffect, useState } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@clerk/react'
import { api } from '../services/api'
import Strip from '../features/strips/Strip'
import { downloadStrip } from '../features/strips/exportStrip'
import { useStripDraft } from '../features/strips/useStripDraft'
export default function StripPage({ partnerView = false }) {
  const { id } = useParams()
  const [params] = useSearchParams()
  const { getToken, isLoaded } = useAuth()
  const navigate = useNavigate()
  const { setDraft } = useStripDraft()
  const [room, setRoom] = useState(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [activeInvite, setActiveInvite] = useState(
    sessionStorage.getItem(`invite:${id}`) || '',
  )
  const inviteToken = params.get('token')
  useEffect(() => {
    if (!isLoaded) return
    api(`/strips/${id}`, partnerView ? { inviteToken } : { getToken })
      .then(setRoom)
      .catch((e) => setError(e.message))
  }, [id, inviteToken, isLoaded, partnerView, getToken])
  if (error)
    return (
      <section className="workspace">
        <h1>We couldn’t open this strip.</h1>
        <p>{error}</p>
      </section>
    )
  if (!room)
    return (
      <section className="workspace">
        <h1>Opening your strip…</h1>
      </section>
    )
  const link = activeInvite
    ? `${location.origin}/invite/${id}?token=${activeInvite}`
    : ''
  const deleteStrip = async () => {
    if (!window.confirm('Delete this strip and its photos?')) return
    try {
      await api(`/strips/${id}`, { method: 'DELETE', getToken })
      sessionStorage.removeItem(`invite:${id}`)
      navigate('/')
    } catch (e) {
      setError(e.message)
    }
  }
  const renewInvite = async () => {
    try {
      const data = await api(`/strips/${id}/invites`, {
        method: 'POST',
        getToken,
      })
      sessionStorage.setItem(`invite:${id}`, data.inviteToken)
      setActiveInvite(data.inviteToken)
    } catch (e) {
      setError(e.message)
    }
  }
  const download = async () => {
    try {
      const latest = await api(
        `/strips/${id}`,
        partnerView ? { inviteToken } : { getToken },
      )
      await downloadStrip(latest)
    } catch (e) {
      setError(e.message)
    }
  }
  const start = () => {
    sessionStorage.setItem(`invite:${id}`, inviteToken)
    setDraft({
      template: room.template,
      caption: room.caption,
      photos: Array(4).fill(null),
    })
    navigate(`/invite/${id}/capture`, { state: { room } })
  }
  return (
    <section className="workspace invite-layout">
      <div>
        <div className="eyebrow">
          {room.status === 'completed'
            ? 'MADE TOGETHER'
            : partnerView
              ? 'YOUR TURN'
              : 'YOUR HALF IS READY'}
        </div>
        <h1>
          {room.status === 'completed'
            ? 'Two places. One memory.'
            : partnerView
              ? 'They started a memory. You finish it.'
              : 'Now, send them your love.'}
        </h1>
        <p>
          {room.status === 'completed'
            ? 'Your strip is complete.'
            : partnerView
              ? 'See their poses, then make your own photos.'
              : 'Share the private link with your partner.'}
        </p>
        {room.status === 'completed' ? (
          <button className="primary" onClick={download}>
            Download your strip
          </button>
        ) : partnerView ? (
          <button className="primary" onClick={start}>
            Take my photos
          </button>
        ) : (
          <>
            <button
              className="primary"
              onClick={
                activeInvite
                  ? () =>
                      navigator.clipboard
                        .writeText(link)
                        .then(() => setCopied(true))
                        .catch((e) => setError(e.message))
                  : renewInvite
              }
            >
              {activeInvite
                ? copied
                  ? 'Link copied!'
                  : 'Copy partner link'
                : 'Create a new partner link'}
            </button>
            {activeInvite && (
              <input
                className="link-field"
                readOnly
                value={link}
                onFocus={(e) => e.target.select()}
              />
            )}
            <p className="privacy-note">
              Save this creator page. The strip expires after 7 days.
            </p>
          </>
        )}
        {!partnerView && (
          <button
            className="secondary"
            onClick={() =>
              api(`/strips/${id}`, { getToken })
                .then(setRoom)
                .catch((e) => setError(e.message))
            }
          >
            Refresh status
          </button>
        )}
        {!partnerView && (
          <button className="text-button" onClick={deleteStrip}>
            Delete this strip
          </button>
        )}
        {error && <p className="error">{error}</p>}
      </div>
      <Strip
        creator={room.creator}
        partner={room.partner}
        template={room.template}
        caption={room.caption}
      />
    </section>
  )
}
