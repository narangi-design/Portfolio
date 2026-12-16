import { el, append } from '../../shared/dom'
import { createSnippetsGrid, type SnippetDefinition } from '../../project-snippets'

/**
 * The home page's project cards, closing a case study. An epilogue rather than a
 * section: it stays out of the section nav.
 */
export function createMoreProjects(title: string, projects: SnippetDefinition[]): HTMLElement | null {
    if (projects.length === 0) return null
    const block = el('aside', 'case-more')
    block.setAttribute('aria-labelledby', 'more-projects-title')
    const heading = el('h2', 'case-section_title', title)
    heading.id = 'more-projects-title'
    return append(block, heading, createSnippetsGrid(projects))
}
