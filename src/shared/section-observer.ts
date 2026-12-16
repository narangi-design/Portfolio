export interface SectionObserverOptions {
    /** The scrolling element the sections live in; null means the viewport */
    root: Element | null
    sections: Iterable<HTMLElement>
    links: Iterable<HTMLAnchorElement>
    threshold?: number
    rootMargin?: string
    /** Called with the link that just became active */
    onActive?: (link: HTMLAnchorElement) => void
}

/** Marks the nav link of the section currently in view with .is-active */
export function observeSections({
    root,
    sections,
    links,
    threshold = 0,
    rootMargin = '0px',
    onActive,
}: SectionObserverOptions): IntersectionObserver {
    const linkList = Array.from(links)

    const observer = new IntersectionObserver(
        entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue
                const id = (entry.target as HTMLElement).id
                if (!id) continue
                for (const link of linkList) {
                    const isActive = link.getAttribute('href') === `#${id}`
                    link.classList.toggle('is-active', isActive)
                    if (isActive) onActive?.(link)
                }
            }
        },
        { root, threshold, rootMargin }
    )

    for (const section of sections) observer.observe(section)
    return observer
}
