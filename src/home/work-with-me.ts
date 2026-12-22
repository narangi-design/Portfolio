import { el, append, link } from '../shared/dom'
import { createHomeSection } from './section'
import type { Offer, SectionMeta } from '../content'

export interface CtaLink {
    label: string
    href: string
}
import './work-with-me.css'

function createOffer(offer: Offer): HTMLElement {
    return append(
        el('li', 'offer'),
        el('h3', 'offer_title', offer.title),
        el('p', 'offer_descr', offer.descr),
        offer.examples?.length ? el('p', 'offer_examples', `e.g. ${offer.examples.join(', ')}`) : null
    )
}

/** What a client can order. Unnumbered on purpose: these are options, not steps. */
export function createWorkWithMeSection(meta: SectionMeta, offers: Offer[], note: string | undefined, cta: CtaLink): HTMLElement {
    const list = el('ul', 'offers')
    for (const offer of offers) list.appendChild(createOffer(offer))
    return createHomeSection(
        meta,
        list,
        note ? el('p', 'offers_note', note) : null,
        link(cta.href, 'offers_cta cta-button', cta.label)
    )
}
