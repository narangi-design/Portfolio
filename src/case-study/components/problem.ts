import { el, append } from '../../shared/dom'
import { createCard, createEyebrow } from './section'
import type { CaseProblem, ThenNowRow } from '../types'
import './problem.css'

function createThenNowTable(rows: ThenNowRow[]): HTMLTableElement {
    const table = el('table', 'then-now')

    const headRow = el('tr')
    append(
        headRow,
        append(el('th', 'then-now_topic'), el('span', 'visually-hidden', 'Task')),
        el('th', 'then-now_then', 'Then'),
        el('th', 'then-now_now', 'Now')
    )
    for (const th of headRow.querySelectorAll('th')) th.scope = 'col'

    const body = el('tbody')
    for (const row of rows) {
        const tr = el('tr')
        const topic = el('th', 'then-now_topic', row.topic)
        topic.scope = 'row'
        append(tr, topic, el('td', 'then-now_then', row.then), el('td', 'then-now_now', row.now))
        body.appendChild(tr)
    }

    return append(table, append(el('thead'), headRow), body)
}

function createHighlight(value: string, text: string): HTMLElement {
    return append(el('p', 'case-highlight'), el('span', 'case-highlight_value', value), el('span', 'case-highlight_text', text))
}

/** How the bot grew, closing the statement card: the hand-run cycle, then what replaced it */
function createGrowth(growth: CaseProblem['growth']): HTMLElement {
    const list = el('div', 'problem_growth')
    for (const [i, stage] of growth.entries()) {
        // The MVP is the turning point of the story, so it is the one framed
        list.appendChild(append(el('div', i === 0 ? 'problem_stage problem_stage--framed' : 'problem_stage'), createEyebrow(stage.label), el('p', '', stage.text)))
    }
    return list
}

export function createProblem(problem: CaseProblem): HTMLElement {
    const statement = createCard(
        'problem_statement',
        el('h3', 'case-card_title', problem.title),
        el('p', '', problem.text),
        createGrowth(problem.growth)
    )

    const comparison = createCard(
        'problem_comparison',
        el('h3', 'case-card_title', problem.comparison.title),
        createThenNowTable(problem.comparison.rows),
        createHighlight(problem.highlight.value, problem.highlight.label)
    )

    return append(el('div', 'problem'), statement, comparison)
}
