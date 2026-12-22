import { el, append } from './shared/dom'

/**
 * The name heading where every "i" is a dotless ı with its own square dot, so the dots
 * can move. The first dot is yellow. Screen readers get the plain name; the drawn
 * version is hidden from them.
 */
export function createName(name: string, className: string): HTMLElement {
    const heading = el('h1', className)
    if (!name.includes('i')) {
        heading.textContent = name
        return heading
    }

    const drawn = el('span')
    drawn.setAttribute('aria-hidden', 'true')
    const dots: HTMLElement[] = []
    for (const part of name.split(/(i)/)) {
        if (part !== 'i') {
            if (part) drawn.appendChild(document.createTextNode(part))
            continue
        }
        const dot = el('span', dots.length === 0 ? 'name-dot name-dot--accent' : 'name-dot')
        dots.push(dot)
        drawn.appendChild(append(el('span', 'name-i', 'ı'), dot))
    }

    append(heading, el('span', 'visually-hidden', name), drawn)
    if (dots.length >= 2) startDotSwaps(dots[0], dots[1])
    return heading
}

/** First swap soon after the page opens, so it gets noticed, then every 20 seconds */
const FIRST_SWAP_MS = 6_000
const SWAP_EVERY_MS = 20_000
const SWAP_DURATION_MS = 1400

/**
 * Now and then the two dots trade places: each flies along its own arc to the other
 * "i", so they pass side by side. Then the yellow colour moves with it for good, and
 * the next swap brings it back. Distances are measured at the moment of the swap, so
 * they follow the font size and the layout (two lines in the sidebar, one on phones).
 */
function startDotSwaps(a: HTMLElement, b: HTMLElement): void {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let running = false

    const swap = (): void => {
        if (running || motion.matches || document.hidden) return
        const boxA = a.getBoundingClientRect()
        const boxB = b.getBoundingClientRect()
        const dx = boxB.left - boxA.left
        const dy = boxB.top - boxA.top
        // Bow each path sideways, a quarter of the distance, in opposite directions
        const bow = 0.25
        const px = -dy * bow
        const py = dx * bow

        const path = (sx: number, sy: number, side: number): Keyframe[] => [
            { transform: 'translate(0, 0)', easing: 'cubic-bezier(0.45, 0, 0.55, 1)' },
            { transform: `translate(${sx / 2 + px * side}px, ${sy / 2 + py * side}px)`, offset: 0.5, easing: 'cubic-bezier(0.45, 0, 0.55, 1)' },
            { transform: `translate(${sx}px, ${sy}px)` },
        ]
        const options: KeyframeAnimationOptions = { duration: SWAP_DURATION_MS, fill: 'forwards' }

        running = true
        const flightA = a.animate(path(dx, dy, 1), options)
        const flightB = b.animate(path(-dx, -dy, -1), options)
        void Promise.all([flightA.finished, flightB.finished]).then(() => {
            // Both dots are now where the other one was: swap the colours and drop the motion
            a.classList.toggle('name-dot--accent')
            b.classList.toggle('name-dot--accent')
            flightA.cancel()
            flightB.cancel()
            running = false
        })
    }

    window.setTimeout(() => {
        swap()
        window.setInterval(swap, SWAP_EVERY_MS)
    }, FIRST_SWAP_MS)
}
