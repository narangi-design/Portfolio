import { el, append } from '../../shared/dom'
import { createIcon } from './icon'
import type { FeatureItem } from '../types'

/** Icon + bold lead-in + one line: used for the extras and for what lands on the book's page */
export function createFeatureList(items: FeatureItem[], className = ''): HTMLElement {
    const list = el('ul', `feature-list ${className}`.trim())
    for (const item of items) {
        const text = el('p')
        append(text, el('strong', '', item.title), document.createTextNode(` ${item.text}`))
        list.appendChild(append(el('li', 'feature-list_item'), createIcon(item.icon), text))
    }
    return list
}
