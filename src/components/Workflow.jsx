import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const nodes = [
  { label: 'Discover', x: 18.75, y: 10, pos: 'top' },
  { label: 'Define', x: 50, y: 10, pos: 'top' },
  { label: 'Structure', x: 81.25, y: 10, pos: 'top' },
  { label: 'Design', x: 91.25, y: 50, pos: 'right' },
  { label: 'Prototype', x: 81.25, y: 90, pos: 'bottom' },
  { label: 'Test', x: 50, y: 90, pos: 'bottom' },
  { label: 'Refine', x: 18.75, y: 90, pos: 'bottom' },
  { label: 'Feedback', x: 8.75, y: 50, pos: 'left', isFeedback: true },
]

export default function Workflow() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'bottom 40%',
          scrub: 1,
        }
      })
      
      // Fill the racetrack loop (takes 2 units of time)
      tl.to('.wf-rt-fill', { strokeDashoffset: 0, ease: 'none', duration: 2 })
      
      // Draw the weird wires linking steps non-linearly (starts AFTER the loop finishes)
      const wires = gsap.utils.toArray('.wf-wire')
      tl.to(wires, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut', stagger: 0.15 })
      
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="workflow" id="workflow" ref={containerRef}>
      <div className="wf-container">
        <div className="wf-header">
          <span className="section-label">(06) Process</span>
          <h2 className="wf-title">How I Work</h2>
        </div>

        <div className="wf-racetrack-wrap">
          <svg className="wf-rt-svg" viewBox="0 0 800 200" preserveAspectRatio="xMidYMid meet">
            {/* Background Track */}
            <path d="M 150 20 L 650 20 A 80 80 0 0 1 650 180 L 150 180 A 80 80 0 0 1 150 20" fill="none" stroke="rgba(253,253,252,0.06)" strokeWidth="12" />
            
            {/* Fill Track */}
            <path className="wf-rt-fill" d="M 150 20 L 650 20 A 80 80 0 0 1 650 180 L 150 180 A 80 80 0 0 1 150 20" fill="none" stroke="var(--light)" strokeWidth="12" strokeDasharray="1503" strokeDashoffset="1503" />

            {/* Wires (Non-linear connections) */}
            <path className="wf-wire" d="M 150 20 Q 400 100 650 180" fill="none" stroke="var(--light)" strokeWidth="4" strokeDasharray="1000" strokeDashoffset="1000" strokeLinecap="round" />
            <path className="wf-wire" d="M 150 180 Q 400 100 650 20" fill="none" stroke="var(--light)" strokeWidth="3" strokeDasharray="1000" strokeDashoffset="1000" strokeLinecap="round" />
            <path className="wf-wire" d="M 400 180 Q 450 100 400 20" fill="none" stroke="var(--light)" strokeWidth="5" strokeDasharray="1000" strokeDashoffset="1000" strokeLinecap="round" />
            <path className="wf-wire" d="M 730 100 Q 400 150 70 100" fill="none" stroke="var(--light)" strokeWidth="3" strokeDasharray="1000" strokeDashoffset="1000" strokeLinecap="round" />
            <path className="wf-wire" d="M 650 20 Q 400 70 150 20" fill="none" stroke="var(--light)" strokeWidth="4" strokeDasharray="1000" strokeDashoffset="1000" strokeLinecap="round" />
            <path className="wf-wire" d="M 400 20 Q 550 100 650 180" fill="none" stroke="var(--light)" strokeWidth="4" strokeDasharray="1000" strokeDashoffset="1000" strokeLinecap="round" />
          </svg>

          {nodes.map((n, i) => (
            <div className={`wf-rt-node pos-${n.pos} ${n.isFeedback ? 'is-feedback' : ''}`} key={i} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
              <div className="wf-rt-dot"></div>
              <span className="wf-rt-label">{n.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
