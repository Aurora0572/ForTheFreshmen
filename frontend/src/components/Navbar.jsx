import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    setIsMenuOpen(false)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className={`menu-overlay ${isMenuOpen ? 'active' : ''}`} onClick={closeMenu}></div>
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          For The Freshmen
        </Link>
        <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
          <span className={isMenuOpen ? 'open' : ''}></span>
          <span className={isMenuOpen ? 'open' : ''}></span>
          <span className={isMenuOpen ? 'open' : ''}></span>
        </button>
        <div className={`nav-content ${isMenuOpen ? 'active' : ''}`}>
          <ul className="nav-menu">
            <li className="nav-item">
              <Link to="/calendar" className="nav-link" onClick={closeMenu}>학사일정</Link>
            </li>
            <li className="nav-item dropdown">
              <span className="nav-link">맛집 정보</span>
              <ul className="dropdown-menu">
                <li><Link to="/restaurants" onClick={closeMenu}>식당</Link></li>
                <li><Link to="/bars" onClick={closeMenu}>술집</Link></li>
                <li><Link to="/cafes" onClick={closeMenu}>카페</Link></li>
              </ul>
            </li>
            <li className="nav-item">
              <Link to="/services" className="nav-link" onClick={closeMenu}>학교 서비스</Link>
            </li>
            <li className="nav-item">
              <Link to="/clubs" className="nav-link" onClick={closeMenu}>동아리</Link>
            </li>
            <li className="nav-item">
              <Link to="/places" className="nav-link" onClick={closeMenu}>교내 장소</Link>
            </li>
            <li className="nav-item">
              <Link to="/system" className="nav-link" onClick={closeMenu}>시스템</Link>
            </li>
            {(user?.role === 'Admin' || user?.role === 'Executive') && (
              <li className="nav-item">
                <Link to="/admin" className="nav-link admin-link" onClick={closeMenu}>⚙️ 관리자</Link>
              </li>
            )}
          </ul>
          <div className="nav-auth">
            {isAuthenticated ? (
              <div className="user-menu">
                <span className="user-name">{user?.name}</span>
                <span className="user-role">{user?.role}</span>
                <button onClick={handleLogout} className="logout-btn">
                  로그아웃
                </button>
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="login-btn" onClick={closeMenu}>
                  로그인
                </Link>
                <Link to="/register" className="register-btn" onClick={closeMenu}>
                  회원가입
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
