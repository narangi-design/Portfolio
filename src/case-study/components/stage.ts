import { el, append } from '../../shared/dom'
import { createEyebrow } from './section'
import { createCompare } from './compare'
import { createIcon } from './icon'
import type { UxChange, UxStage, UxTextBlock } from '../types'
import './stage.css'

/** What changed, row by row: the old way on the left, the new on the right */
function createChanges(changes: UxChange[]): HTMLElement {
    const list = el('dl', 'changes')
    for (const change of changes) {
        list.appendChild(
            append(
                el('div', 'changes_row'),
                append(el('dt', 'changes_before'), append(el('span', 'changes_tag'), createIcon('cross', 'changes_icon'), document.createTextNode('Before')), document.createTextNode(change.before)),
                append(el('dd', 'changes_after'), append(el('span', 'changes_tag'), createIcon('check', 'changes_icon'), document.createTextNode('After')), document.createTextNode(change.after))
            )
        )
    }
    return list
}

export function createStage(stage: UxStage): HTMLElement {
    const head = append(el('div', 'stage_head'), createEyebrow(stage.eyebrow), el('h3', 'case-card_title', stage.title))
    return append(
        el('article', `stage stage--${stage.format}`),
        head,
        createCompare(stage.before, stage.after, stage.format, stage.title),
        createChanges(stage.changes)
    )
}

export function createStages(intro: string, stages: UxStage[]): HTMLElement {
    return append(el('div', 'case-stack'), el('p', 'case-lead', intro), ...stages.map(createStage))
}

export function createTextBlock(block: UxTextBlock, className = ''): HTMLElement {
    const box = append(
        el('div', `ux-text${block.accent ? ' ux-text--accent' : ''} ${className}`.trim()),
        block.title ? el('h3', 'case-card_title', block.title) : null
    )
    for (const p of block.paragraphs) box.appendChild(el('p', '', p))
    if (block.quote) {
        const quote = append(el('figure', 'ux-quote'), append(el('blockquote', ''), el('p', '', block.quote.text)), el('figcaption', '', block.quote.source))
        box.appendChild(quote)
    }
    if (block.list) {
        const ul = el('ul', 'ux-text_list')
        for (const item of block.list) ul.appendChild(el('li', '', item))
        box.appendChild(ul)
    }
    return box
}

export function createTextColumns(blocks: UxTextBlock[]): HTMLElement {
    return append(el('div', 'ux-columns'), ...blocks.map(b => createTextBlock(b)))
}
