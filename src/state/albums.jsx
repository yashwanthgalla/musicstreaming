import { createContext, useContext, useState, useEffect } from 'react'
import defaultAlbums from '../mock/albums.json'

const AlbumsContext = createContext()

export function AlbumsProvider({ children }) {
  const [userAlbums, setUserAlbums] = useState(() => {
    const saved = localStorage.getItem('ms_user_albums')
    return saved ? JSON.parse(saved) : []
  })

  const [allAlbums, setAllAlbums] = useState([...defaultAlbums, ...userAlbums])

  // Persist user albums to localStorage
  useEffect(() => {
    localStorage.setItem('ms_user_albums', JSON.stringify(userAlbums))
    setAllAlbums([...defaultAlbums, ...userAlbums])
  }, [userAlbums])

  function createAlbum(title, description = '') {
    const newAlbum = {
      id: `user_${Date.now()}`,
      title,
      type: 'user',
      cover: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&q=80',
      description: description || `Created by you`,
      trackCount: 0,
      trackIds: [],
      createdAt: new Date().toISOString()
    }
    setUserAlbums(prev => [...prev, newAlbum])
    return newAlbum
  }

  function updateAlbum(albumId, updates) {
    setUserAlbums(prev => 
      prev.map(album => 
        album.id === albumId ? { ...album, ...updates } : album
      )
    )
  }

  function deleteAlbum(albumId) {
    setUserAlbums(prev => prev.filter(album => album.id !== albumId))
  }

  function addTrackToAlbum(albumId, trackId) {
    setUserAlbums(prev => 
      prev.map(album => {
        if (album.id === albumId) {
          const trackIds = album.trackIds.includes(trackId) 
            ? album.trackIds 
            : [...album.trackIds, trackId]
          return {
            ...album,
            trackIds,
            trackCount: trackIds.length
          }
        }
        return album
      })
    )
  }

  function removeTrackFromAlbum(albumId, trackId) {
    setUserAlbums(prev => 
      prev.map(album => {
        if (album.id === albumId) {
          const trackIds = album.trackIds.filter(id => id !== trackId)
          return {
            ...album,
            trackIds,
            trackCount: trackIds.length
          }
        }
        return album
      })
    )
  }

  return (
    <AlbumsContext.Provider value={{
      allAlbums,
      userAlbums,
      createAlbum,
      updateAlbum,
      deleteAlbum,
      addTrackToAlbum,
      removeTrackFromAlbum
    }}>
      {children}
    </AlbumsContext.Provider>
  )
}

export function useAlbums() {
  const context = useContext(AlbumsContext)
  if (!context) {
    throw new Error('useAlbums must be used within AlbumsProvider')
  }
  return context
}
