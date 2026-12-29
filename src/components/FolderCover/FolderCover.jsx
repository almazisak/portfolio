import './FolderCover.css'

// Folder cover for the home page, variant D "Blueprint" (Figma: PRTFL'26,
// page almaz.design, section "Folder variants", node 1038:4615).
// Static: rendered at build time, no client JS. Decorative object, not a link;
// screen readers get one label instead of the separate text pieces.
// Geometry is the Figma frame minus its 20px canvas padding, made 28px taller
// to get closer to the intro card's proportions: folder 320×254, front flap
// 320×222 starting 32px below the top of the back. The art is drawn at that
// size and scaled as a whole.

// Back of the folder with its tab (Figma vector "back")
const BACK_PATH =
  'M0 18C0 8.05887 8.05888 0 18 0H128C138 0 142 22 158 22H302C311.941 22 320 30.0589 320 40V236C320 245.941 311.941 254 302 254H18C8.05887 254 0 245.941 0 236V18Z'

// Blueprint grid on the front flap: lines every 12px, every 4th one brighter.
// Verticals and horizontals are separate paths so crossings add up as in Figma.
const range = (from, to) => Array.from({ length: (to - from) / 12 + 1 }, (_, i) => from + i * 12)
const isMajor = (n) => n % 48 === 0
const COLUMNS = range(12, 312)
const ROWS = range(12, 216)
const vLines = (xs) => xs.map((x) => `M${x} 0V222`).join('')
const hLines = (ys) => ys.map((y) => `M0 ${y}H320`).join('')

export default function FolderCover() {
  return (
    <div className="folder-cover" role="img" aria-label="Product design portfolio, 2026 edition">
      <div className="folder-cover__art">
        <svg className="folder-cover__back" width="320" height="254" viewBox="0 0 320 254" aria-hidden="true">
          <path className="folder-cover__back-fill" d={BACK_PATH} />
          <path className="folder-cover__back-shade" d={BACK_PATH} />
        </svg>

        <span className="folder-cover__edition" aria-hidden="true">2026 EDITION</span>

        <div className="folder-cover__front" aria-hidden="true">
          <svg className="folder-cover__blueprint" width="320" height="222" viewBox="0 0 320 222">
            <g className="folder-cover__grid">
              <path d={vLines(COLUMNS.filter((x) => !isMajor(x)))} />
              <path d={hLines(ROWS.filter((y) => !isMajor(y)))} />
            </g>
            <g className="folder-cover__grid folder-cover__grid--major">
              <path d={vLines(COLUMNS.filter(isMajor))} />
              <path d={hLines(ROWS.filter(isMajor))} />
            </g>

            {/* Compass, centered at 252,72. Circle strokes are inside in Figma,
                so the radii are 0.5px smaller than the shapes. */}
            <g className="folder-cover__compass">
              <circle className="folder-cover__compass-ring" cx="252" cy="72" r="55.5" />
              <circle className="folder-cover__compass-inner" cx="252" cy="72" r="27.5" />
              <path className="folder-cover__compass-axis" d="M180 72H324M252 0V144" />
              <path className="folder-cover__compass-hand" d="M252 72L291.598 32.402" />
              <circle className="folder-cover__compass-pin" cx="252" cy="72" r="2.5" />
            </g>
          </svg>

          <span className="folder-cover__mark">E 26</span>
          <p className="folder-cover__title">
            Product design
            <br />
            portfolio
          </p>
        </div>
      </div>
    </div>
  )
}
