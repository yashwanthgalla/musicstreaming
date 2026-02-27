import Sidebar from '../components/Sidebar'
import AlbumCard from '../components/AlbumCard'
import MusicCard from '../components/MusicCard'
import tracks from '../mock/tracks.json'
import { useAlbums } from '../state/albums'

export default function Home() {
  const { allAlbums } = useAlbums()
  
  // Get current day of week to highlight the daily mix
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const today = dayNames[new Date().getDay()]

  // Filter albums by type
  const userPlaylists = allAlbums.filter(a => a.type === 'user')
  const dailyMixes = allAlbums.filter(a => a.type === 'day')
  const moodPlaylists = allAlbums.filter(a => a.type === 'mood')
  const weatherPlaylists = allAlbums.filter(a => a.type === 'weather')

  return (
    <div className="layout">
      <Sidebar />
      <main className="content page home-page">
        
        {/* Daily Mix - Today's Special */}
        <section className="album-section">
          <h2>🎵 {today}'s Mix</h2>
          <div className="albums-grid">
            {dailyMixes.filter(a => a.title.includes(today)).map(album => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        </section>

        {/* Your Playlists */}
        <section className="album-section">
          <h2>📚 Your Playlists</h2>
          <div className="albums-grid">
            {userPlaylists.map(album => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        </section>

        {/* Made for Your Mood */}
        <section className="album-section">
          <h2>😊 Made for Your Mood</h2>
          <div className="albums-grid">
            {moodPlaylists.slice(0, 6).map(album => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        </section>

        {/* Weather Playlists */}
        <section className="album-section">
          <h2>🌤️ Weather Vibes</h2>
          <div className="albums-grid">
            {weatherPlaylists.map(album => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        </section>

        {/* All Daily Mixes */}
        <section className="album-section">
          <h2>📅 Daily Mixes</h2>
          <div className="albums-grid">
            {dailyMixes.map(album => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        </section>

        {/* Popular Songs */}
        <section className="album-section">
          <h2>🔥 Popular Right Now</h2>
          <div className="tracks-grid">
            {tracks.slice(0, 12).map(track => (
              <MusicCard key={track.id} track={track} />
            ))}
          </div>
        </section>

        {/* New Releases */}
        <section className="album-section">
          <h2>🎵 New Releases</h2>
          <div className="tracks-grid">
            {tracks.slice(12, 24).map(track => (
              <MusicCard key={track.id} track={track} />
            ))}
          </div>
        </section>

        {/* Recently Played */}
        <section className="album-section">
          <h2>🕐 Recently Played</h2>
          <div className="tracks-grid">
            {tracks.slice(24, 36).map(track => (
              <MusicCard key={track.id} track={track} />
            ))}
          </div>
        </section>

        {/* All Songs */}
        <section className="album-section">
          <h2>🎶 All Songs</h2>
          <div className="tracks-grid">
            {tracks.map(track => (
              <MusicCard key={track.id} track={track} />
            ))}
          </div>
        </section>

      </main>
    </div>
  )
}
