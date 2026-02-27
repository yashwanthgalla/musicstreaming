import { useContext } from 'react'
import { PlayerContext } from '../state/player'
import { IoPlaySkipBackSharp, IoPlaySharp, IoPauseSharp, IoPlaySkipForwardSharp } from 'react-icons/io5'
import { FiVolume2, FiShuffle, FiRepeat, FiMessageSquare } from 'react-icons/fi'
import { RiDeviceFill } from 'react-icons/ri'

export default function PlayerBar() {
  const { current, playing, togglePlay, progress, duration, seekTo, playNext, playPrev, volume, setVolume, shuffle, repeat, toggleShuffle, cycleRepeat, formatTime } = useContext(PlayerContext)

  if (!current) return null

  return (
    <div className="player-bar">
      <div className="left">
        <img src={current.cover} alt={current.title} />
        <div className="meta">
          <div className="title">{current.title}</div>
          <div className="artist">{current.artist}</div>
        </div>
      </div>

      <div className="center-controls">
        <div className="controls-top">
          <button className={`icon ${shuffle ? 'active' : ''}`} onClick={toggleShuffle}><FiShuffle /></button>
          <button onClick={playPrev}><IoPlaySkipBackSharp size={18} /></button>
          <button className="play-main" onClick={togglePlay}>{playing ? <IoPauseSharp size={20} /> : <IoPlaySharp size={20} />}</button>
          <button onClick={playNext}><IoPlaySkipForwardSharp size={18} /></button>
          <button className={`icon ${repeat !== 'off' ? 'active' : ''}`} onClick={cycleRepeat}><FiRepeat /></button>
        </div>
        <div className="progress">
          <small className="time-left">{formatTime(progress)}</small>
          <input type="range" min={0} max={duration || 0} value={progress} onChange={e => seekTo(Number(e.target.value))} />
          <small className="time-right">{formatTime(duration)}</small>
        </div>
      </div>

      <div className="right-controls">
        <button className="icon"><FiMessageSquare /></button>
        <button className="icon"><RiDeviceFill /></button>
        <div className="volume">
          <FiVolume2 />
          <input type="range" min={0} max={1} step={0.01} value={volume} onChange={e => setVolume(Number(e.target.value))} />
        </div>
      </div>
    </div>
  )
}
