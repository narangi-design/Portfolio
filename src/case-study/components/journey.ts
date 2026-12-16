import { el, append } from '../../shared/dom'
import { createCard, createEyebrow } from './section'
import { createChat } from './chat'
import { createFigure } from './figure'
import { createFeatureList } from './feature-list'
import type { CaseJourney, JourneyOutcome, JourneyStep } from '../types'
import './journey.css'

function createStepHeading(n: number, title: string): HTMLElement[] {
    return [createEyebrow(`Step ${n}`, 'journey_step-n'), el('h4', 'journey_step-title', title)]
}

function createStep(step: JourneyStep, n: number): HTMLElement {
    const card = createCard('case-card--raised journey_step')
    append(card, createChat(step.chat, `Chat example: ${step.title}`), ...createStepHeading(n, step.title), el('p', '', step.text))
    return append(el('li', 'journey_item'), card)
}

function createOutcome(outcome: JourneyOutcome, n: number): HTMLElement {
    const text = append(
        el('div', 'journey_outcome-text'),
        ...createStepHeading(n, outcome.title),
        el('p', 'journey_outcome-lead', outcome.text),
        createFeatureList(outcome.traces, 'feature-list--ruled')
    )
    const card = createCard('case-card--raised journey_outcome', createFigure(outcome.image, 'journey_outcome-image'), text)
    return append(el('li', 'journey_item journey_item--wide'), card)
}

function createExtras(extras: CaseJourney['extras']): HTMLElement {
    const grid = el('div', 'journey_extras-grid')
    for (const group of extras.groups) {
        grid.appendChild(createCard('', createEyebrow(group.label, 'case-eyebrow--muted'), createFeatureList(group.items)))
    }
    return append(el('div', 'journey_extras'), el('h3', 'case-subtitle', extras.title), grid)
}

export function createJourney(journey: CaseJourney): HTMLElement {
    const header = append(el('header', 'journey_header'), el('h3', 'case-subtitle', journey.title), el('p', 'case-caption', journey.intro))

    const steps = el('ol', 'journey_steps')
    journey.steps.forEach((step, i) => steps.appendChild(createStep(step, i + 1)))
    steps.appendChild(createOutcome(journey.outcome, journey.steps.length + 1))

    return append(el('div', 'case-stack journey'), append(el('div', 'case-group'), header, steps), createExtras(journey.extras))
}
