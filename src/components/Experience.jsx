import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    role: 'UI/UX Design Intern',
    company: 'Unison Flow',
    date: 'Oct 2025 – Dec 2025',
    list: [
      'Conducted UX research and usability testing to identify improvement areas',
      'Designed interactive mobile and web prototypes for product modules',
      'Collaborated in a 3-member design team to deliver consistent UI patterns',
    ],
  },
  {
    role: 'UI/UX & Design Lead',
    company: 'GDG, SBSSU',
    date: 'Aug 2025 – Present',
    list: [
      'Leading design initiatives for events and hackathons with 300+ participants',
      'Overseeing branding and visual consistency across 10+ campaigns',
      'Guiding a 3-member design team through research, design, and prototyping',
    ],
  },
  {
    role: 'React UI Development Intern',
    company: 'Solitaire Infosys',
    date: 'Jul 2025 – Aug 2025',
    list: [
      'Developed MERN-based internal dashboards',
      'Converted Figma designs into responsive web interfaces',
      'Achieved 95% feature parity in UAT - Awarded Best Intern',
    ],
  },
  {
    role: 'UI/UX & Design Team Member',
    company: 'GDG, SBSSU',
    date: 'Sep 2024 – Aug 2025',
    list: [
      'Designed 20+ banners improving engagement by 40%',
      'Built and maintained a reusable design system',
      'Improved developer handoff with annotated Figma files',
    ],
  },
]

export default function Experience() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current
      const scrollWidth = track.scrollWidth - window.innerWidth
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true
        }
      })
      
      // Horizontal scroll
      tl.to(track, {
        x: -scrollWidth,
        ease: "none"
      })
      
      // Progress bar fill across the screen
      tl.to(lineRef.current, {
        scaleX: 1,
        ease: "none"
      }, "<")
      
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="exp-cinematic" id="experience" ref={sectionRef}>
      
      {/* Fixed UI Elements */}
      <div className="ec-fixed-num">03</div>
      
      <div className="ec-continuous-line">
        <div className="ec-progress-line" ref={lineRef}></div>
      </div>
      
      {/* Scrolling Track */}
      <div className="ec-track" ref={trackRef}>
        
        <div className="ec-panel ec-intro">
          <div className="ec-top">
             <span className="section-label">(03) Experience</span>
             <h2 className="ec-intro-title">Where I've<br/>Been</h2>
          </div>
        </div>

        {experiences.map((exp, i) => (
          <div className="ec-panel" key={i}>
            <div className="ec-top">
              <h2>{exp.company}</h2>
            </div>
            <div className="ec-bottom">
              <div className="ec-bottom-content">
                 <h3>{exp.role}</h3>
                 <span className="ec-date">{exp.date}</span>
                 <ul>
                   {exp.list.map((item, j) => (
                     <li key={j}>{item}</li>
                   ))}
                 </ul>
              </div>
            </div>
          </div>
        ))}
        
        {/* Buffer panel so the last item can scroll to the center */}
        <div className="ec-panel ec-buffer"></div>
      </div>
    </section>
  )
}
