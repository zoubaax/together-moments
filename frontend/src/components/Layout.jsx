import { Link, Outlet } from 'react-router-dom'
import { Show, UserButton } from '@clerk/react'
export default function Layout() {
  return (
    <div className="app">
      <header className="site-header">
        <Link className="brand" to="/">
          together<span>✳</span>
        </Link>
        <span className="header-note">a little closer, from anywhere</span>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        Made for the moments between us. <span>together ♥</span>
      </footer>
    </div>
  )
}
