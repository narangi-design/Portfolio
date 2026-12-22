import { createThemeToggle } from './shared/theme-toggle'
import { el, append, link } from './shared/dom'
import type { Profile } from './content'
import { createName } from './name-dot'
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

/**
 * Email first and in the accent colour, then the profiles. Shared by both sidebars;
 * the compact one has no room for the address, so it passes a short label.
 */
function createContacts(profile: Profile, className: string, emailLabel = profile.email): HTMLElement {
    const links = el('div', 'contacts_links')
    for (const item of profile.links) links.appendChild(link(item.url, 'contacts_link', item.label))
    const email = link(`mailto:${profile.email}`, 'contacts_email', emailLabel)
    if (emailLabel !== profile.email) email.title = profile.email
    return append(el('div', `contacts ${className}`), email, links, createThemeToggle())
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
            createName(profile.name, 'profile_name'),
            el('p', 'profile_tagline', profile.tagline),
            status
        )
    )

    return append(el('div', 'sidebar'), header, createSectionNav(navItems), createContacts(profile, 'profile_contacts'))
}

/* ---------- Compact: the narrow case study sidebar ---------- */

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

/** Case studies: a way back, the page's sections and the contacts, in a narrow sticky column */
export function createCompactHeader(profile: Profile, navItems: NavItem[], options: CompactHeaderOptions = {}): HTMLElement {
    const header = el('header', 'site-header')
    if (options.sectionNavOnMobile) header.classList.add('site-header--sections')

    return append(
        header,
        options.backLink ? link(options.backLink.href, 'back-link', options.backLink.label) : null,
        createMainNav(navItems),
        createContacts(profile, 'site-header_contacts', 'Email')
    )
}
