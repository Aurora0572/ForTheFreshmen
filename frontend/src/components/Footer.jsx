import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ForTheFreshmen</h3>
            <p>강남대학교 신입생을 위한<br/>종합 정보 플랫폼</p>
          </div>

          <div className="footer-section">
            <h4>바로가기</h4>
            <ul className="footer-links">
              <li><Link to="/">홈</Link></li>
              <li><Link to="/calendar">학사일정</Link></li>
              <li><Link to="/restaurants">식당</Link></li>
              <li><Link to="/system">시스템 안내</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>고객지원</h4>
            <ul className="footer-links">
              <li><Link to="/contact">문의하기</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>강남대학교</h4>
            <p className="footer-info">
              경기도 용인시 기흥구 강남로 40<br/>
              대표전화: 031-280-3114
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 ForTheFreshmen. All rights reserved.</p>
          <Link to="/contact" className="contact-button">
            문의하기
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
