import device from './device.webp'
import './FxpadCard.css'

// Home card for fxPad-89, the currency converter at /fxpad-89/ (a standalone
// static page in public/). Static: rendered at build time, no client JS.
// The device is an export from Figma ("Home card · FINAL · r39"), so its
// amounts are a snapshot (rates of 2026-12-30), not live rates.
export default function FxpadCard() {
  return (
    <a className="fxpad-card" href="/fxpad-89/">
      <span className="fxpad-card__poster">
        <span className="fxpad-card__name">fxPad-89</span>
        <span className="fxpad-card__caption">
          A currency converter that <em className="fxpad-card__accent">clicks</em>
        </span>
        <img
          className="fxpad-card__device"
          src={device.src}
          width={device.width}
          height={device.height}
          alt=""
        />
      </span>
    </a>
  )
}
