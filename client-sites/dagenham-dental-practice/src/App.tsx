import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Treatments from './pages/Treatments'
import Team from './pages/Team'
import Testimonials from './pages/Testimonials'
import Contact from './pages/Contact'
import Booking from './pages/Booking'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="treatments" element={<Treatments />} />
        <Route path="team" element={<Team />} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="contact" element={<Contact />} />
        <Route path="book" element={<Booking />} />
      </Route>
    </Routes>
  )
}
