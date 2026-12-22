import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { checkpoints, avatarUrl } from './data/portfolioData'
import GameWorld from './components/GameWorld'
import Hud from './components/Hud'
import ProjectModal from './components/ProjectModal'
import ContactModal from './components/ContactModal'
import SummaryReportModal from './components/SummaryReportModal'

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [xp, setXp] = useState(0)
  const [soundOn, setSoundOn] = useState(false)
  const [project, setProject] = useState(null)
  const [contactOpen, setContactOpen] = useState(false)
  const [summaryOpen, setSummaryOpen] = useState(false)
  const completed = useRef(false)

  useEffect(() => {
    if (activeIndex !== checkpoints.length - 1 || completed.current) return
    completed.current = true
    confetti({ particleCount: 110, spread: 75, origin: { y: 0.63 }, colors: ['#00f0ff', '#8257ff', '#39ff14', '#ffffff'] })
  }, [activeIndex])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setProject(null)
        setContactOpen(false)
        setSummaryOpen(false)
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return <div className="app">
    <Hud activeIndex={activeIndex} setActiveIndex={setActiveIndex} xp={xp} soundOn={soundOn} setSoundOn={setSoundOn} avatarUrl={avatarUrl} onSummary={() => setSummaryOpen(true)} />
    <GameWorld activeIndex={activeIndex} setActiveIndex={setActiveIndex} onProject={setProject} onContact={() => setContactOpen(true)} soundOn={soundOn} setXp={setXp} />
    {project && <ProjectModal project={project} onClose={() => setProject(null)} />}
    {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    {summaryOpen && <SummaryReportModal onClose={() => setSummaryOpen(false)} />}
    <footer className="site-footer"><span>© 2026 JIGAR PRAJAPATI</span><span>DESIGNED TO EXPLORE <i>✦</i></span><span>{String(activeIndex + 1).padStart(2, '0')} / 07 ZONES</span></footer>
  </div>
}
