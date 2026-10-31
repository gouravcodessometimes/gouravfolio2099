import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const wrapperRef = useRef(null)
  const [text, setText] = useState('')
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    let mx = 0, my = 0, cx = 0, cy = 0
    let raf
    let currentHover = null

    const move = (e) => { mx = e.clientX; my = e.clientY }

    const render = () => {
      cx += (mx - cx) * 1
      cy += (my - cy) * 1
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate(${cx}px, ${cy}px)`
      }

      // Check hover state instantly even if mouse hasn't moved (e.g. during scroll)
      const el = document.elementFromPoint(mx, my)
      if (el) {
        const cursorEl = el.closest('[data-cursor]')
        if (cursorEl !== currentHover) {
          currentHover = cursorEl
          if (cursorEl) {
             const cursorText = cursorEl.getAttribute('data-cursor')
             const cursorTheme = cursorEl.getAttribute('data-cursor-theme') || 'light'
             if (cursorText && cursorText !== "true" && cursorText.length > 0) {
                setText(cursorText)
                setTheme(cursorTheme)
                if (wrapperRef.current) wrapperRef.current.classList.add('has-text')
             } else {
                if (wrapperRef.current) wrapperRef.current.classList.remove('has-text')
             }
          } else {
             if (wrapperRef.current) wrapperRef.current.classList.remove('has-text')
          }
        }
      }

      raf = requestAnimationFrame(render)
    }

    document.addEventListener('mousemove', move)
    raf = requestAnimationFrame(render)

    return () => {
      document.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="cursor-wrapper" ref={wrapperRef}>
      <div className="cursor-dot" ref={dotRef}></div>
      <div className={`cursor-pill theme-${theme}`}>
        <span className="cursor-text">{text}</span>
      </div>
    </div>
  )
}
