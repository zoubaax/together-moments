const baseUrl = import.meta.env.VITE_API_URL || '/api/v1'

export async function api(
  path,
  { method = 'GET', body, getToken, inviteToken } = {},
) {
  const clerkToken = getToken ? await getToken() : null
  let response
  try {
    response = await fetch(`${baseUrl}${path}`, {
      method,
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(clerkToken ? { Authorization: `Bearer ${clerkToken}` } : {}),
        ...(inviteToken ? { 'x-invite-token': inviteToken } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error(
      'Could not reach Together. Check your connection and try again.',
    )
  }
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Request failed')
  return data
}
