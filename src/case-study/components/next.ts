import { el, append } from '../../shared/dom'
import { createIcon } from './icon'
import { createCard } from './section'
import type { CaseNextItem } from '../types'

export function createNext(items: CaseNextItem[]): HTMLElement {
    const list = el('ul', 'case-next')
    for (const item of items) {
        const body = append(el('div', 'case-next_body'), el('h3', 'case-card_title', item.title), el('p', '', item.text))
        list.appendChild(append(el('li', 'case-next_item'), createIcon(item.icon), body))
    }
    return createCard('case-next_card', list)
}
