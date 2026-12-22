import { useState } from 'react'
import { Github, Linkedin, Mail, Phone, Send, X } from 'lucide-react'

export default function ContactModal({ onClose }) {
  const [state, setState] = useState('idle')
  const [error, setError] = useState('')
  async function submit(event) {
    event.preventDefault()
    setState('sending')
    setError('')
    const form = event.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', '8a9b183f-abbe-4d4d-afb8-f338b0e32b6d')
    formData.append('subject', 'Portfolio handshake from ' + formData.get('name'))
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error(result.message || 'Message could not be delivered.')
      setState('sent')
      form.reset()
    } catch (submitError) {
      setError(submitError.message)
      setState('idle')
    }
  }
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-title">
        <button className="modal-close" onClick={onClose} aria-label="Close contact"><X size={19} /></button>
        <div className="modal-kicker"><span className="signal-dot" /> SECURE CHANNEL // OPEN</div>
        <h2 id="contact-title">Let’s build something.</h2>
        <p className="modal-description">The handshake is ready. Send a message or connect directly.</p>
        <div className="contact-links">
          <a href="mailto:hjigar1326@gmail.com"><Mail size={15} /> hjigar1326@gmail.com</a>
          <a href="https://github.com/Hjigar" target="_blank" rel="noreferrer"><Github size={15} /> GitHub <span>↗</span></a>
          <a href="https://linkedin.com/in/jigar-prajapati-857606290" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn <span>↗</span></a>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <label>Your name<input name="name" required maxLength="120" placeholder="How should I address you?" /></label>
          <label>Email address<input name="email" type="email" required maxLength="180" placeholder="you@company.com" /></label>
          <label>Message<textarea name="message" required maxLength="2000" rows="3" placeholder="Tell me what you're thinking..." /></label>
          <button className="primary-button submit-button" disabled={state === 'sending'}>{state === 'sending' ? 'TRANSMITTING...' : state === 'sent' ? 'MESSAGE SENT ✓' : 'SEND HANDSHAKE'} <Send size={14} /></button>
          {state === 'sent' && <p className="form-success">Handshake received. Thanks for reaching out!</p>}
          {error && <p className="form-error">{error}</p>}
        </form>
      </section>
    </div>
  )
}
