import { el, append } from '../shared/dom'
import type { SectionMeta } from '../content'
import './section.css'

/** A top-level home section: an anchor for the section nav, a heading and an optional note beside it */
export function createHomeSection(meta: SectionMeta, ...content: (HTMLElement | null)[]): HTMLElement {
    const section = el('section', 'home-section')
    section.id = meta.id
    section.setAttribute('aria-labelledby', `${meta.id}-title`)

    const title = el('h2', 'home-section_title', meta.title)
    title.id = `${meta.id}-title`
    const head = append(el('div', 'home-section_head'), title, meta.note ? el('p', 'home-section_note', meta.note) : null)

    return append(section, head, ...content)
}
