import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BriefcaseBusiness, ChevronLeft, ChevronRight, Code2, ExternalLink, GraduationCap, Radio, Rocket, Sparkles, Terminal, X } from 'lucide-react'
import { checkpoints, EARLIER_PROJECTS, ENTERPRISE_PROJECTS, PERSONAL_PROJECTS, skills, resumeUrl } from '../data/portfolioData'
import ProjectImage from './ProjectImage'

const worldWidth = 7000
const segmentWidth = worldWidth / checkpoints.length
const npcReactions = {
  1: { label: 'CAREER GUIDE', message: 'Six systems shipped and counting. Want the career log?' },
  3: { label: 'AKASHGANGA // SYSTEMS', message: 'Welcome to the hub. Six tools, one connected ecosystem.' },
  4: { label: 'CID // INSPECTOR', message: 'Case files are hot. Which mystery are we opening?' },
  6: { label: 'HANDSHAKE // READY', message: 'You made it! Your next side quest could start here.' },
}

function ZoneMarker({ checkpoint, index, active, onInteract }) {
  const icons = [Sparkles, BriefcaseBusiness, Code2, Rocket, Terminal, Radio, ExternalLink]
  const Icon = icons[index]
  return <button className={`zone-marker zone-${checkpoint.color} ${active ? 'zone-active' : ''}`} onClick={onInteract} aria-label={`Interact with ${checkpoint.label}`}>
    <span className="zone-pillar"><i className="pillar-light" /><span className="pillar-core"><Icon size={22} /></span><span className="pillar-ring" /></span>
    <span className="zone-copy"><small>CHECKPOINT {checkpoint.number}</small><b>{checkpoint.label}</b><i>{checkpoint.short}</i></span>
  </button>
}

function ProjectCard({ project, index, onInspect }) {
  const [imageIndex, setImageIndex] = useState(0)
  const images = project.images || []
  const imageCount = Math.max(images.length, project.fallbackImages?.length || 0)
  const balancedImage = ['1000370959.jpg', '1000310858.png', '1000365484.png', '1000361851.jpg'].includes(images[imageIndex])
  return <article className="kiosk" style={{ '--kiosk-delay': `${index * 65}ms` }} onClick={(event) => {
    if (event.target.closest('button, a')) return
    onInspect(project)
  }}>
    <div className="kiosk-preview">
      <ProjectImage src={images[imageIndex]} fallbackSrc={project.fallbackImages?.[imageIndex]} alt={`${project.title} project preview ${imageIndex + 1}`} label={project.title} className={`kiosk-thumb ${balancedImage ? 'balanced-image' : ''}`} />
      <button className="kiosk-preview-open" type="button" onClick={() => onInspect(project)} aria-label={`Open ${project.title} details`} />
      {imageCount > 1 && <div className="kiosk-gallery-controls">
        <button type="button" onClick={() => setImageIndex((imageIndex + imageCount - 1) % imageCount)} aria-label={`Previous ${project.title} image`}><ChevronLeft size={12} /></button>
        <span>{String(imageIndex + 1).padStart(2, '0')} / {String(imageCount).padStart(2, '0')}</span>
        <button type="button" onClick={() => setImageIndex((imageIndex + 1) % imageCount)} aria-label={`Next ${project.title} image`}><ChevronRight size={12} /></button>
      </div>}
    </div>
    <button className="kiosk-inspect" type="button" onClick={() => onInspect(project)} aria-label={`Open ${project.title} project details`}>
      <span className="kiosk-info"><span className="kiosk-category">{project.category}</span><b>{project.title}</b><span className="kiosk-stack">{(project.tech || []).slice(0, 3).join(' · ')}</span><span className="kiosk-open">OPEN FILE <ChevronRight size={12} /></span></span>
    </button>
    {project.liveUrl && <a className="kiosk-live" href={project.liveUrl} target="_blank" rel="noopener noreferrer">LAUNCH LIVE / STORE <ExternalLink size={11} /></a>}
  </article>
}

