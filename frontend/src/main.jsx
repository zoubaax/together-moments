import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ClerkProvider } from '@clerk/react'
import './index.css'
import App from './App.jsx'
const key = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {key ? (
      <ClerkProvider publishableKey={key}>
        <App />
      </ClerkProvider>
    ) : (
      <div style={{ padding: 40 }}>
        Set VITE_CLERK_PUBLISHABLE_KEY in frontend/.env to start Together.
      </div>
    )}
  </StrictMode>,
)
