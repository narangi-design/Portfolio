import type { IconName } from './components/icon'

export interface CaseLink {
    label: string
    url: string
}

export interface CaseImage {
    src: string
    alt: string
    caption?: string
}

export interface Stat {
    value: string
    label: string
}

export interface CaseHero {
    eyebrow: string
    title: string
    lead: string
    links: { primary: CaseLink; secondary?: CaseLink }
    note?: { icon: IconName; text: string }
    stats: Stat[]
    image: CaseImage
}

export interface CaseRole {
    title: string
    tags: string[]
    text: string
}

export interface ThenNowRow {
    topic: string
    then: string
    now: string
}

export interface CaseProblem {
    title: string
    text: string
    comparison: { title: string; rows: ThenNowRow[] }
    highlight: Stat
    growth: { label: string; text: string }[]
}

/** One line of a chat demo. Club bot conversations are rendered in the club's own colours. */
export type ChatMessage =
    | { from: 'member'; text: string; note?: string }
    | { from: 'member'; video: true }
    | { from: 'bot'; text: string; meta?: string; lines?: string[]; buttons?: string[]; cover?: boolean }
    | { divider: true }

export interface JourneyStep {
    title: string
    text: string
    chat: ChatMessage[]
}

export interface FeatureItem {
    icon: IconName
    title: string
    text: string
}

export interface JourneyOutcome {
    title: string
    text: string
    image: CaseImage
    traces: FeatureItem[]
}

export interface CaseJourney {
    title: string
    intro: string
    steps: JourneyStep[]
    outcome: JourneyOutcome
    extras: { title: string; groups: { label: string; items: FeatureItem[] }[] }
}

export interface Decision {
    title: string
    text: string
}

export interface CaseDecisions {
    /** Shown large: the decisions that shape the product */
    major: Decision[]
    /** Shown compact: implementation details */
    minor: Decision[]
}

export interface DataEntity {
    id: string
    name: string
    details: string[]
    /** The entity everything hangs off: drawn larger and accented */
    core?: boolean
}

export interface DataRelation {
    from: string
    to: string
    label: string
    /** Which way the connector line runs in the wide layout */
    direction: 'horizontal' | 'vertical'
}

/**
 * Wide-screen layout as CSS grid-template-areas: entity ids for boxes, r1…rN for
 * the relations in order, '.' for gaps. Columns alternate box / connector.
 */
export interface DataModelLayout {
    columns: string
    rows: string
    areas: string[]
}

export interface CaseUnderTheHood {
    architecture: { title: string; clients: string[]; api: string; storage: string; note: string }
    stack: { title: string; items: string[] }
    dataModel: {
        title: string
        intro: string
        entities: DataEntity[]
        relations: DataRelation[]
        layout: DataModelLayout
        footnote: string
    }
}

export interface CaseNextItem {
    icon: IconName
    title: string
    text: string
}

export interface CaseSectionMeta {
    id: string
    navLabel: string
    title?: string
}

export interface CaseStudy {
    pageTitle: string
    /** The page's own address, so "More projects" leaves this one out */
    url: string
    sections: {
        overview: CaseSectionMeta
        problem: CaseSectionMeta
        features: CaseSectionMeta
        decisions: CaseSectionMeta
        tech: CaseSectionMeta
        next: CaseSectionMeta
    }
    hero: CaseHero
    role: CaseRole
    problem: CaseProblem
    journey: CaseJourney
    decisions: CaseDecisions
    underTheHood: CaseUnderTheHood
    next: CaseNextItem[]
    /** The project's own look the page shifts into after load; see theme-shift.ts */
    theme?: {
        name: string
        fonts: string[]
        /** Selector for large first-screen text that is erased and typed again */
        retype?: string
    }
}
