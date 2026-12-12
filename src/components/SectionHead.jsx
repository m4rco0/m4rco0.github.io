export default function SectionHead({ index, title, meta }) {
  return (
    <header className="sec-head" data-reveal>
      <div className="sec-head__left">
        <span className="sec-head__no">{index} /</span>
        <h2>{title}</h2>
      </div>
      <p className="sec-head__meta">{meta}</p>
    </header>
  )
}