function ContentCard({ checkpoint, index, onInteract }) {
  const sectionProjects = index === 3 ? Object.values(ENTERPRISE_PROJECTS) : index === 4 ? Object.values(PERSONAL_PROJECTS) : Object.values(EARLIER_PROJECTS)
  if (index === 0) return <div className="zone-card intro-card">
    <div className="card-kicker"><span className="signal-dot" /> PLAYER DETECTED // ONLINE</div>
    <h1>Jigar Prajapati<span className="cyan">.</span></h1>
    <p className="intro-role">Software Development Engineer <span className="role-separator">/</span> SDE-I</p>
    <p className="intro-summary">I build software that connects <span>people, processes & devices.</span></p>
    <div className="intro-company"><span className="company-pulse" /> CURRENTLY AT <b>Shree Kamdhenu Electronics</b><i>(Akashganga)</i></div>
    <div className="card-actions"><a className="primary-button" href={resumeUrl} download="Jigar-Prajapati-Android-Developer-Resume.pdf">DOWNLOAD RESUME <ArrowDown size={15} /></a><button className="text-button" onClick={() => onInteract(3)}>JUMP TO PROJECTS <ChevronRight size={14} /></button></div>
    <div className="card-footnote">PRESS <kbd>E</kbd> OR <kbd>ENTER</kbd> TO INTERACT <span>///</span> MOVE TO EXPLORE</div>
  </div>
  if (index === 1) return <div className="zone-card career-card">
    <div className="card-kicker"><span className="signal-dot" /> CAREER LOG // 03 ENTRIES</div>
    <h2>Experience <span className="muted">&</span> Education</h2>
    <div className="timeline">
      <article><span className="timeline-icon"><BriefcaseBusiness size={15} /></span><div><div className="timeline-title">Software Development Engineer <b>CURRENT</b></div><div className="timeline-place">Shree Kamdhenu Electronics Pvt Ltd · Akashganga</div><div className="timeline-date">APRIL 2026 — PRESENT</div><p>Building 6 end-to-end systems: web ERPs, Flutter apps for Play & App Store, .NET 8 desktop bridges, and Bluetooth thermal printing.</p></div></article>
      <article><span className="timeline-icon purple"><BriefcaseBusiness size={15} /></span><div><div className="timeline-title">Android Developer</div><div className="timeline-place">Infotronicx Pvt Ltd · Ahmedabad</div><div className="timeline-date">6 MONTHS</div><p>Developed the IAMS native Android app and integrated REST APIs using Retrofit.</p></div></article>
      <article><span className="timeline-icon green"><GraduationCap size={15} /></span><div><div className="timeline-title">Bachelor of Computer Applications</div><div className="timeline-place">C.P & F.H Shah Commerce College · Anand (SPU)</div><div className="timeline-date">2022 — 2025 <b className="cgpa">8.26 CGPA</b></div></div></article>
    </div>
  </div>
  if (index === 2) return <div className="zone-card skills-card">
    <div className="card-kicker"><span className="signal-dot" /> INVENTORY // SKILL TREE UNLOCKED</div><h2>Core <span className="cyan">Loadout</span></h2>
    <p className="zone-subtitle">A cross-platform stack built for shipping end-to-end.</p>
    <div className="skills-grid">{skills.map((skill, i) => <div key={skill} className={`skill-badge skill-${i % 3}`} style={{ '--delay': `${(i % 7) * 55}ms` }}><span />{skill}</div>)}</div>
    <div className="skill-status"><span>21 SKILLS ACQUIRED</span><span>VERSATILE BUILD MODE <i>●</i></span></div>
  </div>
  if (index === 3 || index === 4 || index === 5) return <div className={`zone-card projects-card ${index === 4 ? 'lab-card' : ''}`}>
    <div className="card-kicker"><span className="signal-dot" /> {index === 3 ? 'AKASHGANGA // ENTERPRISE HUB' : index === 4 ? 'CID // CLASSIFIED R&D' : 'PORTFOLIO ARCHIVE // LEGACY BUILDS'}</div>
    <h2>{index === 3 ? <>Enterprise <span className="cyan">Systems</span></> : index === 4 ? <>Personal <span className="purple-text">Lab</span></> : <>Earlier <span className="green-text">Builds</span></>}</h2>
    <p className="zone-subtitle">{index === 3 ? 'Six products. One connected ecosystem.' : index === 4 ? 'Curiosity-driven utilities & side quests.' : 'The early experiments that started it all.'}</p>
    <div className={`kiosk-grid kiosk-${index}`}>{sectionProjects.map((project, i) => <ProjectCard key={project.id} project={project} index={i} onInspect={onInteract} />)}</div>
  </div>
  return <div className="zone-card finish-card">
    <div className="card-kicker"><span className="signal-dot" /> END OF LEVEL // CONNECTION AVAILABLE</div>
    <div className="finish-icon"><span>✦</span></div>
    <h2>Handshake <span className="cyan">Ready.</span></h2>
    <p className="intro-summary">You made it to the end. Have a project, opportunity, or side quest?</p>
    <button className="primary-button" onClick={() => onInteract('contact')}>INITIALIZE CONTACT <ExternalLink size={14} /></button>
    <div className="finish-links"><a href="mailto:hjigar1326@gmail.com">hjigar1326@gmail.com</a><a href="https://github.com/Hjigar" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://linkedin.com/in/jigar-prajapati-857606290" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div>
  </div>
}

