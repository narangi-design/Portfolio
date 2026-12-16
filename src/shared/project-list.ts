import { el, append, link, isExternal } from './dom'
import type { ShownProject } from '../content'
import './project-list.css'

/** Kicker line: 'Client · website'; empty when neither part is known */
export function projectKicker(project: ShownProject): string {
    return [project.kind, project.role].filter(Boolean).join(' · ')
}

export function projectStack(project: ShownProject): string {
    return (project.stack ?? []).join(' · ')
}

function createRow(project: ShownProject): HTMLElement {
    const title = isExternal(project.url) ? `${project.title} ↗` : project.title
    const row = append(
        link(project.url, 'project-row'),
        el('span', 'project-row_title', title),
        project.descr ? el('span', 'project-row_descr', project.descr) : null,
        project.stack?.length ? el('span', 'project-row_stack', projectStack(project)) : null
    )
    return append(el('li', 'project-list_item'), row)
}

/**
 * Projects as compact rows: name, one line, stack. "Other projects" on the home page
 * and "More projects" at the end of a case study. Each row is a single link.
 */
export function createProjectList(projects: ShownProject[]): HTMLElement {
    const list = el('ul', 'project-list')
    for (const project of projects) list.appendChild(createRow(project))
    return list
}
