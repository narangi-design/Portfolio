import { el, append } from '../../shared/dom'
import { createProjectList } from '../../shared/project-list'
import type { ShownProject } from '../../content'

/**
 * The home page's "Other projects" rows, closing a case study. An epilogue rather than
 * a section: it stays out of the section nav.
 */
export function createMoreProjects(title: string, projects: ShownProject[]): HTMLElement | null {
    if (projects.length === 0) return null
    const block = el('aside', 'case-more')
    block.setAttribute('aria-labelledby', 'more-projects-title')
    const heading = el('h2', 'case-section_title', title)
    heading.id = 'more-projects-title'
    return append(block, heading, createProjectList(projects))
}
