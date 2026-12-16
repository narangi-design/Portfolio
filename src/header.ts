import githubIcon from './assets/img/social-links/github.svg?raw'
import linkedinIcon from './assets/img/social-links/linkedin.svg?raw'
import emailIcon from './assets/img/social-links/email.svg?raw'

import { el, append, link } from './shared/dom'
import type { Profile, SiteLink } from './content'
import './header.css'

export interface NavItem {
    label: string
    href: string
}

/* ---------- Wide profile: the home page sidebar ---------- */

function createSectionNav(items: NavItem[]): HTMLElement {
    const nav = el('nav', 'section-nav')
    nav.setAttribute('aria-label', 'Sections')
    for (const item of items) {
        const a = link(item.href, 'section-nav_link')
        const bar = el('span', 'section-nav_bar')
        bar.setAttribute('aria-hidden', 'true')
        append(a, bar, document.createTextNode(item.label))
        nav.appendChild(a)
    }
    return nav
}

function createContacts(profile: Profile): HTMLElement {
    const links = el('div', 'profile_links')
    for (const item of profile.links) links.appendChild(link(item.url, 'profile_link', `${item.label} ↗`))
    return append(el('div', 'profile_contacts'), link(`mailto:${profile.email}`, 'profile_email', profile.email), links)
}

/**
 * Home page: who this is, where you are, how to get in touch. A sticky column on
 * desktop. On phones the wrapper dissolves (display: contents) so the section nav
 * can stick to the top of the page as a tab bar, under a static profile block.
 */
export function createProfileSidebar(profile: Profile, navItems: NavItem[]): HTMLElement {
    const status = el('p', 'profile_status')
    const dot = el('span', 'profile_dot')
    dot.setAttribute('aria-hidden', 'true')
    append(status, dot, document.createTextNode(profile.availability))

    const header = append(
        el('header', 'profile'),
        el('p', 'profile_site', profile.site),
        append(
            el('div', 'profile_intro'),
            el('h1', 'profile_name', profile.name),
            el('p', 'profile_tagline', profile.tagline),
            status
        )
    )

    return append(el('div', 'sidebar'), header, createSectionNav(navItems), createContacts(profile))
}

/* ---------- Compact: the narrow case study sidebar ---------- */

const socialIcons: Record<string, string> = {
    GitHub: githubIcon,
    LinkedIn: linkedinIcon,
    'E-mail': emailIcon,
}

function createSocialLink(item: SiteLink): HTMLElement {
    const a = link(item.url, 'social-link')
    a.setAttribute('aria-label', item.label)
    a.title = item.label

    const icon = el('span', 'social-link_icon')
    icon.setAttribute('aria-hidden', 'true')
    // A bundled SVG file, not content
    icon.innerHTML = socialIcons[item.label] ?? ''

    return append(a, icon)
}

function createSocialLinksNav(profile: Profile): HTMLElement {
    const nav = el('nav', 'social-links-nav')
    nav.setAttribute('aria-label', 'Social links')
    const items = [...profile.links, { label: 'E-mail', url: `mailto:${profile.email}` }]
    for (const item of items) nav.appendChild(createSocialLink(item))
    return nav
}

function createMainNav(items: NavItem[]): HTMLElement {
    const nav = el('nav', 'main-nav')
    nav.setAttribute('aria-label', 'Main navigation')
    for (const item of items) nav.appendChild(link(item.href, 'main-nav_link', item.label))
    return nav
}

export interface CompactHeaderOptions {
    /** A link back up the site, shown above the main nav (e.g. from a case study to all projects) */
    backLink?: NavItem
    /** On phones, keep the section links as a sticky scrollable row under the top bar */
    sectionNavOnMobile?: boolean
}

/** Case studies: icons, a way back and the page's sections, in a narrow sticky column */
export function createCompactHeader(profile: Profile, navItems: NavItem[], options: CompactHeaderOptions = {}): HTMLElement {
    const header = el('header', 'site-header')
    if (options.sectionNavOnMobile) header.classList.add('site-header--sections')

    header.appendChild(createSocialLinksNav(profile))
    if (options.backLink) header.appendChild(link(options.backLink.href, 'back-link', `← ${options.backLink.label}`))
    header.appendChild(createMainNav(navItems))

    return header
}
