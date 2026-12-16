import { el, append } from '../shared/dom'
import { createHomeSection } from './section'
import type { Offer, SectionMeta } from '../content'
import './work-with-me.css'

/** What a client can order. Unnumbered on purpose: these are options, not steps. */
export function createWorkWithMeSection(meta: SectionMeta, offers: Offer[]): HTMLElement {
    const list = el('ul', 'offers')
    for (const offer of offers) {
        list.appendChild(
            append(el('li', 'offer'), el('h3', 'offer_title', offer.title), el('p', 'offer_descr', offer.descr))
        )
    }
    return createHomeSection(meta, list)
}
