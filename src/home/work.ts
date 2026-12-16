import { el, append, link } from '../shared/dom'
import { createProjectList, projectKicker, projectStack } from '../shared/project-list'
import { createHomeSection } from './section'
import type { ProjectImage, SectionMeta, ShownProject } from '../content'
import './work.css'

function createImage(image: ProjectImage): HTMLElement {
    const img = el('img', 'project-card_image')
    img.src = image.src
    img.alt = image.alt
    img.width = image.width
    img.height = image.height
    img.loading = 'lazy'
    img.decoding = 'async'
    if (image.focus) img.style.objectPosition = image.focus
    return img
}

function createDescription(project: ShownProject): HTMLElement | null {
    const text = [project.descr, project.outcome].filter(Boolean).join(' ')
    return text ? el('p', 'project-card_descr', text) : null
}

/** A project card: one link around everything, no links inside. Missing fields are left out. */
export function createProjectCard(project: ShownProject): HTMLElement {
    const featured = project.placement === 'featured'
    const kicker = projectKicker(project)
    const stack = projectStack(project)

    const body = append(
        el('div', 'project-card_body'),
        kicker ? el('p', 'project-card_kicker', kicker) : null,
        el('h3', 'project-card_title', project.title),
        createDescription(project),
        stack ? el('p', 'project-card_stack', stack) : null,
        featured && project.cta ? el('span', 'project-card_cta', project.cta) : null
    )

    const card = link(project.url, `project-card${featured ? ' project-card--featured' : ''}`)
    return append(card, project.image ? createImage(project.image) : null, body)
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
