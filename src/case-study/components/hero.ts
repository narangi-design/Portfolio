import { el, append } from '../../shared/dom'
import { createIcon } from './icon'
import { createCard, createEyebrow } from './section'
import { createFigure } from './figure'
import type { CaseHero, Stat } from '../types'
import './hero.css'

export function createStatList(stats: Stat[], className = ''): HTMLElement {
    const list = el('dl', `stat-list ${className}`.trim())
    for (const stat of stats) {
        const item = el('div', 'stat')
        append(item, el('dt', 'stat_label', stat.label), el('dd', 'stat_value', stat.value))
        list.appendChild(item)
    }
    return list
}

function createLinks(links: NonNullable<CaseHero['links']>): HTMLElement {
    const row = el('div', 'case-hero_links')
    const primary = el('a', 'cta-button', links.primary.label)
    primary.href = links.primary.url
    row.appendChild(primary)
    if (links.secondary) {
        const secondary = el('a', 'cta-button', links.secondary.label)
        secondary.href = links.secondary.url
        row.appendChild(secondary)
    }
    for (const a of row.querySelectorAll('a')) {
        a.target = '_blank'
        a.rel = 'noopener noreferrer'
    }
    return row
}

export function createCaseHero(hero: CaseHero): HTMLElement {
    const intro = createCard(
        'case-hero_intro',
        createEyebrow(hero.eyebrow),
        el('h1', 'case-hero_title', hero.title),
        el('p', 'case-hero_lead', hero.lead),
        hero.links ? createLinks(hero.links) : null
    )

    if (hero.note) {
        const note = el('p', 'case-hero_note')
        append(note, createIcon(hero.note.icon), el('span', '', hero.note.text))
        intro.appendChild(note)
    }

    const top = el('div', hero.stats?.length ? 'case-hero' : 'case-hero case-hero--solo')
    append(top, intro, hero.stats?.length ? createCard('case-card--raised case-hero_stats', createStatList(hero.stats)) : null)

    return append(el('div', 'case-group'), top, hero.image ? createFigure(hero.image, 'case-hero_image') : null)
}
