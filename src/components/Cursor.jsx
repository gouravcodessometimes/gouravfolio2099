import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const wrapperRef = useRef(null)
  const [text, setText] = useState('')
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    let mx = 0, my = 0, cx = 0, cy = 0
    let raf

    const move = (e) => { mx = e.clientX; my = e.clientY }

    const render = () => {
      cx += (mx - cx) * 0.12
      cy += (my - cy) * 0.12
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate(${cx}px, ${cy}px)`
      }
      raf = requestAnimationFrame(render)
    }

    document.addEventListener('mousemove', move)
    raf = requestAnimationFrame(render)

    const handleMouseEnter = (e) => {
      if (wrapperRef.current) {
         const cursorText = e.currentTarget.getAttribute('data-cursor')
         const cursorTheme = e.currentTarget.getAttribute('data-cursor-theme') || 'light'
         
         if (cursorText && cursorText !== "true" && cursorText.length > 0) {
            setText(cursorText)
            setTheme(cursorTheme)
            wrapperRef.current.classList.add('has-text')
         }
      }
    }

    const handleMouseLeave = () => {
      if (wrapperRef.current) {
         wrapperRef.current.classList.remove('has-text')
      }
    }

    const addHover = () => {
      document.querySelectorAll('[data-cursor]').forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
        
        el.addEventListener('mouseenter', handleMouseEnter)
        el.addEventListener('mouseleave', handleMouseLeave)
      })
    }

    const observer = new MutationObserver(addHover)
    observer.observe(document.body, { childList: true, subtree: true })
    addHover()

    return () => {
      document.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
      observer.disconnect()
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
