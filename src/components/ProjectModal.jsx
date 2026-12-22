import { useEffect, useState } from 'react'
import { CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, Image as ImageIcon, Layers3, X } from 'lucide-react'
import ProjectImage from './ProjectImage'

export default function ProjectModal({ project, onClose }) {
  const [imageIndex, setImageIndex] = useState(0)
  useEffect(() => setImageIndex(0), [project?.id])
  if (!project) return null

  const images = project.images || []
  const caseStyle = ['bmc', 'scale'].includes(project.id) ? 'enterprise' : ['cheerdhaad', 'gadbad'].includes(project.id) ? 'classified' : 'standard'
  const featureLabel = project.deliverables ? 'KEY DELIVERABLES' : 'KEY FEATURES & HIGHLIGHTS'
  const features = project.deliverables || project.highlights || []
  const changeImage = (index) => setImageIndex((index + images.length) % images.length)

  return (
    <div className="modal-backdrop case-file-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className={`modal project-modal case-file-modal case-${caseStyle}`} data-case={caseStyle} role="dialog" aria-modal="true" aria-labelledby="project-title">
        <div className="casefile-chrome">
          <div className="casefile-window-dots"><i /><i /><i /></div>
          <span>{project.category} // CASE FILE · {project.id.toUpperCase()}</span>
          <b>SECURE READ ONLY</b>
        </div>
        <button className="modal-close" onClick={onClose} aria-label="Close project details"><X size={19} /></button>

        <div className="case-file-body">
          <section className="case-media-column" aria-label="Project media">
            {images.length > 0 ? <>
              <div className="case-media-stage">
                <ProjectImage
                  src={images[imageIndex]}
                  fallbackSrc={project.fallbackImages?.[imageIndex]}
                  alt={`${project.title} screenshot ${imageIndex + 1}`}
                  label={project.title}
                  className="case-media-image"
                />
                <div className="media-stage-label"><span>VISUAL EVIDENCE</span><span>{project.platform}</span></div>
                {images.length > 1 && <>
                  <button className="case-carousel-arrow previous" onClick={() => changeImage(imageIndex - 1)} aria-label="Previous screenshot"><ChevronLeft /></button>
                  <button className="case-carousel-arrow next" onClick={() => changeImage(imageIndex + 1)} aria-label="Next screenshot"><ChevronRight /></button>
                  <span className="case-image-counter">{String(imageIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
                </>}
              </div>
              {images.length > 1 && <div className="case-thumbnails" aria-label="Select screenshot">
                {images.map((image, index) => <button key={image} className={index === imageIndex ? 'selected' : ''} onClick={() => setImageIndex(index)} aria-label={`Show screenshot ${index + 1}`}>
                  <ProjectImage src={image} fallbackSrc={project.fallbackImages?.[index]} alt="" label={`${index + 1}`} className="case-thumbnail-image" />
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </button>)}
              </div>}
            </> : <div className="blueprint-card">
              <div className="blueprint-grid" />
              <span className="blueprint-eyebrow"><ImageIcon size={13} /> TECHNICAL BLUEPRINT // NO GALLERY MEDIA</span>
              <div className="blueprint-symbol"><Layers3 size={30} /></div>
              <h3>{project.title}</h3>
              <p>{project.platform}</p>
              <div className="blueprint-flow"><i /><span /><i /><span /><i /></div>
              <small>PROJECT DOSSIER AVAILABLE · MEDIA NOT ATTACHED</small>
            </div>}
          </section>

          <article className="case-dossier">
            <div className="modal-kicker"><span className="signal-dot" /> PROJECT DOSSIER // {project.timeline}</div>
            <div className="dossier-title-row">
              <div><span className="category-badge">{project.category}</span><h2 id="project-title">{project.title}</h2></div>
              <span className={`status-pill ${project.status?.toLowerCase().includes('live') ? 'is-live' : ''}`}><i />{project.status}</span>
            </div>

            <div className="dossier-metadata">
              <div><small>TIMELINE</small><b>{project.timeline}</b></div>
              <div><small>PLATFORM</small><b>{project.platform}</b></div>
            </div>
            {project.organization && <div className="dossier-organization"><small>ORGANIZATION</small><b>{project.organization}</b></div>}

            <section className="dossier-section">
              <h3>OVERVIEW</h3>
              <p>{project.summary}</p>
            </section>

            {project.subsystems?.length > 0 && <section className="dossier-section">
              <h3>SUB-SYSTEM BREAKDOWN</h3>
              <div className="subsystem-list">{project.subsystems.map((subsystem) => <div className="subsystem-item" key={subsystem.title}>
                <span><Layers3 size={14} /></span><div><b>{subsystem.title}</b><p>{subsystem.detail}</p></div>
              </div>)}</div>
            </section>}

            <section className="dossier-section">
              <h3>TECHNICAL LOADOUT</h3>
              <div className="dossier-stack">{(project.tech || []).map((item) => <span className="tech-tag" key={item}>{item}</span>)}</div>
            </section>

            <section className="dossier-section">
              <h3>{featureLabel}</h3>
              {features.length > 0 ? <ul className="dossier-highlights">{features.map((feature) => <li key={feature}><CheckCircle2 size={14} />{feature}</li>)}</ul> : <p>{project.summary}</p>}
            </section>

            <div className="dossier-actions">
              {project.liveUrl && <a className="live-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">LAUNCH LIVE / STORE <ExternalLink size={14} /></a>}
              <button className="close-dossier-button" onClick={onClose}>CLOSE <kbd>ESC</kbd><X size={14} /></button>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}
