import { el, append } from '../../shared/dom'
import { createCard, createTags } from './section'
import type { CaseRole } from '../types'

export function createRole(role: CaseRole): HTMLElement {
    const aside = append(el('div', 'case-role_head'), el('h2', 'case-card_title', role.title), createTags(role.tags))
    return createCard('case-role', aside, el('p', 'case-role_text', role.text))
}
