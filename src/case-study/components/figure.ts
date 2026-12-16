import { el } from '../../shared/dom'
import type { CaseImage } from '../types'

export function createFigure(image: CaseImage, className = ''): HTMLElement {
    const figure = el('figure', `case-figure ${className}`.trim())
    const img = el('img')
    img.src = image.src
    img.alt = image.alt
    img.loading = 'lazy'
    img.decoding = 'async'
    figure.appendChild(img)
    if (image.caption) figure.appendChild(el('figcaption', '', image.caption))
    return figure
}
