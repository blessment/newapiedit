/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { createPortal } from 'react-dom'

/**
 * The colour field the liquid glass refracts.
 *
 * Rendered straight into `body` so it always sits under `#root`
 * (`#root` gets `position: relative; z-index: 1` in liquid-glass.css).
 * Purely decorative — never interactive.
 */
export function LiquidBackdrop() {
  if (typeof document === 'undefined') return null

  return createPortal(
    <div className='lg-ambient' aria-hidden='true'>
      <span className='lg-ambient__blob lg-ambient__blob--indigo' />
      <span className='lg-ambient__blob lg-ambient__blob--cyan' />
      <span className='lg-ambient__blob lg-ambient__blob--rose' />
      <span className='lg-ambient__blob lg-ambient__blob--amber' />
    </div>,
    document.body
  )
}
