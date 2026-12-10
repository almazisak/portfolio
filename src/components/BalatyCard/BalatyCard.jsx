import './BalatyCard.css'

// Home card for the Balaty case. Static: rendered at build time, no client JS.
// The visual is a self-contained animation (public/cases/balaty/telegram-sticker.html)
// that scales itself to the iframe, pauses off-screen and honors prefers-reduced-motion.
export default function BalatyCard() {
  return (
    <a className="balaty-card" href="/work/balaty">
      <iframe
        className="balaty-card__visual"
        src="/cases/balaty/telegram-sticker.html"
        title="Animation: a Balaty sticker is sent in a Telegram chat"
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
      />
      <p className="balaty-card__caption">
        A sticker pack that helped kids <span className="balaty-card__serif">grow</span>
      </p>
    </a>
  )
}
