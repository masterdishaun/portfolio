import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { useReveal } from '../lib/useReveal'

export default function Layout() {
  useReveal()

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
