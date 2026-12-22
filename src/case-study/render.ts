import { createCompactHeader } from '../header'
import { el, append } from '../shared/dom'
import { observeSections } from '../shared/section-observer'
import { createCaseSection } from './components/section'
import { createCaseHero } from './components/hero'
import { createRole } from './components/role'
import { createProblem } from './components/problem'
import { createJourney } from './components/journey'
import { createDecisions } from './components/decisions'
import { createUnderTheHood } from './components/under-the-hood'
import { createNext } from './components/next'
import { createMoreProjects } from './components/more-projects'
import { profile, shownProjects } from '../content'
import { shiftTheme } from './theme-shift'
import '../styles/fonts.css'
import type { CaseStudy } from './types'

/** On phones the section nav is a horizontal row: keep the active link in view without moving the page */
function revealInNavRow(link: HTMLAnchorElement): void {
    const row = link.parentElement
    if (!row || row.scrollWidth <= row.clientWidth) return
    const linkBox = link.getBoundingClientRect()
    const rowBox = row.getBoundingClientRect()
    const left = row.scrollLeft + linkBox.left - rowBox.left - (row.clientWidth - linkBox.width) / 2
    row.scrollTo({ left, behavior: 'smooth' })
}

/** Builds a case study page from its content; every case uses the same section order */
export function renderCaseStudy(main: HTMLElement, data: CaseStudy): void {
    const { sections } = data
    document.title = data.pageTitle
    document.body.classList.add('case-page')

    const page = append(
        el('div', 'case'),
        createCaseSection(sections.overview, createCaseHero(data.hero), createRole(data.role)),
        createCaseSection(sections.problem, createProblem(data.problem)),
        createCaseSection(sections.features, createJourney(data.journey)),
        createCaseSection(sections.decisions, createDecisions(data.decisions)),
        createCaseSection(sections.tech, createUnderTheHood(data.underTheHood)),
        createCaseSection(sections.next, createNext(data.next)),
        createMoreProjects('More projects', shownProjects().filter(p => p.caseStudy !== data.url))
    )
    main.appendChild(page)

    const navSections = Object.values(sections)
    const header = createCompactHeader(
        profile,
        navSections.map(s => ({ label: s.navLabel, href: `#${s.id}` })),
        { backLink: { label: 'All projects', href: '/#projects' }, sectionNavOnMobile: true }
    )
    document.body.prepend(header)

    observeSections({
        root: null,
        sections: page.querySelectorAll<HTMLElement>('.case-section'),
        links: document.querySelectorAll<HTMLAnchorElement>('.main-nav_link'),
        rootMargin: '-35% 0px -55% 0px',
        onActive: revealInNavRow,
    })

    if (data.theme) {
        void shiftTheme({ target: document.documentElement, theme: data.theme.name, fonts: data.theme.fonts, retype: data.theme.retype })
    }
}
