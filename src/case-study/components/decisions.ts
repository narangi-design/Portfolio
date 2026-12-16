import { el, append } from '../../shared/dom'
import { createCard } from './section'
import type { CaseDecisions } from '../types'
import './decisions.css'

export function createDecisions(decisions: CaseDecisions): HTMLElement {
    const major = el('div', 'decisions_major')
    decisions.major.forEach((d, i) => {
        major.appendChild(
            createCard(`case-card--raised${i === 0 ? ' case-card--accent' : ''}`, el('h3', 'case-card_title', d.title), el('p', '', d.text))
        )
    })

    const minor = createCard('decisions_minor')
    for (const d of decisions.minor) {
        minor.appendChild(append(el('div', 'decisions_minor-item'), el('h4', '', d.title), el('p', '', d.text)))
    }

    return append(el('div', 'case-stack'), major, minor)
}
