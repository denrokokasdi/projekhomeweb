import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LampuSolarPage from './pages/LampuSolarPage'
import ShawarmaPage from './pages/ShawarmaPage'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sample1-lampu-solar" element={<LampuSolarPage />} />
        <Route path="/sample2-shawarma" element={<ShawarmaPage />} />
      </Routes>
    </Router>
  )
}
export default App
