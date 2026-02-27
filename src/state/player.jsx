import { createContext, useEffect, useRef, useState } from 'react'

export const PlayerContext = createContext(null)

export function PlayerProvider({ children }) {
  const audioRef = useRef(new Audio())
  const [current, setCurrent] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [queue, setQueue] = useState([])
  const [volume, setVolume] = useState(1)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState('off') // off | track | all

  useEffect(() => {
    const audio = audioRef.current
    const onTime = () => setProgress(audio.currentTime)
    const onEnd = () => {
      setPlaying(false)
      // auto play next
      playNext()
    }
    const onLoaded = () => setDuration(audio.duration || 0)

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('ended', onEnd)
    audio.addEventListener('loadedmetadata', onLoaded)
    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('ended', onEnd)
      audio.removeEventListener('loadedmetadata', onLoaded)
    }
  }, [])

  useEffect(() => {
    audioRef.current.volume = volume
  }, [volume])

  useEffect(() => {
    function onKey(e) {
      if (e.code === 'Space') {
        e.preventDefault()
        togglePlay()
      }
      if (e.code === 'ArrowLeft') {
        seekTo(Math.max(0, audioRef.current.currentTime - 5))
      }
      if (e.code === 'ArrowRight') {
        seekTo(Math.min((audioRef.current.duration || 0), audioRef.current.currentTime + 5))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [playing])

  function _setAudioForTrack(track) {
    const audio = audioRef.current
    audio.src = track.src
    audio.currentTime = 0
    setCurrent(track)
  }

  function playTrack(track, addToQueue = true) {
    if (addToQueue) setQueue(q => [track, ...q])
    if (!current || current.id !== track.id) {
      _setAudioForTrack(track)
    }
    audioRef.current.play()
    setPlaying(true)
  }

  function togglePlay() {
    const audio = audioRef.current
    if (playing) { audio.pause(); setPlaying(false) }
    else { audio.play(); setPlaying(true) }
  }

  function seekTo(time) {
    audioRef.current.currentTime = time
    setProgress(time)
  }

  function playNext() {
    if (shuffle && queue.length > 0) {
      const idx = Math.floor(Math.random() * queue.length)
      const next = queue[idx]
      setQueue(q => q.filter((_, i) => i !== idx))
      _setAudioForTrack(next)
      audioRef.current.play()
      setPlaying(true)
      return
    }

    if (queue.length > 0) {
      const next = queue[0]
      setQueue(q => q.slice(1))
      _setAudioForTrack(next)
      audioRef.current.play()
      setPlaying(true)
    } else {
      if (repeat === 'track' && current) {
        // replay same track
        seekTo(0)
        audioRef.current.play()
        setPlaying(true)
        return
      }
      // no queued items — stop
      audioRef.current.pause()
      setPlaying(false)
    }
  }

  function playPrev() {
    // naive: restart current
    seekTo(0)
  }

  function addToQueue(track) {
    setQueue(q => [...q, track])
  }

  function toggleShuffle() { setShuffle(s => !s) }
  function cycleRepeat() { setRepeat(r => r === 'off' ? 'all' : r === 'all' ? 'track' : 'off') }

  function formatTime(seconds) {
    if (!seconds || Number.isNaN(seconds)) return '0:00'
    const s = Math.floor(seconds)
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <PlayerContext.Provider value={{ current, playing, progress, duration, queue, volume, setVolume, playTrack, togglePlay, seekTo, playNext, playPrev, addToQueue, shuffle, repeat, toggleShuffle, cycleRepeat, formatTime }}>
      {children}
    </PlayerContext.Provider>
  )
}
