import { useEffect } from 'react'
import gsap from 'gsap'

const aiTools = [
  { file: 'ANTIGRAVITY.svg', name: 'Antigravity' },
  { file: 'CLAUDE.svg', name: 'Claude' },
  { file: 'COLPILOT.svg', name: 'Copilot' },
  { file: 'CURSOR.svg', name: 'Cursor' },
  { file: 'GEMINI.svg', name: 'Gemini' },
  { file: 'GPT.svg', name: 'ChatGPT' },
  { file: 'GROK.svg', name: 'Grok' },
  { file: 'MIDJOURNEY.svg', name: 'Midjourney' },
  { file: 'NOTEBOOKLM.svg', name: 'NotebookLM' },
  { file: 'PERPLEXITY.svg', name: 'Perplexity' },
  { file: 'RUNAWAY.svg', name: 'Runway' },
]

export default function AIMarquee() {
  return (
    <section className="ai-section" id="ai">
      <div className="ai-header">
        <h2 className="ai-title">Supercharged<br />With AI</h2>
        <span className="section-label">(07) Philosophy</span>
      </div>
      
      <div className="ai-pill-marquee">
        <div className="ai-pill-track">
          {[...aiTools, ...aiTools, ...aiTools].map((t, i) => (
            <div className="ai-pill" key={i}>
              <img src={`/ai_icons/${t.file}`} alt={t.name} />
              <span>{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
