import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import IcClose from '../../assets/icons/ic-close.svg?react'
import IcChevron from '../../assets/icons/ic-chevron-left.svg?react'
import './Lightbox.css'

const SWIPE_DISTANCE = 48 // px a horizontal drag has to cover to count as a swipe
const SNAP_FALLBACK_MS = 600 // longer than the slide transition (0.35s), in case `transitionend` never fires

const mod = (n, len) => ((n % len) + len) % len

// Full-screen photo viewer. One photo in focus, a thumbnail strip below, and the photos loop:
// "next" on the last photo slides in the first one, "previous" on the first slides in the last.
// `images` is [{ src, alt }]; the viewer opens on `startIndex`. Mounted only while `open`.
// `onClose(viaKeyboard)` tells the parent how the viewer was closed.
export default function Lightbox({ images, startIndex, open, onClose }) {
  if (!open) return null
  // Rendered into <body> so the note's prose styles and the page container never reach the viewer.
  return createPortal(<Viewer images={images} startIndex={startIndex} onClose={onClose} />, document.body)
}

// Built on the native <dialog>: focus trap and Esc come for free.
function Viewer({ images, startIndex, onClose }) {
  const len = images.length
  const ref = useRef(null)
  const activeThumb = useRef(null)
  const touchStart = useRef(null)
  const snapTimer = useRef(null)
  const lastInput = useRef('pointer') // how the viewer was last operated: decides if focus goes back with a ring

  // `v` is the position on the strip. It is 0..len-1 for a real photo, and -1 or `len` while the
  // strip is sliding onto the copy of the last / first photo that sits at its ends.
  const [v, setV] = useState(startIndex)
  const [snapping, setSnapping] = useState(false) // true for the frame in which the strip is moved without easing
  const [drag, setDrag] = useState(null) // px the finger has dragged the strip; null when no finger is down
  const index = mod(v, len)
  const inTransit = v < 0 || v >= len

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    dialog.focus() // not the close button: no focus ring on open, Tab still reaches every control
    return () => clearTimeout(snapTimer.current)
  }, [])

  // Keep the active thumbnail visible when the strip scrolls (many photos, narrow screens).
  useEffect(() => {
    activeThumb.current?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [index])

  // The slide onto a copy has finished: put the strip on the real photo, without easing.
  function snap() {
    clearTimeout(snapTimer.current)
    setSnapping(true)
    setV((current) => mod(current, len))
    requestAnimationFrame(() => requestAnimationFrame(() => setSnapping(false)))
  }

  function go(target) {
    if (inTransit) return
    if (target >= 0 && target < len) {
      setV(target)
      return
    }
    // Past either end: slide onto the copy, then snap back to the real photo.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setV(mod(target, len))
      return
    }
    setV(target)
    snapTimer.current = setTimeout(snap, SNAP_FALLBACK_MS)
  }

  function onKeyDown(e) {
    lastInput.current = 'keyboard'
    if (e.key === 'ArrowLeft') go(v - 1)
    else if (e.key === 'ArrowRight') go(v + 1)
  }

  function onTransitionEnd(e) {
    if (e.target === e.currentTarget && e.propertyName === 'transform' && inTransit) snap()
  }

  function onTouchStart(e) {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }

  // The strip follows the finger.
  function onTouchMove(e) {
    const start = touchStart.current
    if (!start || inTransit) return
    const dx = e.touches[0].clientX - start.x
    const dy = e.touches[0].clientY - start.y
    if (drag === null && Math.abs(dy) > Math.abs(dx)) return // a vertical gesture, not a swipe
    setDrag(dx)
  }

  function onTouchEnd(e) {
    const start = touchStart.current
    touchStart.current = null
    if (!start) return
    const dx = e.changedTouches[0].clientX - start.x
    setDrag(null)
    if (Math.abs(dx) >= SWIPE_DISTANCE) go(v + (dx < 0 ? 1 : -1))
  }

  // Real photos, with a copy of the last one in front and of the first one behind
  const slides = [
    { img: images[len - 1], copy: true, key: 'copy-last' },
    ...images.map((img, n) => ({ img, copy: false, key: img.src, n })),
    { img: images[0], copy: true, key: 'copy-first' },
  ]

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Photo viewer"
      tabIndex={-1}
      onClose={() => onClose(lastInput.current === 'keyboard')}
      onKeyDown={onKeyDown}
      onPointerDown={() => { lastInput.current = 'pointer' }}
    >
      <button
        type="button"
        className="lightbox__btn lightbox__close"
        onClick={() => onClose(lastInput.current === 'keyboard')}
        aria-label="Close"
      >
        <IcClose aria-hidden="true" />
      </button>

      <div
        className="lightbox__stage"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
      >
        <div
          className={`lightbox__track${drag !== null || snapping ? ' lightbox__track--instant' : ''}`}
          style={{ '--pos': v + 1, '--drag': `${drag ?? 0}px` }} // +1: the copy of the last photo comes first
          onTransitionEnd={onTransitionEnd}
        >
          {slides.map(({ img, copy, key, n }) => (
            <div key={key} className="lightbox__slide" aria-hidden={!copy && n === index ? undefined : 'true'}>
              <img className="lightbox__photo" src={img.src} alt={copy ? '' : img.alt} draggable="false" />
            </div>
          ))}
        </div>

        <button
          type="button"
          className="lightbox__btn lightbox__nav lightbox__nav--prev"
          onClick={() => go(v - 1)}
          aria-label="Previous photo"
        >
          <IcChevron aria-hidden="true" />
        </button>

        <button
          type="button"
          className="lightbox__btn lightbox__nav lightbox__nav--next"
          onClick={() => go(v + 1)}
          aria-label="Next photo"
        >
          <IcChevron aria-hidden="true" />
        </button>
      </div>

      <p className="lightbox__sr" aria-live="polite">{`Photo ${index + 1} of ${len}`}</p>

      <ul className="lightbox__thumbs">
        {images.map((img, n) => (
          <li key={img.src}>
            <button
              type="button"
              ref={n === index ? activeThumb : null}
              className="lightbox__thumb"
              onClick={() => go(n)}
              aria-label={`Show photo ${n + 1} of ${len}`}
              aria-current={n === index ? 'true' : undefined}
            >
              <img src={img.src} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
    </dialog>
  )
}
