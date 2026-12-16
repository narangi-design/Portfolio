import { el, append } from '../shared/dom'

/**
 * Erases an element's text with a caret and types it back, without moving the layout:
 * the untyped part stays in place, invisible. Screen readers get the full text
 * throughout from a visually hidden copy; the animated letters are aria-hidden.
 */
export interface Retyper {
    erase(durationMs: number): Promise<void>
    type(durationMs: number): Promise<void>
    restore(): void
}

function animateCount(from: number, to: number, durationMs: number, render: (n: number) => void): Promise<void> {
    return new Promise(resolve => {
        const start = performance.now()
        const step = (now: number) => {
            const t = Math.min(1, (now - start) / durationMs)
            render(Math.round(from + (to - from) * t))
            if (t < 1) requestAnimationFrame(step)
            else resolve()
        }
        requestAnimationFrame(step)
    })
}

/** Only plain-text elements: anything with child elements (links, emphasis) is left alone */
export function canRetype(node: HTMLElement): boolean {
    return node.childElementCount === 0 && (node.textContent ?? '').trim().length > 0
}

export function prepareRetype(node: HTMLElement): Retyper {
    const full = node.textContent ?? ''
    const typed = el('span', 'retype_typed', full)
    const rest = el('span', 'retype_rest')
    const visual = append(el('span', 'retype'), typed, rest)
    visual.setAttribute('aria-hidden', 'true')

    node.textContent = ''
    append(node, el('span', 'visually-hidden', full), visual)

    const render = (n: number) => {
        typed.textContent = full.slice(0, n)
        rest.textContent = full.slice(n)
    }

    return {
        async erase(durationMs) {
            node.classList.add('is-retyping')
            await animateCount(full.length, 0, durationMs, render)
        },
        async type(durationMs) {
            await animateCount(0, full.length, durationMs, render)
            node.classList.remove('is-retyping')
        },
        restore() {
            node.classList.remove('is-retyping')
            node.textContent = full
        },
    }
}
