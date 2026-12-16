import { el, append, link } from '../shared/dom'
import type { Profile } from '../content'
import './contact.css'

/** Closes the page on phones, where the sidebar contacts are far behind. Hidden on desktop. */
export function createContactCta(profile: Profile, title: string, buttonPrefix: string): HTMLElement {
    const section = el('section', 'contact-cta')
    section.setAttribute('aria-labelledby', 'contact-cta-title')
    const heading = el('h2', 'contact-cta_title', title)
    heading.id = 'contact-cta-title'

    const links = el('div', 'contact-cta_links')
    for (const item of profile.links) links.appendChild(link(item.url, 'contact-cta_link', `${item.label} ↗`))

    return append(
        section,
        heading,
        link(`mailto:${profile.email}`, 'contact-cta_button', `${buttonPrefix} ${profile.email}`),
        links
    )
}
