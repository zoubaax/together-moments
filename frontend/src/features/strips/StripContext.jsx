import { useEffect, useState } from 'react'
import { Context } from './stripStore.js'
const emptyDraft = () => ({
  template: 'classic',
  caption: '',
  photos: Array(4).fill(null),
})
function readDraft() {
  try {
    const saved = JSON.parse(sessionStorage.getItem('together:draft') || 'null')
    if (
      saved &&
      ['classic', 'postcard'].includes(saved.template) &&
      Array.isArray(saved.photos) &&
      saved.photos.length === 4
    )
      return saved
  } catch {
    /* A damaged or unavailable browser store should not block a new strip. */
  }
  return emptyDraft()
}
export function StripProvider({ children }) {
  const [draft, setDraft] = useState(readDraft)
  useEffect(() => {
    try {
      sessionStorage.setItem('together:draft', JSON.stringify(draft))
    } catch {
      /* Keep the in-memory draft if storage is full. */
    }
  }, [draft])
  return (
    <Context.Provider value={{ draft, setDraft }}>{children}</Context.Provider>
  )
}
