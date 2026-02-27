import { useContext, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlayerContext } from '../state/player'
import { useLikes } from '../state/likes'
import { FiHeart, FiMoreHorizontal, FiPlay } from 'react-icons/fi'
import { AiFillHeart } from 'react-icons/ai'
import { gsap } from 'gsap'

export default function MusicCard({ track }) {
  const { playTrack, addToQueue } = useContext(PlayerContext)
  const { likes, toggleLike } = useLikes()
  const liked = Boolean(likes[track.id])
  const [hover, setHover] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const navigate = useNavigate()
  const imgRef = useRef(null)
  const likeRef = useRef(null)

  function handleShare() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(track.src).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      })
    }
    setMenuOpen(false)
  }

  function handleGoToArtist() {
    const q = encodeURIComponent(track.artist)
    navigate(`/search?q=${q}`)
    setMenuOpen(false)
  }

  function handleCardMove(e) {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
  }

  function handleEnter() {
    gsap.to(imgRef.current, { scale: 1.03, duration: 0.4, ease: 'power3.out' })
  }

  function handleLeave() {
    gsap.to(imgRef.current, { scale: 1, duration: 0.5, ease: 'power3.out' })
  }

  return (
    <div
      className="track-card music-card"
      onMouseEnter={() => { setHover(true); handleEnter() }}
      onMouseLeave={() => { setHover(false); handleLeave() }}
      onMouseMove={handleCardMove}
      style={{ '--card-border': '#646cff', '--card-gradient': 'linear-gradient(145deg, rgba(100,108,255,0.15), rgba(0,0,0,0.2))' }}
    >
      <div className="cover-wrap">
        <img ref={imgRef} src={track.cover} alt={track.title} />
        <div className={`overlay ${hover ? 'visible' : ''}`}>
          <button className="icon play" onClick={() => playTrack(track)}><FiPlay /></button>
        </div>
        <button
          ref={likeRef}
          type="button"
          className={`heart like-btn ${liked ? 'liked' : ''}`}
          onClick={(e) => { e.stopPropagation(); toggleLike(track.id); gsap.fromTo(likeRef.current, { scale: 0.8 }, { scale: 1.12, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }) }}
          aria-label={liked ? 'Unlike' : 'Like'}
          aria-pressed={liked}
        >{liked ? <AiFillHeart /> : <FiHeart />}</button>
        <button className="more" aria-label="more" onClick={() => setMenuOpen(s => !s)}><FiMoreHorizontal /></button>
        {menuOpen && (
          <div className="card-menu">
            <button onClick={() => { addToQueue(track); setMenuOpen(false) }}>Add to queue</button>
            <button onClick={handleShare}>{copied ? 'Copied!' : 'Share'}</button>
            <button onClick={handleGoToArtist}>Go to artist</button>
          </div>
        )}
      </div>

      <div className="meta">
        <div className="title">{track.title}</div>
        <div className="artist">{track.artist}</div>
        <div className="actions">
          <button onClick={() => playTrack(track)}>Play</button>
        </div>
      </div>
    </div>
  )
}
