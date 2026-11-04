import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '#about',
        start: 'top 90%',
        onEnter: () => setDarkMode(true),
        onLeaveBack: () => setDarkMode(false),
      })
    })
    return () => ctx.revert()
  }, [])

  const audioRef = useRef(null)

  useEffect(() => {
    if (audioRef.current) {
      if (playing) {
        audioRef.current.play().catch(e => console.log('Audio play failed:', e))
      } else {
        audioRef.current.pause()
      }
    }
  }, [playing])

  return (
    <div
      className={`music-player ${darkMode ? 'dark-mode' : ''} ${playing ? 'playing' : ''}`}
      ref={ref}
    >
      <audio ref={audioRef} src="/audio/song.mp3" loop preload="metadata" />
      <div className="music-album" />
      <div className="music-track-marquee">
        <div className="music-track-inner">
          <span>Chihiro – Billie Eilish</span>
          <span>Chihiro – Billie Eilish</span>
        </div>
      </div>
      <div className="music-controls">
        <button aria-label="Previous">
          <svg viewBox="0 0 24 24"><path d="M19 20L9 12l10-8v16zM7 19V5H5v14h2z"/></svg>
        </button>
        <button className="play-btn" onClick={(e) => { e.stopPropagation(); setPlaying(!playing) }} aria-label="Play">
          {playing ? (
            <svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
            <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          )}
        </button>
        <button aria-label="Next">
          <svg viewBox="0 0 24 24"><path d="M5 18l10-6-10-6v12zm12-12v12h2V6h-2z"/></svg>
        </button>
      </div>
    </div>
  )
}
