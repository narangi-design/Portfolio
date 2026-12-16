import { canRetype, prepareRetype, type Retyper } from './retype'

export interface ThemeShiftOptions {
    /** The element whose design tokens the theme overrides: the whole page, sidebar included */
    target: HTMLElement
    theme: string
    /** Font shorthands to load before the shift, so the swap doesn't happen mid-animation */
    fonts?: string[]
    /** Large text on the first screen that is erased and typed again in the new fonts */
    retype?: string
    /** A pause after load so the reader sees the site's style first */
    delayMs?: number
    timing?: { eraseMs: number; typeMs: number }
}

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

function prefersReducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function isInViewport(node: Element): boolean {
    const rect = node.getBoundingClientRect()
    return rect.bottom > 0 && rect.top < window.innerHeight && rect.width > 0
}

async function loadFonts(fonts: string[]): Promise<void> {
    if (!document.fonts) return
    try {
        await Promise.all(fonts.map(font => document.fonts.load(font)))
    } catch {
        // A font that fails to load just falls back; the shift still happens
    }
}

function prepareVisible(root: HTMLElement, selector: string | undefined): Retyper[] {
    if (!selector) return []
    return Array.from(root.querySelectorAll<HTMLElement>(selector))
        .filter(node => isInViewport(node) && canRetype(node))
        .map(prepareRetype)
}

/**
 * Opens the page in the site's style, then rewrites it into the project's own look:
 * large first-screen text is erased, a wave of the new theme sweeps the page
 * (case-study.css), and the text is typed again in the new fonts. While a view
 * transition runs the browser shows snapshots, so the steps follow one another.
 * The theme's fonts are width-matched, so nothing moves and one page-wide snapshot
 * is enough. Without View Transitions or with reduced motion, the theme simply applies.
 */
export async function shiftTheme({
    target,
    theme,
    fonts = [],
    retype,
    delayMs = 500,
    timing = { eraseMs: 350, typeMs: 600 },
}: ThemeShiftOptions): Promise<void> {
    const apply = () => {
        target.dataset.caseTheme = theme
    }

    if (prefersReducedMotion() || typeof document.startViewTransition !== 'function') {
        await loadFonts(fonts)
        apply()
        return
    }

    await Promise.all([loadFonts(fonts), wait(delayMs)])
    if (target.dataset.caseTheme === theme) return

    const retypers = prepareVisible(target, retype)
    try {
        await Promise.all(retypers.map(r => r.erase(timing.eraseMs)))
        await document.startViewTransition(apply).finished
        await Promise.all(retypers.map(r => r.type(timing.typeMs)))
    } finally {
        retypers.forEach(r => r.restore())
        apply()
    }
}
