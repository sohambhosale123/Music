import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react'

export default function Player({ queue = [], initialIndex = 0 }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.8)
  const [progress, setProgress] = useState(0)
  const audioRef = useRef(null)
  const progressRef = useRef(null)

  const currentTrack = useMemo(() => queue[currentIndex] || null, [queue, currentIndex])
  const isSpotifyUri = currentTrack?.uri && String(currentTrack.uri).startsWith('spotify:')

  const play = useCallback(async () => {
    if (!audioRef.current) return
    try {
      await audioRef.current.play()
      setIsPlaying(true)
    } catch (e) {
      // autoplay blocked
    }
  }, [])

  const pause = useCallback(() => {
    if (!audioRef.current) return
    audioRef.current.pause()
    setIsPlaying(false)
  }, [])

  const toggle = useCallback(() => {
    if (isPlaying) pause(); else play()
  }, [isPlaying, play, pause])

  const next = useCallback(() => {
    setCurrentIndex((i) => (i + 1) % Math.max(queue.length || 1, 1))
  }, [queue.length])

  const prev = useCallback(() => {
    setCurrentIndex((i) => (i - 1 + Math.max(queue.length || 1, 1)) % Math.max(queue.length || 1, 1))
  }, [queue.length])

  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.volume = volume
  }, [volume])

  useEffect(() => {
    if (!audioRef.current) return
    const el = audioRef.current
    function onTimeUpdate() {
      if (!el.duration) return
      setProgress((el.currentTime / el.duration) * 100)
    }
    function onEnded() { next() }
    el.addEventListener('timeupdate', onTimeUpdate)
    el.addEventListener('ended', onEnded)
    return () => {
      el.removeEventListener('timeupdate', onTimeUpdate)
      el.removeEventListener('ended', onEnded)
    }
  }, [next, currentTrack?.src])

  useEffect(() => {
    setProgress(0)
    if (isPlaying) play()
  }, [currentTrack?.src])

  useEffect(() => {
    function onKey(e) {
      if (e.key === ' ') { e.preventDefault(); toggle() }
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle, next, prev])

  const onSeek = (e) => {
    const val = Number(e.target.value)
    setProgress(val)
    const el = audioRef.current
    if (el && el.duration) el.currentTime = (val / 100) * el.duration
  }

  return (
    <div className="w-full card p-4">
      <div className="flex items-center gap-4">
        <img src={currentTrack?.cover || '/covers/placeholder.svg'} alt="cover" className="w-16 h-16 rounded object-cover" />
        <div className="flex-1 min-w-0">
          <div className="font-semibold truncate">{currentTrack?.title || 'No Track'}</div>
          <div className="text-sm text-gray-500 truncate">{currentTrack?.artist || ''}</div>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn" aria-label="Previous" onClick={prev}>⏮️</button>
          <button className="btn btn-primary" aria-label={isPlaying ? 'Pause' : 'Play'} onClick={toggle}>{isPlaying ? '⏸️' : '▶️'}</button>
          <button className="btn" aria-label="Next" onClick={next}>⏭️</button>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <input ref={progressRef} aria-label="Seek" type="range" min="0" max="100" value={progress} onChange={onSeek} className="w-full" />
        <div className="flex items-center gap-2">
          <span role="img" aria-label="volume">🔊</span>
          <input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={(e)=>setVolume(Number(e.target.value))} />
        </div>
      </div>
      {!isSpotifyUri && (
        <audio ref={audioRef} src={currentTrack?.src || currentTrack?.uri || ''} preload="metadata" />
      )}
      {isSpotifyUri && (
        <div className="mt-2 text-sm text-gray-600">
          This track is on Spotify. Connect Spotify in Settings or use local audio fallback.
        </div>
      )}
      {queue.length > 0 && (
        <div className="mt-3">
          <h3 className="text-sm font-semibold mb-1">Up Next</h3>
          <ul className="text-sm max-h-40 overflow-auto divide-y">
            {queue.map((t, i) => (
              <li key={i} className={`py-2 cursor-pointer ${i===currentIndex? 'text-brand font-medium' : ''}`} onClick={()=>setCurrentIndex(i)}>
                {t.title} <span className="text-gray-400">{t.artist? `· ${t.artist}` : ''}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

