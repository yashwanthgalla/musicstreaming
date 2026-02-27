import { createContext, useContext, useEffect, useState } from 'react'

const LikesContext = createContext(null)

export function LikesProvider({ children }) {
  const [likes, setLikes] = useState(() => {
    try {
      const raw = localStorage.getItem('ms_likes')
      return raw ? JSON.parse(raw) : {}
    } catch (e) {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem('ms_likes', JSON.stringify(likes))
  }, [likes])

  function toggleLike(trackId) {
    setLikes(l => ({ ...l, [trackId]: !l[trackId] }))
  }

  return (
    <LikesContext.Provider value={{ likes, toggleLike }}>
      {children}
    </LikesContext.Provider>
  )
}

export function useLikes() {
  return useContext(LikesContext)
}
