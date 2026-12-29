import { useState } from 'react'
import { IconLockFilled } from '@tabler/icons-react'
import ContactDialog from '../ContactDialog/ContactDialog'
import './FolderCover.css'

// Folder cover for the home page, variant D "Blueprint" (Figma: PRTFL'26,
// page almaz.design, section "Folder variants", node 1038:4615).
// Island: a button that opens the contact dialog with its own copy, because the
// portfolio is not ready yet (hence the lock). On hover the front flap tilts open.
// Differs from Figma on request: no compass drawing, only the grid, plus the lock.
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
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="folder-cover">
        <button
          type="button"
          className={`folder-cover__art${open ? ' folder-cover__art--open' : ''}`}
          aria-label="Product design portfolio, 2026 edition, in progress"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        >
          <svg className="folder-cover__back" width="320" height="254" viewBox="0 0 320 254" aria-hidden="true">
            <path className="folder-cover__back-fill" d={BACK_PATH} />
            <path className="folder-cover__back-shade" d={BACK_PATH} />
          </svg>

          <span className="folder-cover__edition">2026 EDITION</span>

          <span className="folder-cover__front">
            <svg className="folder-cover__blueprint" width="320" height="222" viewBox="0 0 320 222" aria-hidden="true">
              <g className="folder-cover__grid">
                <path d={vLines(COLUMNS.filter((x) => !isMajor(x)))} />
                <path d={hLines(ROWS.filter((y) => !isMajor(y)))} />
              </g>
              <g className="folder-cover__grid folder-cover__grid--major">
                <path d={vLines(COLUMNS.filter(isMajor))} />
                <path d={hLines(ROWS.filter(isMajor))} />
              </g>
            </svg>

            <IconLockFilled className="folder-cover__lock" aria-hidden="true" />
            <span className="folder-cover__title">
              Product design
              <br />
              portfolio
            </span>
          </span>
        </button>
      </div>

      <ContactDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Still in the works"
        description={
          <>
            {`I'm still putting this portfolio together.`}
            <br />
            {`If you're hiring, write me and I'll walk you through my work in a presentation`}
          </>
        }
      />
    </>
  )
}
