import { renderUxCase } from '../render'
import { rescapeAi } from '../content/rescape-ai'

window.addEventListener('DOMContentLoaded', () => {
    renderUxCase(document.querySelector('main') as HTMLElement, rescapeAi)
})
