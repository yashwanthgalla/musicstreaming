import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { FiHome, FiSearch, FiBookOpen, FiPlus, FiHeart, FiX } from 'react-icons/fi'
import { useAlbums } from '../state/albums'
import { useLikes } from '../state/likes'

export default function Sidebar() {
  const { userAlbums, createAlbum } = useAlbums()
  const { likes } = useLikes()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newAlbumTitle, setNewAlbumTitle] = useState('')
  const [newAlbumDesc, setNewAlbumDesc] = useState('')

  const likedCount = Object.keys(likes).length

  function handleCreateAlbum(e) {
    e.preventDefault()
    if (newAlbumTitle.trim()) {
      createAlbum(newAlbumTitle.trim(), newAlbumDesc.trim())
      setNewAlbumTitle('')
      setNewAlbumDesc('')
      setShowCreateModal(false)
    }
  }

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-top">
          <nav className="sidebar-nav">
            <NavLink to="/" className="sidebar-nav-item" aria-label="home">
              <FiHome size={24} />
              <span>Home</span>
            </NavLink>
            <NavLink to="/search" className="sidebar-nav-item" aria-label="search">
              <FiSearch size={24} />
              <span>Search</span>
            </NavLink>
          </nav>
        </div>

        <div className="sidebar-middle">
          <div className="sidebar-section-header">
            <NavLink to="/library" className="sidebar-nav-item library-link">
              <FiBookOpen size={24} />
              <span>Your Library</span>
            </NavLink>
            <button 
              className="create-playlist-btn" 
              aria-label="create playlist"
              onClick={() => setShowCreateModal(true)}
            >
              <FiPlus size={20} />
            </button>
          </div>

          <nav className="sidebar-albums">
            {/* Liked Songs - Always first */}
            <NavLink to="/liked" className="sidebar-album-item">
              <div className="sidebar-album-cover liked-cover">
                <FiHeart size={20} />
              </div>
              <div className="sidebar-album-info">
                <div className="sidebar-album-title">Liked Songs</div>
                <div className="sidebar-album-meta">{likedCount} songs</div>
              </div>
            </NavLink>

            {/* User Created Albums */}
            {userAlbums.map(album => (
              <NavLink 
                key={album.id} 
                to={`/album/${album.id}`} 
                className="sidebar-album-item"
              >
                <div className="sidebar-album-cover">
                  <img src={album.cover} alt={album.title} />
                </div>
                <div className="sidebar-album-info">
                  <div className="sidebar-album-title">{album.title}</div>
                  <div className="sidebar-album-meta">Playlist • {album.trackCount} songs</div>
                </div>
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      {/* Create Album Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create New Playlist</h2>
              <button 
                className="modal-close" 
                onClick={() => setShowCreateModal(false)}
                aria-label="Close"
              >
                <FiX size={24} />
              </button>
            </div>
            <form onSubmit={handleCreateAlbum}>
              <div className="form-group">
                <label htmlFor="album-title">Playlist Name</label>
                <input
                  id="album-title"
                  type="text"
                  value={newAlbumTitle}
                  onChange={(e) => setNewAlbumTitle(e.target.value)}
                  placeholder="My Awesome Playlist"
                  autoFocus
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="album-desc">Description (optional)</label>
                <textarea
                  id="album-desc"
                  value={newAlbumDesc}
                  onChange={(e) => setNewAlbumDesc(e.target.value)}
                  placeholder="Add an optional description"
                  rows={3}
                />
              </div>
              <div className="modal-actions">
                <button 
                  type="button" 
                  className="btn-secondary"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn-primary"
                  disabled={!newAlbumTitle.trim()}
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
