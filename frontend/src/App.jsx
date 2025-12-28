import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Calendar from './pages/Calendar'
import Restaurants from './pages/Restaurants'
import Bars from './pages/Bars'
import Cafes from './pages/Cafes'
import Services from './pages/Services'
import Clubs from './pages/Clubs'
import Places from './pages/Places'
import System from './pages/System'
import Contact from './pages/Contact'
import Admin from './pages/Admin'
import Login from './pages/Login'
import Register from './pages/Register'
import './App.css'

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/restaurants" element={<Restaurants />} />
              <Route path="/bars" element={<Bars />} />
              <Route path="/cafes" element={<Cafes />} />
              <Route path="/services" element={<Services />} />
              <Route path="/clubs" element={<Clubs />} />
              <Route path="/places" element={<Places />} />
              <Route path="/system" element={<System />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  )
}

export default App
