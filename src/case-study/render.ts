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
import { createStages, createTextBlock, createTextColumns } from './components/stage'
import type { CaseSectionMeta, CaseStudy, UxCaseStudy } from './types'

/** On phones the section nav is a horizontal row: keep the active link in view without moving the page */
function revealInNavRow(link: HTMLAnchorElement): void {
    const row = link.parentElement
    if (!row || row.scrollWidth <= row.clientWidth) return
    const linkBox = link.getBoundingClientRect()
    const rowBox = row.getBoundingClientRect()
    const left = row.scrollLeft + linkBox.left - rowBox.left - (row.clientWidth - linkBox.width) / 2
    row.scrollTo({ left, behavior: 'smooth' })
}

interface CasePageShell {
    pageTitle: string
    url: string
    sections: CaseSectionMeta[]
    content: (HTMLElement | null)[]
    theme?: CaseStudy['theme']
}

/** What every case page shares: the column, the sidebar with its section nav, more projects, the theme shift */
function mountCasePage(main: HTMLElement, shell: CasePageShell): void {
    document.title = shell.pageTitle
    document.body.classList.add('case-page')

    const page = append(
        el('div', 'case'),
        ...shell.content,
        createMoreProjects('More projects', shownProjects().filter(p => p.caseStudy !== shell.url))
    )
    main.appendChild(page)

    const header = createCompactHeader(
        profile,
        shell.sections.map(s => ({ label: s.navLabel, href: `#${s.id}` })),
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

    if (shell.theme) {
        void shiftTheme({ target: document.documentElement, theme: shell.theme.name, fonts: shell.theme.fonts, retype: shell.theme.retype })
    }
}

/** A product case (Book Club): problem, what it does, decisions, the build, what's next */
export function renderCaseStudy(main: HTMLElement, data: CaseStudy): void {
    const { sections } = data
    mountCasePage(main, {
        pageTitle: data.pageTitle,
        url: data.url,
        sections: Object.values(sections),
        theme: data.theme,
        content: [
            createCaseSection(sections.overview, createCaseHero(data.hero), createRole(data.role)),
            createCaseSection(sections.problem, createProblem(data.problem)),
            createCaseSection(sections.features, createJourney(data.journey)),
            createCaseSection(sections.decisions, createDecisions(data.decisions)),
            createCaseSection(sections.tech, createUnderTheHood(data.underTheHood)),
            createCaseSection(sections.next, createNext(data.next)),
        ],
    })
}

/** A design case (Rescape AI): the brief, screens before and after on each platform, the outcome */
export function renderUxCase(main: HTMLElement, data: UxCaseStudy): void {
    const { sections } = data
    mountCasePage(main, {
        pageTitle: data.pageTitle,
        url: data.url,
        sections: Object.values(sections).filter((s): s is CaseSectionMeta => Boolean(s)),
        theme: data.theme,
        content: [
            createCaseSection(sections.overview, createCaseHero(data.hero), createRole(data.role)),
            sections.scope && data.scope ? createCaseSection(sections.scope, createTextColumns(data.scope)) : null,
            createCaseSection(sections.mobile, createStages(data.mobile.intro, data.mobile.stages)),
            createCaseSection(sections.desktop, createStages(data.desktop.intro, data.desktop.stages)),
            createCaseSection(sections.result, createTextBlock(data.result, 'ux-result')),
        ],
    })
}
