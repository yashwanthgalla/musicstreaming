import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../state/auth'
import { FiChevronLeft, FiChevronRight, FiMenu, FiMusic } from 'react-icons/fi'

function initials(nameOrEmail) {
  if (!nameOrEmail) return 'U'
  const parts = nameOrEmail.split(/\s+|@/).filter(Boolean)
  if (parts.length === 1) return parts[0].slice(0,1).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const userInitials = useMemo(() => initials(user?.name || user?.email || ''), [user])

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="app-header">
      <div className="header-left">
        <Link to="/" className="app-logo">
          <FiMusic size={28} />
          <span className="app-name">Musicfy</span>
        </Link>
      </div>

      <div className="nav-controls">
        <button className="nav-btn"><FiChevronLeft /></button>
        <button className="nav-btn"><FiChevronRight /></button>
      </div>

      <div className="header-center">
        <div className="search-wrap">
          <input className="header-search" placeholder="Search for artists, songs, or podcasts" />
        </div>
      </div>

      <div className="profile-area">
        <button className="mobile-menu-btn" onClick={() => setMobileOpen(s => !s)}><FiMenu /></button>
        {!user ? (
          <div className="auth-actions">
            <Link className="btn btn-outline" to="/login">Log in</Link>
            <Link className="btn btn-primary" to="/login">Sign up</Link>
          </div>
        ) : (
          <div className="profile">
            <div className="profile-toggle" onClick={() => setMenuOpen(s => !s)}>
              {user.avatar ? <img className="avatar" src={user.avatar} alt={user.name || 'User'} /> : <div className="avatar initials">{userInitials}</div>}
              <div className="username">{user.name || user.email}</div>
            </div>
            {menuOpen && (
              <div className="profile-menu">
                <div className="menu-section">
                  <div className="menu-title">Account</div>
                  <div className="menu-item">{user.email}</div>
                </div>
                <div className="menu-section">
                  <div className="menu-title">Subscription</div>
                  <div className="menu-item">Free</div>
                </div>
                <div className="menu-actions">
                  <Link to="/library">Your Library</Link>
                  <Link to="/settings">Account settings</Link>
                  <button onClick={handleLogout}>Log out</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      {mobileOpen && (
        <div className="mobile-drawer">
          <Link to="/">Home</Link>
          <Link to="/search">Search</Link>
          <Link to="/library">Library</Link>
        </div>
      )}
    </header>
  )
}
