import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import Loader from './components/Loader'
import Cursor from './components/Cursor'
import GooCursor from './components/GooCursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import MusicPlayer from './components/MusicPlayer'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import FloatingVisuals from './components/FloatingVisuals'
import Skills from './components/Skills'
import Workflow from './components/Workflow'
import AIMarquee from './components/AIMarquee'
import Hobbies from './components/Hobbies'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.8,
      smoothWheel: true,
      smoothTouch: false,
    })
    lenisRef.current = lenis
    window.lenis = lenis

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => { lenis.raf(time * 1000) })
    gsap.ticker.lagSmoothing(0)

    return () => {
      window.lenis = null
      lenis.destroy()
    }
  }, [])

  const handleLoaded = useCallback(() => {
    setLoaded(true)
  }, [])

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const badge = document.querySelector('[data-bestportfolio-widget]') ||
          document.querySelector('iframe[src*="bestportfolio"]') ||
          document.querySelector('[id*="bestportfolio"]') ||
          document.querySelector('[class*="bestportfolio"]')
        if (badge) {
          badge.style.transition = 'opacity 0.3s ease'
          badge.style.opacity = entry.isIntersecting ? '1' : '0'
          badge.style.pointerEvents = entry.isIntersecting ? 'auto' : 'none'
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(hero)
    return () => observer.disconnect()
  }, [loaded])

  return (
    <>
      <Loader onComplete={handleLoaded} />
      <Cursor />
      <GooCursor />
      <Nav />
      <MusicPlayer />
      <main>
        <Hero loaded={loaded} />
        <About />
        <Experience />
        <Projects />
        <FloatingVisuals />
        <Skills />
        <Workflow />
        <AIMarquee />
        <Hobbies />
        <Footer />
      </main>
    </>
  )
}
