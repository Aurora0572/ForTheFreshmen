import { useState } from 'react'
import axios from 'axios'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    studentId: '',
    subject: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      await axios.post('/api/inquiries', formData)
      setSubmitted(true)

      // 3초 후 폼 초기화
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          studentId: '',
          subject: '',
          message: ''
        })
        setSubmitted(false)
      }, 3000)
    } catch (error) {
      console.error('문의 제출 오류:', error)
      setError('문의 제출 중 오류가 발생했습니다. 다시 시도해주세요.')
    }
  }

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1 className="page-title">문의하기</h1>
        <p className="contact-description">
          ForTheFreshmen에 대한 궁금한 점이나 개선사항이 있으시면 언제든지 문의해주세요!
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>연락처 정보</h2>
          <div className="info-item">
            <h3>📧 직접 문의</h3>
            <p>chaeggdev572@gmail.com</p>
            <a
              href="https://open.kakao.com/o/gAwBlv7h"
              target="_blank"
              rel="noopener noreferrer"
              className="kakao-link"
            >
              💬 카카오톡 오픈채팅 바로가기
            </a>
          </div>
          <div className="info-item">
            <h3>🏫 위치</h3>
            <p>강남대학교<br/>경기도 용인시 기흥구 강남로 40</p>
          </div>
          <div className="info-item">
            <h3>⏰ 운영시간</h3>
            <p>평일 10:00am - 02:00am<br/>(주말 및 공휴일 답변 느려질 수 있음)</p>
          </div>
          <div className="info-item">
            <h3>💡 자주 묻는 질문</h3>
            <ul>
              <li>계정 관련 문의</li>
              <li>정보 수정 요청</li>
              <li>기술적 문제</li>
              <li>제휴 및 협력 문의</li>
            </ul>
          </div>
        </div>

        <div className="contact-form-container">
          {submitted ? (
            <div className="success-message">
              <h2>문의가 접수되었습니다! ✅</h2>
              <p>빠른 시일 내에 답변 드리겠습니다.</p>
            </div>
          ) : (
            <>
              {error && (
                <div className="error-message">
                  <p>{error}</p>
                </div>
              )}
              <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">이름 *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="홍길동"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">이메일 *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="example@kangnam.ac.kr"
                />
              </div>

              <div className="form-group">
                <label htmlFor="studentId">학번</label>
                <input
                  type="text"
                  id="studentId"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  placeholder="202412345"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">제목 *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="문의 제목을 입력하세요"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">문의 내용 *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="문의하실 내용을 상세히 작성해주세요"
                />
              </div>

              <button type="submit" className="submit-button">
                문의하기
              </button>
            </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Contact
