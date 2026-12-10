import IconArrowRight from '../../assets/icons/ic-arrow-right.svg?react'
import './QaryzCard.css'

// Lines of the "typing" animation; their widths and timings live in the CSS.
const LINE_COUNT = 9

function Lines({ className }) {
  return (
    <div className={className}>
      {Array.from({ length: LINE_COUNT }, (_, i) => (
        <span key={i} className="qaryz-card__line" />
      ))}
    </div>
  )
}

// Home card for the Qaryz case (work in progress). Static: rendered at build
// time, no client JS. Leads to the project's notes feed.
// The work-in-progress animation is plain CSS, recreated from the Figma
// motion tracks, so the card needs no animation library.
export default function QaryzCard() {
  return (
    <a className="qaryz-card" href="/notes/qaryz">
      <div className="qaryz-card__wip" aria-hidden="true">
        <div className="qaryz-card__wip-scroll">
          <Lines className="qaryz-card__lines qaryz-card__lines--prev" />
          <Lines className="qaryz-card__lines" />
        </div>
      </div>

      <p className="qaryz-card__title">Qaryz</p>
      <span className="qaryz-card__tag">work in progress</span>
      <p className="qaryz-card__text">
        A mobile debt book that replaces the paper ledger <br className="qaryz-card__br" />
        at the counter for small businesses
      </p>

      <span className="qaryz-card__cta">
        See project notes
        <IconArrowRight className="qaryz-card__cta-icon" aria-hidden="true" />
      </span>
    </a>
  )
}