export default function GameWorld({ activeIndex, setActiveIndex, onProject, onContact, soundOn, setXp }) {
  const [playerX, setPlayerX] = useState(90)
  const [jumping, setJumping] = useState(false)
  const [jumpHeight, setJumpHeight] = useState(0)
  const [cameraX, setCameraX] = useState(0)
  const [landingPulse, setLandingPulse] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const keys = useRef(new Set())
  const xRef = useRef(90)
  const velocityX = useRef(0)
  const velocityY = useRef(0)
  const heightRef = useRef(0)
  const grounded = useRef(true)
  const jumpSpent = useRef(false)
  const jumpBufferUntil = useRef(0)
  const lastGroundedAt = useRef(performance.now())
  const cameraRef = useRef(0)
  const cameraXRef = useRef(0)
  const landingTimer = useRef(null)
  const discovered = useRef(new Set())
  const pickedCoins = useRef(new Set())
  const sounds = useRef(null)
  const soundEnabled = useRef(soundOn)
  soundEnabled.current = soundOn

  useEffect(() => {
    let frame
    let last = performance.now()
    const loop = (now) => {
      const delta = Math.min((now - last) / 16.67, 2)
      last = now
      const direction = Number(keys.current.has('right')) - Number(keys.current.has('left'))
      if (direction) {
        velocityX.current += direction * 0.9 * delta
        velocityX.current = Math.max(-6.5, Math.min(6.5, velocityX.current))
      } else {
        velocityX.current *= Math.pow(0.78, delta)
        if (Math.abs(velocityX.current) < 0.08) velocityX.current = 0
      }

      if (velocityX.current) {
        xRef.current = Math.max(50, Math.min(worldWidth - 180, xRef.current + velocityX.current * delta))
        if (xRef.current === 50 || xRef.current === worldWidth - 180) velocityX.current = 0
        setPlayerX(xRef.current)
      }

      if (heightRef.current > 0 || velocityY.current > 0) {
        heightRef.current += velocityY.current * delta
        velocityY.current -= 0.62 * delta
        if (heightRef.current <= 0) {
          heightRef.current = 0
          velocityY.current = 0
          grounded.current = true
          jumpSpent.current = false
          lastGroundedAt.current = now
          setJumpHeight(0)
          setJumping(false)
          setLandingPulse(true)
          clearTimeout(landingTimer.current)
          landingTimer.current = setTimeout(() => setLandingPulse(false), 170)
          if (jumpBufferUntil.current > now) jump()
        } else {
          setJumpHeight(heightRef.current)
        }
      } else {
        grounded.current = true
        lastGroundedAt.current = now
      }

      const cameraTarget = Math.max(0, Math.min(worldWidth - window.innerWidth, xRef.current - window.innerWidth * 0.39))
      cameraRef.current += (cameraTarget - cameraRef.current) * (1 - Math.pow(0.78, delta))
      if (Math.abs(cameraRef.current - cameraTarget) < 0.2) cameraRef.current = cameraTarget
      if (Math.abs(cameraRef.current - cameraXRef.current) > 0.35) {
        cameraXRef.current = cameraRef.current
        setCameraX(cameraRef.current)
      }
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(landingTimer.current)
    }
  }, [])

  useEffect(() => {
    const next = Math.min(6, Math.floor(playerX / segmentWidth))
    setActiveIndex(next)
    for (let i = 0; i <= next; i += 1) {
      if (!discovered.current.has(i)) {
        discovered.current.add(i)
        setXp((value) => Math.min(100, value + 10))
      }
    }
    ;[560, 1460, 2360, 3260, 4160, 5060, 5960].forEach((coinX, index) => {
      if (Math.abs(playerX - coinX) < 42 && !pickedCoins.current.has(index)) {
        pickedCoins.current.add(index)
        setXp((value) => Math.min(100, value + 5))
        playTone(1040)
      }
    })
  }, [playerX, setActiveIndex, setXp, soundOn])

  useEffect(() => {
    if (Math.min(6, Math.floor(xRef.current / segmentWidth)) === activeIndex) return
    resetMotion()
    xRef.current = activeIndex * segmentWidth + 95
    setPlayerX(xRef.current)
  }, [activeIndex])

  useEffect(() => {
    const keyDown = (event) => {
      const key = event.key.toLowerCase()
      if (['arrowleft', 'arrowright', 'arrowup', ' '].includes(key)) event.preventDefault()
      if (key === 'arrowright' || key === 'd') keys.current.add('right')
      if (key === 'arrowleft' || key === 'a') keys.current.add('left')
      if ((key === 'arrowup' || key === 'w' || key === ' ') && !event.repeat) jump()
      if (key === 'e' || key === 'enter') interact()
      if (key === 'escape') setInteracting(false)
    }
    const keyUp = (event) => {
      const key = event.key.toLowerCase()
      if (key === 'arrowright' || key === 'd') keys.current.delete('right')
      if (key === 'arrowleft' || key === 'a') keys.current.delete('left')
    }
    window.addEventListener('keydown', keyDown)
    window.addEventListener('keyup', keyUp)
    window.addEventListener('blur', cancelMovement)
    return () => {
      window.removeEventListener('keydown', keyDown)
      window.removeEventListener('keyup', keyUp)
      window.removeEventListener('blur', cancelMovement)
    }
  }, [activeIndex, jumping, onContact, onProject])

  useEffect(() => {
    if (!soundOn) return
    sounds.current = new AudioContext()
    return () => sounds.current?.close()
  }, [soundOn])

  function playTone(frequency = 520) {
    if (!soundEnabled.current || !sounds.current) return
    const oscillator = sounds.current.createOscillator()
    const gain = sounds.current.createGain()
    oscillator.frequency.value = frequency
    oscillator.type = 'sine'
    gain.gain.setValueAtTime(0.035, sounds.current.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, sounds.current.currentTime + 0.11)
    oscillator.connect(gain); gain.connect(sounds.current.destination)
    oscillator.start(); oscillator.stop(sounds.current.currentTime + 0.12)
  }
  function jump() {
    const now = performance.now()
    const coyoteAvailable = !jumpSpent.current && now - lastGroundedAt.current <= 120
    if ((grounded.current || coyoteAvailable) && !jumpSpent.current) {
      grounded.current = false
      jumpSpent.current = true
      jumpBufferUntil.current = 0
      velocityY.current = 12.2
      setJumping(true)
      playTone(680)
      return
    }
    if (jumping) jumpBufferUntil.current = now + 130
  }
  function cancelMovement() {
    keys.current.clear()
    velocityX.current = 0
  }
  function interact(target) {
    playTone(880)
    if (target !== undefined) {
      if (typeof target === 'number') {
        resetMotion()
        setActiveIndex(target)
        xRef.current = target * segmentWidth + 100
        setPlayerX(xRef.current)
      } else if (target === 'contact' || target === 6) onContact()
      else onProject(target)
      return
    }
    const checkpoint = checkpoints[activeIndex]
    if (checkpoint.id === 'contact') onContact()
    else setInteracting(true)
  }
  function travel(index) {
    resetMotion()
    xRef.current = index * segmentWidth + 95
    setPlayerX(xRef.current)
    setActiveIndex(index)
    setInteracting(false)
    playTone(740)
  }
  function resetMotion() {
    velocityX.current = 0
    velocityY.current = 0
    heightRef.current = 0
    grounded.current = true
    jumpSpent.current = false
    jumpBufferUntil.current = 0
    setJumpHeight(0)
    setJumping(false)
  }
  const viewCheckpoint = checkpoints[activeIndex]
  const townLayers = Array.from({ length: 16 }, (_, i) => ({ left: `${i * 6.6}%`, height: 75 + (i * 37 % 165), width: 3.2 + (i * 13 % 3) }))

  return <main className={`game-shell ${landingPulse ? 'landing-shake' : ''}`} id="top" onWheel={(event) => {
    event.preventDefault()
    const distance = event.deltaX || event.deltaY
    const next = Math.max(50, Math.min(worldWidth - 180, xRef.current + distance * 1.15))
    velocityX.current = 0
    xRef.current = next
    setPlayerX(next)
  }}>
    <div className="skyline skyline-back">{townLayers.map((building, i) => <span key={i} style={{ left: building.left, height: `${building.height}px`, width: `${building.width}%`, '--building-index': i }} />)}</div>
    <div className="skyline skyline-front">{townLayers.slice().reverse().map((building, i) => <span key={i} style={{ left: `${i * 6.5 + 2}%`, height: `${building.height * .63}px`, width: `${building.width * 1.15}%` }} />)}</div>
    <div className="stars">{Array.from({ length: 55 }, (_, i) => <i key={i} style={{ left: `${(i * 83) % 100}%`, top: `${(i * 47) % 67}%`, animationDelay: `${(i % 9) * -.5}s` }} />)}</div>
    <div className="horizon-glow" />
    <div className="world-viewport">
      <div className="world-canvas" style={{ width: worldWidth, transform: `translate3d(${-cameraX}px, 0, 0)` }}>
        <div className="world-beams">{checkpoints.map((checkpoint, i) => <span key={i} className={`beam beam-${checkpoint.color}`} style={{ left: `${i * segmentWidth + segmentWidth / 2}px` }} />)}</div>
        <div className="world-ground" />
        <div className="road"><div className="road-line" /><div className="road-dashes">{Array.from({ length: 36 }, (_, i) => <i key={i} />)}</div></div>
        {checkpoints.map((checkpoint, index) => <div className={`world-zone zone-area-${checkpoint.color}`} key={checkpoint.id} style={{ left: index * segmentWidth, width: segmentWidth }}>
          <div className="zone-content"><ContentCard checkpoint={checkpoint} index={index} onInteract={(item) => interact(item)} /></div>
          <ZoneMarker checkpoint={checkpoint} index={index} active={activeIndex === index} onInteract={() => travel(index)} />
          {npcReactions[index] && Math.abs(playerX - (index * segmentWidth + segmentWidth / 2)) < 330 && <div className={`npc-bubble zone-${checkpoint.color}`} role="status" aria-live="polite" style={{ left: segmentWidth / 2 }}>
            <span className="npc-orb">✦</span><span className="npc-dialogue"><small>{npcReactions[index].label}</small><b>{npcReactions[index].message}</b></span>
          </div>}
        </div>)}
        <div className={`player-sprite ${jumping ? 'is-jumping' : ''} ${keys.current.size ? 'is-moving' : ''}`} style={{ left: playerX, '--jump-height': `${jumpHeight}px` }}>
          <span className="player-trail" /><span className="player-shadow" /><span className="sprite-aura" /><span className="sprite-body"><span className="sprite-head" /><span className="sprite-torso" /><span className="sprite-leg leg-a" /><span className="sprite-leg leg-b" /><span className="sprite-pack" /></span>
        </div>
        <div className="finish-gate" style={{ left: worldWidth - 75 }}><span>LEVEL COMPLETE</span><i /><b>✦</b></div>
        <div className="road-coins">{[560, 1460, 2360, 3260, 4160, 5060, 5960].map((x, index) => <span className={pickedCoins.current.has(index) ? 'coin-collected' : ''} key={x} style={{ left: x }}>✦</span>)}</div>
      </div>
    </div>
    <div className="mobile-controls" aria-label="Touch controls">
      <button onTouchStart={(e) => { e.preventDefault(); keys.current.add('left') }} onTouchEnd={() => keys.current.delete('left')} onTouchCancel={() => keys.current.delete('left')} onMouseDown={() => keys.current.add('left')} onMouseUp={() => keys.current.delete('left')} onMouseLeave={() => keys.current.delete('left')} aria-label="Move left"><ArrowLeft /></button>
      <button onTouchStart={(e) => { e.preventDefault(); keys.current.add('right') }} onTouchEnd={() => keys.current.delete('right')} onTouchCancel={() => keys.current.delete('right')} onMouseDown={() => keys.current.add('right')} onMouseUp={() => keys.current.delete('right')} onMouseLeave={() => keys.current.delete('right')} aria-label="Move right"><ArrowRight /></button>
      <button onClick={jump} aria-label="Jump"><ArrowUp /></button>
      <button className="mobile-interact" onClick={() => interact()} aria-label="Open checkpoint"><Sparkles /><span>OPEN</span></button>
    </div>
    {interacting && <div className="checkpoint-overlay" role="dialog" aria-modal="true" aria-labelledby="checkpoint-title">
      <button className="checkpoint-dismiss" onClick={() => setInteracting(false)} aria-label="Close checkpoint"><X /></button>
      <div className="checkpoint-panel"><div className="card-kicker"><span className="signal-dot" /> CHECKPOINT {viewCheckpoint.number} // DATA UNLOCKED</div><h2 id="checkpoint-title">{viewCheckpoint.title}</h2><p>{viewCheckpoint.description}</p><button className="primary-button" onClick={() => setInteracting(false)}>RESUME EXPLORATION <ChevronRight size={14} /></button></div>
    </div>}
    <div className="level-progress"><span style={{ width: `${Math.min(100, (playerX / (worldWidth - 170)) * 100)}%` }} /></div>
  </main>
}
