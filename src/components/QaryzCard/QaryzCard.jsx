import IconArrowRight from '../../assets/icons/ic-arrow-right.svg?react'
import './QaryzCard.css'

// Centerline of the Figma "noodling" vector (420×19.54, 2px stroke).
// Kept as a stroke, not the exported outline, so it can be drawn in.
const NOODLE_PATH =
  'M0 19.452C8.339 10.089 29.084-6.391 45.345 2.598C51.6 5.866 51.368 12.368 45.345 15.876C39.323 19.385 22.204 23.844 39.091 10.769C55.978-2.305 77.4 0.555 86 3.619C93.675 6.354 100.199 13.452 107.874 13.452C112.862 13.452 119.386 11.488 124.375 8.093C134.028 1.524 146.271-3.155 156.679 2.598C162.933 5.866 162.702 12.368 156.679 15.876C150.656 19.385 133.537 23.844 150.424 10.769C167.312-2.305 188.733 0.555 197.333 3.619C205.008 6.354 211.532 13.452 219.207 13.452C224.196 13.452 230.72 11.488 235.708 8.093C245.361 1.524 257.605-3.155 268.012 2.598C274.267 5.866 274.035 12.368 268.012 15.876C261.989 19.385 244.87 23.844 261.758 10.769C278.645-2.305 300.067 0.555 308.667 3.619C316.342 6.354 322.865 13.452 330.54 13.452C335.529 13.452 342.053 11.488 347.042 8.093C356.694 1.524 368.938-3.155 379.345 2.598C385.6 5.866 385.368 12.368 379.345 15.876C373.323 19.385 356.204 23.844 373.091 10.769C389.978-2.305 411.4 0.555 420 3.619'

// Home card for the Qaryz case (work in progress). Static: rendered at build
// time, no client JS. Leads to the project's notes feed.
// The work-in-progress animation (a wavy line drawing itself) is plain CSS,
// recreated from the Figma motion track.
export default function QaryzCard() {
  return (
    <a className="qaryz-card" href="/notes/qaryz">
      <svg
        className="qaryz-card__noodle"
        viewBox="0 -1 420 21.544"
        fill="none"
        aria-hidden="true"
      >
        <path d={NOODLE_PATH} pathLength="1" />
      </svg>

      <div className="qaryz-card__head">
        <p className="qaryz-card__text">
          <span className="qaryz-card__name">Qaryz:</span>{' '}
          <em className="qaryz-card__accent">Crafting</em> a debt book as simple as pen and paper
        </p>
        <span className="qaryz-card__tag">work in progress</span>
      </div>

      <span className="qaryz-card__cta">
        See project notes
        <IconArrowRight className="qaryz-card__cta-icon" aria-hidden="true" />
      </span>
    </a>
  )
}
