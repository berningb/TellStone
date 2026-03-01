import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Cemetery from './pages/Cemetery'
import Person from './pages/Person'
import Profile from './pages/Profile'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/cemetery/:id" element={<Cemetery />} />
      <Route path="/person/:id" element={<Person />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  )
}

export default App
