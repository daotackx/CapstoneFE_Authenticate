import { useAuth } from '../context/authContext'
import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
const menu = [
  { label: 'Trang chủ', link: '/' },
  { label: 'Khóa học', link: '/courses' },
  { label: 'Giáo viên', link: '/teachers' },
  { label: 'Đánh giá', link: '/reviews' },
  { label: 'Về chúng tôi', link: '/about' },
  { label: 'Trò chuyện', link: '/chat' },
  { label: 'Dashboard', link: '/dashboard' }
]

const Header = () => {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef(null)
  const navigate = useNavigate()
  const gotoProfile = () => {
    navigate('/profile')
  }

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 40px',
        borderBottom: '1px solid #eee',
        background: '#fff',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}
    >
      {/* Logo */}
      <a
        href="/"
        style={{
          fontWeight: 700,
          fontSize: 20,
          color: '#2eb71c',
          textDecoration: 'none'
        }}
      >
        MyWebsite
      </a>

      {/* Menu */}
      <nav style={{ display: 'flex', gap: 20 }}>
        {menu.map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            style={{
              fontWeight: 600,
              color: '#333',
              textDecoration: 'none',
              transition: 'color 0.2s'
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = '#2eb71c')}
            onMouseOut={(e) => (e.currentTarget.style.color = '#333')}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Auth */}
      {!user ? (
        <div style={{ display: 'flex', gap: 10 }}>
          <a
            href="/login"
            style={{
              background: '#2eb71c',
              color: '#fff',
              fontWeight: 700,
              fontSize: 15,
              border: 'none',
              borderRadius: 6,
              padding: '8px 22px',
              cursor: 'pointer',
              textDecoration: 'none',
              boxShadow: '0 2px 8px #2eb71c22',
              transition: 'background 0.2s, box-shadow 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#219a13'
              e.currentTarget.style.boxShadow = '0 4px 16px #2eb71c33'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = '#2eb71c'
              e.currentTarget.style.boxShadow = '0 2px 8px #2eb71c22'
            }}
          >
            Đăng nhập
          </a>
          <a
            href="/register"
            style={{
              background: '#fff',
              color: '#2eb71c',
              fontWeight: 700,
              fontSize: 15,
              border: '2px solid #2eb71c',
              borderRadius: 6,
              padding: '8px 22px',
              cursor: 'pointer',
              textDecoration: 'none',
              transition: 'background 0.2s, color 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#2eb71c'
              e.currentTarget.style.color = '#fff'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = '#fff'
              e.currentTarget.style.color = '#2eb71c'
            }}
          >
            Đăng ký
          </a>
        </div>
      ) : (
        <div ref={dropdownRef} style={{ position: 'relative' }}>
          <button
            style={{
              display: 'flex',
              alignItems: 'center',
              background: '#fff',
              border: '2px solid #2eb71c',
              borderRadius: 22,
              padding: '4px 14px',
              gap: 10,
              cursor: 'pointer',
              minWidth: 120,
              boxShadow: '0 2px 8px #2eb71c22',
              transition: 'border 0.2s, box-shadow 0.2s'
            }}
            onClick={() => setOpen((o) => !o)}
            onMouseOver={(e) => {
              e.currentTarget.style.border = '2px solid #219a13'
              e.currentTarget.style.boxShadow = '0 4px 16px #2eb71c33'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.border = '2px solid #2eb71c'
              e.currentTarget.style.boxShadow = '0 2px 8px #2eb71c22'
            }}
          >
            <img
              src={user?.avatar || '/images/UserAvatarDefault.jpg'}
              alt="avatar"
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid #2eb71c'
              }}
            />
            <span
              style={{
                fontWeight: 600,
                fontSize: 16,
                color: '#222',
                whiteSpace: 'nowrap'
              }}
            >
              {user?.full_name}
            </span>
            <span style={{ fontSize: 18, color: '#2eb71c', marginLeft: 4 }}>
              {open ? '▲' : '▼'}
            </span>
          </button>

          {open && (
            <div
              style={{
                position: 'absolute',
                top: 48,
                right: 0,
                background: '#fff',
                border: '2px solid #2eb71c',
                borderRadius: 10,
                boxShadow: '0 4px 16px #2eb71c22',
                minWidth: 200,
                zIndex: 1000,
                padding: '10px 0'
              }}
            >
              <div
                style={{
                  padding: '12px 28px',
                  cursor: 'pointer',
                  color: '#222',
                  fontWeight: 600,
                  transition: 'background 0.2s',
                  borderRadius: 8
                }}
                onClick={gotoProfile}
                onMouseOver={(e) =>
                  (e.currentTarget.style.background = '#e8fbe6')
                }
                onMouseOut={(e) => (e.currentTarget.style.background = '#fff')}
              >
                Chỉnh sửa hồ sơ
              </div>

              <a
                href="/change-password"
                style={{
                  display: 'block',
                  padding: '12px 28px',
                  color: '#222',
                  fontWeight: 600,
                  textDecoration: 'none',
                  borderRadius: 8,
                  transition: 'background 0.2s',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.background = '#e8fbe6')
                }
                onMouseOut={(e) => (e.currentTarget.style.background = '#fff')}
              >
                Đổi mật khẩu
              </a>

              <div
                style={{
                  padding: '12px 28px',
                  cursor: 'pointer',
                  color: '#fff',
                  fontWeight: 700,
                  borderTop: '1px solid #e0f2e9',
                  background: '#2eb71c',
                  borderRadius: 8,
                  margin: '8px 12px 0 12px',
                  transition: 'background 0.2s'
                }}
                onClick={logout}
                onMouseOver={(e) =>
                  (e.currentTarget.style.background = '#219a13')
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.background = '#2eb71c')
                }
              >
                Đăng xuất
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  )
}

export default Header
