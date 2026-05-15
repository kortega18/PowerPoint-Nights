import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Join from './pages/Join'
import Vote from './pages/Vote'
import Admin from './pages/Admin'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/join" element={<Join />} />
      <Route path="/vote/:id" element={<Vote />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  )
}