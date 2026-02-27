import tracks from '../mock/tracks.json'
import MusicCard from '../components/MusicCard'

export default function Library() {
  return (
    <div className="page library-page">
      <h2>Your Library</h2>
      <div className="tracks-grid">
        {tracks.map(t => (
          <MusicCard key={t.id} track={t} />
        ))}
      </div>
    </div>
  )
}
