import { useEffect, useRef, useState } from 'react'
import Lightbox from '../Lightbox/Lightbox'

// A post's row of photos (2+ images in one paragraph). Each photo opens the viewer at that
// photo. Row styles live in NotesPage.css (`notes-page__gallery`).
export default function PhotoRow({ images }) {
  const [startIndex, setStartIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const opener = useRef(null)
  const restoreFocus = useRef(false)

  function show(n, button) {
    opener.current = button
    setStartIndex(n)
    setOpen(true)
  }

  // Closed from the keyboard: focus goes back to the photo that opened the viewer.
  // Closed with a mouse or a tap: nothing is focused, so no browser focus ring is left behind.
  function close(viaKeyboard) {
    restoreFocus.current = viaKeyboard
    setOpen(false)
  }

  // Only after the viewer is gone: while the modal is open, the page behind it can't take focus.
  useEffect(() => {
    if (open) return
    if (restoreFocus.current) opener.current?.focus({ preventScroll: true })
    else opener.current?.blur()
    restoreFocus.current = false
  }, [open])

  return (
    <>
      <div className="notes-page__gallery" role="group" aria-label="Photos">
        {images.map((img, n) => (
          <button
            key={img.src}
            type="button"
            className="notes-page__gallery-item"
            onClick={(e) => show(n, e.currentTarget)}
            aria-label={img.alt ? `Open photo: ${img.alt}` : `Open photo ${n + 1} of ${images.length}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" />
          </button>
        ))}
      </div>
      <Lightbox images={images} startIndex={startIndex} open={open} onClose={close} />
    </>
  )
}
