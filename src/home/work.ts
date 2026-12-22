import { el, append, link } from '../shared/dom'
import { createProjectList, projectKicker } from '../shared/project-list'
import { createHomeSection } from './section'
import { caseStudyLabel, siteLabel } from '../content'
import type { ProjectImage, SectionMeta, ShownProject } from '../content'
import './work.css'

/** The screenshot as a window, centred on the project's own colour */
function createPreview(url: string, image: ProjectImage): HTMLElement {
    const img = el('img', 'project-card_image')
    img.src = image.src
    img.alt = image.alt
    img.width = image.width
    img.height = image.height
    img.loading = 'lazy'
    img.decoding = 'async'
    if (image.focus) img.style.objectPosition = image.focus
    const media = append(link(url, 'project-card_media'), img)
    if (image.ground) {
        media.style.setProperty('--ground-dark', image.ground.dark)
        media.style.setProperty('--ground-light', image.ground.light)
    }
    return media
}

/** Skills and technologies, one grey line */
function createStack(stack: string[] | undefined): HTMLElement | null {
    return stack?.length ? el('p', 'project-card_stack', stack.join(' · ')) : null
}

/**
 * A project card speaks through its preview, title and tags; the description lives in
 * the case study or the list rows. Above the title: what kind of project it is. Under
 * it: the skills and technologies, then buttons that say where each way out goes.
 *
 * Actions are buttons, one per destination: the case study, the live site, or both.
 * The title is just a title. The preview is also clickable, since people click
 * previews; it leads to the case study if there is one, otherwise to the site. It is
 * skipped by keyboard and screen readers, for whom the first button is the same link.
 */
export function createProjectCard(project: ShownProject): HTMLElement {
    const featured = project.placement === 'featured'
    const kicker = projectKicker(project)

    let media: HTMLElement | null = null
    if (project.image) {
        media = createPreview(project.url, project.image)
        media.tabIndex = -1
        media.setAttribute('aria-hidden', 'true')
    }

    const actions = el('div', 'project-card_actions')
    if (project.caseStudy) actions.appendChild(link(project.caseStudy, 'cta-button', caseStudyLabel))
    if (project.site) actions.appendChild(link(project.site, 'cta-button', project.siteLabel ?? siteLabel))

    const body = append(
        el('div', 'project-card_body'),
        kicker ? el('p', 'project-card_kicker', kicker) : null,
        el('h3', 'project-card_title', project.title),
        createStack(project.stack),
        actions.childElementCount ? actions : null
    )

    return append(el('article', `project-card${featured ? ' project-card--featured' : ''}`), media, body)
}

export interface WorkContent {
    meta: SectionMeta
    /** The wide cards on top, then the grid */
    cards: ShownProject[]
    otherTitle: string
    other: ShownProject[]
}

export function createWorkSection({ meta, cards, otherTitle, other }: WorkContent): HTMLElement {
    const grid = el('div', 'work-grid')
    for (const project of cards) grid.appendChild(createProjectCard(project))

    const otherBlock = other.length
        ? append(el('div', 'work-other'), el('h3', 'home-subtitle', otherTitle), createProjectList(other))
        : null

    return createHomeSection(meta, grid, otherBlock)
}
