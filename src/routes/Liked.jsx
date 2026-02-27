import tracks from '../mock/tracks.json'
import MusicCard from '../components/MusicCard'
import { useLikes } from '../state/likes'

export default function Liked() {
  const { likes } = useLikes()
  const likedIds = Object.keys(likes).filter(k => likes[k])
  const likedTracks = tracks.filter(t => likedIds.includes(t.id))

  return (
    <div className="page liked-page">
      <h2>Liked Songs</h2>
      <div className="tracks-grid">
        {likedTracks.length ? likedTracks.map(t => <MusicCard key={t.id} track={t} />) : <div>No liked songs yet</div>}
      </div>
    </div>
  )
}
