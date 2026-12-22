import { el, append, link } from './dom'
import type { ShownProject } from '../content'
import './project-list.css'

/** Kicker line, the type of project: 'Client · website'; empty when neither part is known */
export function projectKicker(project: ShownProject): string {
    return [project.kind, project.role].filter(Boolean).join(' · ')
}

export function projectStack(project: ShownProject): string {
    return (project.stack ?? []).join(' · ')
}

function createRow(project: ShownProject): HTMLElement {
    const descr = [project.descr, project.outcome].filter(Boolean).join(' ')
    const row = append(
        link(project.url, 'project-row'),
        el('span', 'project-row_title', project.title),
        descr ? el('span', 'project-row_descr', descr) : null,
        project.stack?.length ? el('span', 'project-row_stack', projectStack(project)) : null
    )
    return append(el('li', 'project-list_item'), row)
}

/**
 * Projects as rows: name, what it is and what it changed, stack. Without a preview
 * the words carry the project, so rows say more than the cards do. "Other projects" on the home page
 * and "More projects" at the end of a case study. Each row is a single link.
 */
export function createProjectList(projects: ShownProject[]): HTMLElement {
    const list = el('ul', 'project-list')
    for (const project of projects) list.appendChild(createRow(project))
    return list
}
