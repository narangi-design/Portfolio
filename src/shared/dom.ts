/** createElement with a class and optional text, the pattern every component repeats */
export function el<K extends keyof HTMLElementTagNameMap>(
    tag: K,
    className?: string,
    text?: string
): HTMLElementTagNameMap[K] {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text !== undefined) node.textContent = text
    return node
}

/** Appends children, skipping empty slots, and returns the parent */
export function append<T extends HTMLElement>(parent: T, ...children: (Node | null | undefined | false)[]): T {
    for (const child of children) if (child) parent.appendChild(child)
    return parent
}

/** True for links that leave the site: they open in a new tab. mailto: and same-site paths stay. */
export function isExternal(url: string): boolean {
    return /^https?:\/\//.test(url)
}

/** An <a> with a class and optional text; links that leave the site open in a new tab */
export function link(url: string, className?: string, text?: string): HTMLAnchorElement {
    const a = el('a', className, text)
    a.href = url
    if (isExternal(url)) {
        a.target = '_blank'
        a.rel = 'noopener noreferrer'
    }
    return a
}
