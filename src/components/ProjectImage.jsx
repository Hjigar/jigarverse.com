import { useState } from 'react'
import { Image as ImageIcon } from 'lucide-react'
import { resolveAsset } from '../data/portfolioData'

export default function ProjectImage({ src, fallbackSrc, alt, label, className = '' }) {
  const [failedSources, setFailedSources] = useState([])
  const imageSrc = [src, fallbackSrc].find((candidate) => candidate && !failedSources.includes(candidate))
  const failed = !imageSrc
  function handleError() {
    setFailedSources((current) => current.includes(imageSrc) ? current : [...current, imageSrc])
  }
  return (
    <div className={`project-asset ${className} ${failed ? 'is-fallback' : ''}`}>
      {failed ? <div className="asset-fallback">
        <ImageIcon size={20} aria-hidden="true" />
        <span><b>{label}</b><small>IMAGE FILE UNAVAILABLE</small></span>
      </div> : <img src={resolveAsset(imageSrc)} alt={alt} loading="lazy" decoding="async" onError={handleError} />}
    </div>
  )
}

