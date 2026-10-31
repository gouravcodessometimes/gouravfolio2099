import { useRef } from 'react'
import gsap from 'gsap'

const skills = [
  { name: 'Product Design', tools: 'Figma, FigJam, Notion' },
  { name: 'UI & UX Design', tools: 'Figma, Photoshop, Miro' },
  { name: 'Interaction Design', tools: 'Propie, After Effects, Figma Motion' },
  { name: 'Web Design', tools: 'React, Webflow, Framer' },
  { name: 'Visual & Graphic Design', tools: 'Illustrator, Photoshop' },
  { name: 'Motion Design', tools: 'After Effects, LottieFiles, Figma Motion' },
  { name: 'Brand Identity', tools: 'Illustrator, Photoshop, Figma' },
  { name: 'Art Direction', tools: 'Are.na, Pinterest, Figma' },
  { name: 'Design Systems', tools: 'Figma (Variables & Components)' },
  { name: 'Frontend Development', tools: 'ReactJS, Antigravity, Claude Code' },
]

export default function Skills() {
  const sectionRef = useRef(null)

  return (
    <section
      className="skills-inline-section"
      id="skills"
      ref={sectionRef}
      data-cursor="Hover to see my toolkit"
      data-cursor-theme="dark"
    >
      <div className="skills-container">
        <span className="section-label">(05) Skills & Stack</span>

        <div className="skills-inline-cloud">
          {skills.map((s, i) => (
            <span key={i} className="skill-inline-wrapper">
              <span
                className="skill-inline-item"
                data-cursor={s.tools}
                data-cursor-theme="dark"
              >
                {s.name}<sup className="skill-inline-num">({String(i + 1).padStart(2, '0')})</sup>
              </span>
              {i < skills.length - 1 && <span className="skill-inline-slash">/</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
