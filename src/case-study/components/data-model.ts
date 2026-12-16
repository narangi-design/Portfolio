import { el, append } from '../../shared/dom'
import type { CaseUnderTheHood, DataEntity, DataRelation } from '../types'
import './data-model.css'

type DataModel = CaseUnderTheHood['dataModel']

function relationArea(index: number): string {
    return `r${index + 1}`
}

/** "Authors wrote Books": the entity's links spelled out, for the narrow layout without lines */
function describeLinks(entity: DataEntity, model: DataModel): string[] {
    const name = (id: string) => model.entities.find(e => e.id === id)?.name ?? id
    return model.relations
        .filter(r => r.from === entity.id || r.to === entity.id)
        .map(r => `${name(r.from)} ${r.label} ${name(r.to)}`)
}

function createEntity(entity: DataEntity, model: DataModel): HTMLElement {
    const box = el('li', `data-model_entity${entity.core ? ' data-model_entity--core' : ''}`)
    box.style.gridArea = entity.id
    append(box, el('h4', '', entity.name))
    if (entity.details.length) {
        const details = el('ul', 'data-model_details')
        for (const detail of entity.details) details.appendChild(el('li', '', detail))
        box.appendChild(details)
    }
    const links = el('ul', 'data-model_links')
    for (const link of describeLinks(entity, model)) links.appendChild(el('li', '', link))
    return append(box, links)
}

function createConnector(relation: DataRelation, index: number): HTMLElement {
    const connector = el('li', `data-model_connector data-model_connector--${relation.direction}`)
    connector.style.gridArea = relationArea(index)
    connector.setAttribute('aria-hidden', 'true')
    return append(connector, el('span', 'data-model_line'), el('span', 'data-model_label', relation.label))
}

export function createDataModel(model: DataModel): HTMLElement {
    const diagram = el('ul', 'data-model_diagram')
    diagram.style.setProperty('--dm-columns', model.layout.columns)
    diagram.style.setProperty('--dm-rows', model.layout.rows)
    diagram.style.setProperty('--dm-areas', model.layout.areas.map(row => `"${row}"`).join(' '))

    append(diagram, ...model.entities.map(e => createEntity(e, model)), ...model.relations.map(createConnector))

    return append(
        el('div', 'data-model'),
        el('h3', 'case-card_title', model.title),
        el('p', 'data-model_intro', model.intro),
        diagram,
        el('p', 'case-caption', model.footnote)
    )
}
