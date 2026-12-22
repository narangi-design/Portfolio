import { el, append } from '../../shared/dom'
import type { CaseImage } from '../types'
import './compare.css'

function createImage(image: CaseImage, className: string): HTMLImageElement {
    const img = el('img', className)
    img.src = image.src
    img.alt = image.alt
    img.loading = 'lazy'
    img.decoding = 'async'
    img.draggable = false
    return img
}

/**
 * Before and after on one screen, split by a divider that can be dragged. A native
 * range input covers the frame and drives it, so mouse, touch and the arrow keys all
 * work, and screen readers hear a slider. The old screen is on the left, the new one
 * on the right, as the labels say.
 */
export function createCompare(before: CaseImage, after: CaseImage, format: 'phone' | 'wide', label: string): HTMLElement {
    const frame = el('div', 'compare_frame')
    frame.style.setProperty('--pos', '50%')

    const range = el('input', 'compare_range')
    range.type = 'range'
    range.min = '0'
    range.max = '100'
    range.value = '50'
    range.setAttribute('aria-label', `${label}: before and after. Move left to see more of the new version, right to see more of the old one.`)
    range.addEventListener('input', () => frame.style.setProperty('--pos', `${range.value}%`))

    // Each label lives in its own half and is cut by the divider with it, so it never sits on the other screen
    append(
        frame,
        createImage(before, 'compare_img compare_img--before'),
        append(el('div', 'compare_layer compare_layer--before'), el('span', 'compare_label compare_label--before', 'Before')),
        append(
            el('div', 'compare_layer compare_layer--after'),
            createImage(after, 'compare_img compare_img--after'),
            el('span', 'compare_label compare_label--after', 'After')
        ),
        el('span', 'compare_handle'),
        range
    )
    frame.querySelector('.compare_handle')?.setAttribute('aria-hidden', 'true')
    for (const tag of frame.querySelectorAll('.compare_label')) tag.setAttribute('aria-hidden', 'true')

    return append(el('figure', `compare compare--${format}`), frame)
}
