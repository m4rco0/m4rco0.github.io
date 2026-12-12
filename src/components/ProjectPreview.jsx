import rebellionBanner from '../assets/projects/rebellion-banner.webp'
import simpleScan from '../assets/projects/simple-scan.png'

const previews = {
  scan: {
    src: simpleScan,
    label: 'simplescan / terminal',
    position: 'left center',
    width: 936,
    height: 309,
  },
  rebellion: {
    src: rebellionBanner,
    label: 'rebellion / recon',
    position: 'center center',
    width: 1200,
    height: 675,
  },
}

export default function ProjectPreview({ type }) {
  const preview = previews[type]
  if (!preview) return null

  return (
    <div className={`preview preview--image preview--${type}`} aria-hidden="true">
      <div className="preview__bar">
        <span className="preview__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="preview__url">{preview.label}</span>
      </div>
      <div className="preview__screen">
        <img
          className="preview__img"
          src={preview.src}
          alt=""
          width={preview.width}
          height={preview.height}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: preview.position }}
        />
      </div>
    </div>
  )
}
