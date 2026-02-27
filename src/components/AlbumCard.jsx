import { useNavigate } from 'react-router-dom'
import { useLikes } from '../state/likes'
import { FiHeart, FiPlay } from 'react-icons/fi'
import { AiFillHeart } from 'react-icons/ai'
import { useRef } from 'react'
import { gsap } from 'gsap'

export default function AlbumCard({ album }) {
  const navigate = useNavigate()
  const { likes, toggleLike } = useLikes()
  const likeRef = useRef(null)
  
  const liked = Boolean(likes[album.id])

  function handleClick() {
    // Navigate to album detail page (we'll create this later)
    navigate(`/album/${album.id}`)
  }

  function handleLike(e) {
    e.stopPropagation()
    toggleLike(album.id)
    if (likeRef.current) {
      gsap.fromTo(likeRef.current, { scale: 0.8 }, { 
        scale: 1.12, 
        duration: 0.18, 
        yoyo: true, 
        repeat: 1, 
        ease: 'power2.out' 
      })
    }
  }

  // Badge for album type
  const typeBadge = {
    user: '👤 My Playlist',
    day: '📅 Daily Mix',
    weather: '🌤️ Weather',
    mood: '😊 Mood'
  }

  return (
    <div className="album-card" onClick={handleClick}>
      <div className="album-cover-wrap">
        <img src={album.cover} alt={album.title} className="album-cover" />
        <div className="album-overlay">
          <button 
            className="play-btn-overlay" 
            onClick={(e) => { e.stopPropagation(); handleClick(); }}
            aria-label="Play album"
          >
            <FiPlay />
          </button>
        </div>
      </div>
      
      <div className="album-info">
        <h3 className="album-title">{album.title}</h3>
        <p className="album-description">{album.description}</p>
        <div className="album-meta">
          <span className="album-badge">{typeBadge[album.type]}</span>
          <span className="album-tracks">{album.trackCount} songs</span>
        </div>
      </div>

      <button
        ref={likeRef}
        type="button"
        className={`album-like-btn like-btn ${liked ? 'liked' : ''}`}
        onClick={handleLike}
        aria-label={liked ? 'Unlike album' : 'Like album'}
        aria-pressed={liked}
      >
        {liked ? <AiFillHeart /> : <FiHeart />}
      </button>
    </div>
  )
}
