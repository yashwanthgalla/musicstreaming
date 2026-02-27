import { useContext } from 'react'
import { PlayerContext } from '../state/player'

export default function QueuePanel({ open, onClose }) {
  const { queue, playNext } = useContext(PlayerContext)

  if (!open) return null

  return (
    <aside className="queue-panel">
      <div className="queue-header">
        <h4>Up Next</h4>
        <button onClick={onClose}>Close</button>
      </div>
      <div className="queue-list">
        {queue.length === 0 && <div className="empty">Queue is empty</div>}
        {queue.map((t, i) => (
          <div key={i} className="queue-item">
            <img src={t.cover} alt={t.title} />
            <div className="meta">
              <div className="title">{t.title}</div>
              <div className="artist">{t.artist}</div>
            </div>
            <button onClick={() => playNext()}>Play</button>
          </div>
        ))}
      </div>
    </aside>
  )
}
