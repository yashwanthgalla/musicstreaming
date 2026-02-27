import { useState } from 'react'
import tracks from '../mock/tracks.json'
import MusicCard from '../components/MusicCard'

export default function Search() {
  const [q, setQ] = useState('')
  const results = tracks.filter(t => `${t.title} ${t.artist}`.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="page search-page">
      <h2>Search</h2>
      <input placeholder="Search songs, artists" value={q} onChange={e => setQ(e.target.value)} />
      <div className="tracks-grid">
        {results.map(r => (
          <MusicCard key={r.id} track={r} />
        ))}
      </div>
    </div>
  )
}
