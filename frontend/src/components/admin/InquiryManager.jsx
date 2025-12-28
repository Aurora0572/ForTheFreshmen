import { useState, useEffect } from 'react'
import axios from 'axios'
import './Manager.css'

function InquiryManager() {
  const [inquiries, setInquiries] = useState([])
  const [filter, setFilter] = useState('all')
  const [selectedInquiry, setSelectedInquiry] = useState(null)
  const [response, setResponse] = useState('')

  const statuses = [
    { value: 'all', label: '전체' },
    { value: 'pending', label: '대기중' },
    { value: 'in_progress', label: '처리중' },
    { value: 'resolved', label: '해결됨' },
    { value: 'closed', label: '닫힘' }
  ]

  const statusLabels = {
    'pending': '대기중',
    'in_progress': '처리중',
    'resolved': '해결됨',
    'closed': '닫힘'
  }

  const statusColors = {
    'pending': '#f59e0b',
    'in_progress': '#3b82f6',
    'resolved': '#10b981',
    'closed': '#6b7280'
  }

  useEffect(() => {
    fetchInquiries()
  }, [filter])

  const fetchInquiries = async () => {
    try {
      const token = localStorage.getItem('token')
      const url = filter === 'all' ? '/api/inquiries' : `/api/inquiries?status=${filter}`
      const response = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setInquiries(response.data)
    } catch (error) {
      console.error('Error fetching inquiries:', error)
      alert('문의 목록을 불러오는데 실패했습니다')
    }
  }

  const handleStatusChange = async (id, newStatus) => {
    const token = localStorage.getItem('token')

    try {
      await axios.put(`/api/inquiries/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      fetchInquiries()
      if (selectedInquiry?._id === id) {
        setSelectedInquiry(null)
      }
    } catch (error) {
      console.error('Error updating status:', error)
      alert('상태 변경 실패')
    }
  }

  const handleRespond = async (id) => {
    if (!response.trim()) {
      alert('답변을 입력해주세요')
      return
    }

    const token = localStorage.getItem('token')

    try {
      await axios.put(`/api/inquiries/${id}`,
        { response, status: 'resolved' },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setResponse('')
      setSelectedInquiry(null)
      fetchInquiries()
      alert('답변이 등록되었습니다')
    } catch (error) {
      console.error('Error responding:', error)
      alert('답변 등록 실패')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return

    const token = localStorage.getItem('token')
    try {
      await axios.delete(`/api/inquiries/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchInquiries()
      if (selectedInquiry?._id === id) {
        setSelectedInquiry(null)
      }
      alert('삭제되었습니다')
    } catch (error) {
      console.error('Error deleting inquiry:', error)
      alert('삭제 실패')
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="manager-container">
      <h2>문의 관리</h2>

      <div className="filter-section" style={{ marginBottom: '2rem' }}>
        <label style={{ fontWeight: '600', marginRight: '1rem' }}>필터:</label>
        {statuses.map(status => (
          <button
            key={status.value}
            onClick={() => setFilter(status.value)}
            style={{
              padding: '0.5rem 1rem',
              margin: '0 0.25rem',
              background: filter === status.value
                ? 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)'
                : 'white',
              color: filter === status.value ? 'white' : '#0ea5e9',
              border: `2px solid ${filter === status.value ? '#0ea5e9' : '#bae6fd'}`,
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.3s'
            }}
          >
            {status.label}
          </button>
        ))}
      </div>

      <div className="items-list">
        <h3>문의 목록 ({inquiries.length}건)</h3>
        <div className="items-grid">
          {inquiries.map(inquiry => (
            <div key={inquiry._id} className="item-card">
              <div className="item-header">
                <h4>{inquiry.subject}</h4>
                <span
                  className="item-category"
                  style={{ background: statusColors[inquiry.status] }}
                >
                  {statusLabels[inquiry.status]}
                </span>
              </div>

              <p className="item-location">👤 {inquiry.name}</p>
              <p className="item-price">📧 {inquiry.email}</p>
              {inquiry.studentId && <p className="item-description">🆔 {inquiry.studentId}</p>}
              <p className="item-description" style={{ marginTop: '1rem' }}>
                {inquiry.message}
              </p>
              <p className="item-contact" style={{ fontSize: '0.85rem', color: '#64748b' }}>
                문의일: {formatDate(inquiry.createdAt)}
              </p>

              {inquiry.response && (
                <div style={{
                  marginTop: '1rem',
                  padding: '1rem',
                  background: '#f0f9ff',
                  borderRadius: '8px',
                  border: '1px solid #bae6fd'
                }}>
                  <p style={{ fontWeight: '600', color: '#0284c7', marginBottom: '0.5rem' }}>
                    답변:
                  </p>
                  <p style={{ color: '#334155' }}>{inquiry.response}</p>
                  {inquiry.respondedAt && (
                    <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem' }}>
                      답변일: {formatDate(inquiry.respondedAt)}
                    </p>
                  )}
                </div>
              )}

              <div className="item-actions" style={{ flexDirection: 'column', gap: '0.5rem' }}>
                {selectedInquiry?._id === inquiry._id ? (
                  <>
                    <textarea
                      value={response}
                      onChange={(e) => setResponse(e.target.value)}
                      placeholder="답변을 입력하세요..."
                      rows="4"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #bae6fd',
                        borderRadius: '8px',
                        fontSize: '0.95rem',
                        resize: 'vertical'
                      }}
                    />
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        className="btn-edit"
                        onClick={() => handleRespond(inquiry._id)}
                        style={{ flex: 1 }}
                      >
                        답변 등록
                      </button>
                      <button
                        className="btn-secondary"
                        onClick={() => {
                          setSelectedInquiry(null)
                          setResponse('')
                        }}
                        style={{ flex: 1 }}
                      >
                        취소
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <select
                        value={inquiry.status}
                        onChange={(e) => handleStatusChange(inquiry._id, e.target.value)}
                        style={{
                          flex: 2,
                          padding: '0.5rem',
                          borderRadius: '8px',
                          border: '2px solid #bae6fd',
                          background: 'white',
                          fontSize: '0.9rem',
                          fontWeight: '600'
                        }}
                      >
                        {statuses.slice(1).map(status => (
                          <option key={status.value} value={status.value}>
                            {status.label}
                          </option>
                        ))}
                      </select>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(inquiry._id)}
                        style={{ flex: 1 }}
                      >
                        삭제
                      </button>
                    </div>
                    <button
                      className="btn-edit"
                      onClick={() => setSelectedInquiry(inquiry)}
                      style={{ width: '100%' }}
                    >
                      답변하기
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default InquiryManager
