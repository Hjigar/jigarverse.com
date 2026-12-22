import { useState } from 'react'
import { ArrowDown, ArrowUpRight, FileText, Volume2, VolumeX, Zap } from 'lucide-react'

export default function Hud({ activeIndex, setActiveIndex, xp, soundOn, setSoundOn, avatarUrl, onSummary }) {
  const [avatarFailed, setAvatarFailed] = useState(false)
  return (
    <>
      <header className="hud-top">
        <a className="brand-mark" href="#top" aria-label="Jigar portfolio home"><span className="brand-icon">J<span>.</span></span><span className="brand-copy">PLAYER PROFILE<small>BUILD 2026.01</small></span></a>
        <nav className="minimap" aria-label="Checkpoint navigation">
          <div className="map-label"><span>WORLD MAP</span><span>{String(activeIndex + 1).padStart(2, '0')} / 07</span></div>
          <div className="map-track">
            {Array.from({ length: 7 }, (_, index) => (
              <button key={index} aria-label={`Travel to ${['Spawn Zone', 'Experience Tower', 'Core Tech Stack', 'Enterprise Hub', 'CID R&D Lab', 'Earlier Archive', 'Handshake Gate'][index]}`} className={`map-node ${index === activeIndex ? 'current' : ''} ${index < activeIndex ? 'visited' : ''}`} onClick={() => setActiveIndex(index)}><span /></button>
            ))}
          </div>
        </nav>
        <div className="hud-tools">
          <button className="icon-button summary-toggle" aria-label="Open summary report" onClick={onSummary}><FileText size={16} /><span>REPORT</span></button>
          <div className="xp-chip"><Zap size={14} fill="currentColor" /><span>XP</span><strong>{xp}<i>/100</i></strong></div>
          <button className="icon-button sound-toggle" aria-label={soundOn ? 'Mute sound' : 'Enable sound'} onClick={() => setSoundOn(!soundOn)}>{soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}</button>
        </div>
      </header>
      {/* <aside className="player-card">
        <div className="avatar-frame">
          {!avatarFailed && <img src={avatarUrl} alt="Jigar Prajapati" onError={() => setAvatarFailed(true)} />}
          {avatarFailed && <span className="avatar-fallback">JP</span>}
          <span className="avatar-scan" />
        </div>
        <div className="player-name">JIGAR PRAJAPATI</div>
        <div className="player-role">SOFTWARE ENGINEER</div>
        <div className="player-status"><i /> ONLINE · INDIA</div>
      </aside> */}
      <div className="scroll-hint"><ArrowDown size={13} /> SCROLL OR MOVE TO EXPLORE <ArrowUpRight size={12} /></div>
    </>
  )
}
