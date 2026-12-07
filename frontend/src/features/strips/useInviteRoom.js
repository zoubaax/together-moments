import { useEffect, useState } from 'react'
import { useParams, useLocation } from 'react-router-dom'
import { api } from '../../services/api'
export function useInviteRoom() {
  const { id } = useParams()
  const location = useLocation()
  const [room, setRoom] = useState(location.state?.room || null)
  const [error, setError] = useState('')
  useEffect(() => {
    if (!id || room?.id === id) return
    const inviteToken = sessionStorage.getItem(`invite:${id}`)
    api(`/strips/${id}`, { inviteToken })
      .then(setRoom)
      .catch((e) => setError(e.message))
  }, [id, room])
  return { id, room, error }
}
