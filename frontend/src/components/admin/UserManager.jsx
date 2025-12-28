import { useState, useEffect } from 'react'
import axios from 'axios'
import './Manager.css'

function UserManager() {
  const [users, setUsers] = useState([])
  const [editingUser, setEditingUser] = useState(null)
  const [formData, setFormData] = useState({
    role: 'Member'
  })

  const roles = ['Member', 'Executive', 'Admin']

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('/api/auth/users', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setUsers(response.data.users)
    } catch (error) {
      console.error('Error fetching users:', error)
      alert('사용자 목록을 불러오는데 실패했습니다: ' + (error.response?.data?.message || error.message))
    }
  }

  const handleRoleChange = async (userId, newRole) => {
    const token = localStorage.getItem('token')

    try {
      await axios.put(`/api/auth/users/${userId}/role`,
        { role: newRole },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      fetchUsers()
      alert('역할이 변경되었습니다')
    } catch (error) {
      console.error('Error changing role:', error)
      alert('역할 변경 실패: ' + (error.response?.data?.message || error.message))
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) return

    const token = localStorage.getItem('token')
    try {
      await axios.delete(`/api/auth/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchUsers()
      alert('삭제되었습니다')
    } catch (error) {
      console.error('Error deleting user:', error)
      alert('삭제 실패: ' + (error.response?.data?.message || error.message))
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
      <h2>사용자 관리</h2>

      <div className="items-list">
        <h3>전체 사용자 ({users.length}명)</h3>
        <div className="items-grid">
          {users.map(user => (
            <div key={user._id} className="item-card">
              <div className="item-header">
                <h4>{user.name}</h4>
                <span className="item-category">{user.role}</span>
              </div>
              <p className="item-location">📧 {user.email}</p>
              <p className="item-price">🆔 {user.studentId}</p>
              {user.department && <p className="item-description">🏫 {user.department}</p>}
              <p className="item-contact" style={{ fontSize: '0.85rem', color: '#64748b' }}>
                가입일: {formatDate(user.createdAt)}
              </p>

              <div className="item-actions">
                <select
                  value={user.role}
                  onChange={(e) => handleRoleChange(user._id, e.target.value)}
                  className="role-select"
                  style={{
                    flex: 2,
                    padding: '0.5rem',
                    borderRadius: '8px',
                    border: '2px solid #bae6fd',
                    background: 'white',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  {roles.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(user._id)}
                  style={{ flex: 1 }}
                >
                  삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default UserManager
