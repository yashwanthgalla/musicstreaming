import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import './styles/music.css'
import { PlayerProvider } from './state/player'
import PlayerBar from './components/PlayerBar'
import Header from './components/Header'
import Home from './routes/Home'
import Login from './routes/Login'
import Search from './routes/Search'
import Library from './routes/Library'
import Liked from './routes/Liked'
import QueuePanel from './components/QueuePanel'
import { AuthProvider, useAuth } from './state/auth'
import { LikesProvider } from './state/likes'
import { AlbumsProvider } from './state/albums'

function AppRoutes() {
  const { user } = useAuth()

  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={user ? <Home /> : <Navigate to="/login" replace />} />
        <Route path="/search" element={user ? <Search /> : <Navigate to="/login" replace />} />
        <Route path="/library" element={user ? <Library /> : <Navigate to="/login" replace />} />
        <Route path="/liked" element={user ? <Liked /> : <Navigate to="/login" replace />} />
      </Routes>
      <PlayerBar />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AlbumsProvider>
          <PlayerProvider>
            <LikesProvider>
              <AppRoutes />
              <QueuePanel open={false} />
            </LikesProvider>
          </PlayerProvider>
        </AlbumsProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
