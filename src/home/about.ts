import { el, append, link } from '../shared/dom'
import { createHomeSection } from './section'
import type { About, Fact, SectionMeta } from '../content'
import './about.css'

function createFactValue(fact: Fact): HTMLElement {
    const dd = el('dd', 'facts_value')
    if ('value' in fact) {
        dd.textContent = fact.value
        return dd
    }
    fact.links.forEach((item, i) => {
        if (i > 0) dd.appendChild(document.createTextNode(' · '))
        dd.appendChild(link(item.url, 'facts_link', item.label))
    })
    return dd
}

function createFacts(facts: Fact[]): HTMLElement {
    const dl = el('dl', 'facts')
    for (const fact of facts) {
        dl.appendChild(append(el('div', 'facts_row'), el('dt', 'facts_label', fact.label), createFactValue(fact)))
    }
    return dl
}

/**
 * One statement, four equal skills (side by side, not a timeline), how the work gets
 * done, and the facts as a quiet reference list.
 */
export function createAboutSection(meta: SectionMeta, about: About): HTMLElement {
    const statement = append(
        el('p', 'about_statement'),
        document.createTextNode(`${about.statement} `),
        el('span', 'about_accent', about.statementAccent)
    )

    const skills = el('ul', 'skills')
    for (const skill of about.skills) {
        skills.appendChild(
            append(el('li', 'skill'), el('h3', 'skill_title', skill.title), el('p', 'skill_benefit', skill.benefit))
        )
    }

    const section = createHomeSection(
        meta,
        statement,
        skills,
        el('p', 'about_workflow', about.workflow),
        createFacts(about.facts)
    )
    section.classList.add('about')
    return section
}
