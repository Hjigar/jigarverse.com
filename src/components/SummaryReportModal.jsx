import { FileText, X } from 'lucide-react'
import { summaryReport } from '../data/portfolioData'

export default function SummaryReportModal({ onClose }) {
  return (
    <div className="modal-backdrop summary-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="summary-drawer" role="dialog" aria-modal="true" aria-labelledby="summary-title">
        <div className="casefile-chrome">
          <div className="casefile-window-dots"><i /><i /><i /></div>
          <span>PERSONNEL ARCHIVE // SUMMARY REPORT</span>
          <b>APR–DEC 2026</b>
        </div>
        <button className="modal-close" onClick={onClose} aria-label="Close summary report"><X size={19} /></button>
        <div className="summary-heading">
          <span className="category-badge">ENGINEERING REPORT // 2026</span>
          <h2 id="summary-title">Project & Development Summary</h2>
          <p>Jigar Prajapati <i>·</i> Software Development Engineer <i>·</i> Akashganga</p>
        </div>

        <section className="summary-section">
          <h3><FileText size={15} /> EXECUTIVE SUMMARY</h3>
          <p>{summaryReport.executiveSummary}</p>
        </section>

        <section className="summary-section">
          <h3><FileText size={15} /> CORE TECHNICAL COMPETENCIES</h3>
          <div className="competency-grid">{summaryReport.competencies.map((group) => <article className="competency-card" key={group.title}>
            <h4>{group.title}</h4>
            <div className="dossier-stack">{group.items.map((item) => <span className="tech-tag" key={item}>{item}</span>)}</div>
          </article>)}</div>
        </section>

        <section className="summary-section">
          <h3><FileText size={15} /> KEY SKILLS & INNOVATION AREAS</h3>
          <div className="innovation-list">{summaryReport.innovationAreas.map((area) => <article key={area.title}>
            <span className="signal-dot" /><div><h4>{area.title}</h4><p>{area.detail}</p></div>
          </article>)}</div>
        </section>

        <button className="close-dossier-button summary-close" onClick={onClose}>CLOSE REPORT <kbd>ESC</kbd><X size={14} /></button>
      </aside>
    </div>
  )
}
