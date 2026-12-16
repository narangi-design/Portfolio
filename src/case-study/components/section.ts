import { el, append } from '../../shared/dom'
import type { CaseSectionMeta } from '../types'

/** A top-level case section: an anchor for the sidebar nav, with an optional big heading */
export function createCaseSection(meta: CaseSectionMeta, ...content: HTMLElement[]): HTMLElement {
    const section = el('section', 'case-section')
    section.id = meta.id
    if (meta.title) {
        section.setAttribute('aria-labelledby', `${meta.id}-title`)
        const title = el('h2', 'case-section_title', meta.title)
        title.id = `${meta.id}-title`
        section.appendChild(title)
    } else {
        section.setAttribute('aria-label', meta.navLabel)
    }
    return append(section, ...content)
}

export function createCard(className = '', ...content: (HTMLElement | SVGElement | null)[]): HTMLElement {
    const card = el('div', `case-card ${className}`.trim())
    for (const child of content) if (child) card.appendChild(child)
    return card
}

export function createEyebrow(text: string, className = ''): HTMLElement {
    return el('p', `case-eyebrow ${className}`.trim(), text)
}

export function createTags(items: string[]): HTMLElement {
    const list = el('ul', 'tech-labels case-tags')
    for (const item of items) list.appendChild(el('li', 'tech-label', item))
    return list
}
