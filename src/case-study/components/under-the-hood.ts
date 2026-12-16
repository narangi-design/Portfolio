import { el, append } from '../../shared/dom'
import { createCard, createTags } from './section'
import { createDataModel } from './data-model'
import type { CaseUnderTheHood } from '../types'
import './under-the-hood.css'

function createNode(label: string, accent = false): HTMLElement {
    return el('li', `arch_node${accent ? ' arch_node--accent' : ''}`, label)
}

function createArrow(): HTMLElement {
    const arrow = el('li', 'arch_arrow', '⟷')
    arrow.setAttribute('aria-hidden', 'true')
    return arrow
}

function createArchitecture(arch: CaseUnderTheHood['architecture']): HTMLElement {
    const clients = append(el('li', 'arch_group'), append(el('ul', 'arch_clients'), ...arch.clients.map(c => createNode(c))))
    const diagram = append(el('ul', 'arch'), clients, createArrow(), createNode(arch.api, true), createArrow(), createNode(arch.storage))
    diagram.setAttribute('aria-label', `${arch.clients.join(' and ')} talk to ${arch.api}, which stores data in ${arch.storage}`)
    return createCard('under-the-hood_arch', el('h3', 'case-card_title', arch.title), diagram, el('p', '', arch.note))
}

export function createUnderTheHood(data: CaseUnderTheHood): HTMLElement {
    const stack = createCard('', el('h3', 'case-card_title', data.stack.title), createTags(data.stack.items))
    const row = append(el('div', 'under-the-hood'), createArchitecture(data.architecture), stack)
    return append(el('div', 'case-stack'), row, createDataModel(data.dataModel))
}
