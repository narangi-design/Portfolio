/**
 * Light and dark themes. The page follows the system setting until the visitor picks
 * a theme with the toggle; only then is the choice kept (localStorage, this browser only,
 * no cookie). The inline script in each page's <head> applies it before the first paint.
 */
import { el, append } from './dom'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const systemLight = window.matchMedia('(prefers-color-scheme: light)')

function savedTheme(): Theme | null {
    try {
        const value = localStorage.getItem(STORAGE_KEY)
        return value === 'light' || value === 'dark' ? value : null
    } catch {
        return null
    }
}

function currentTheme(): Theme {
    return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function applyTheme(theme: Theme): void {
    document.documentElement.dataset.theme = theme
    document.dispatchEvent(new CustomEvent('themechange'))
}

/** The button names what it switches to: "Light" in the dark theme, "Dark" in the light one */
export function createThemeToggle(className = ''): HTMLButtonElement {
    const button = el('button', `theme-toggle ${className}`.trim())
    button.type = 'button'
    const icon = el('span', 'theme-toggle_icon')
    icon.setAttribute('aria-hidden', 'true')
    const label = el('span', 'theme-toggle_label')
    append(button, icon, label)

    const update = () => {
        const next = currentTheme() === 'dark' ? 'light' : 'dark'
        label.textContent = next === 'light' ? 'Light' : 'Dark'
        button.setAttribute('aria-label', `Switch to the ${next} theme`)
    }

    button.addEventListener('click', () => {
        const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'
        try {
            localStorage.setItem(STORAGE_KEY, next)
        } catch {
            // Private mode or storage off: the theme still switches for this page
        }
        applyTheme(next)
    })

    // Until the visitor has chosen, keep following the system as it changes (e.g. at sunset)
    systemLight.addEventListener('change', event => {
        if (!savedTheme()) applyTheme(event.matches ? 'light' : 'dark')
    })

    document.addEventListener('themechange', update)
    update()
    return button
}
