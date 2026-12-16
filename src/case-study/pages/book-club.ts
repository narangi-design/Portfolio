// Unscaled club fonts for the chat demos
import '@fontsource/nunito-sans/latin-400.css'
import '@fontsource/nunito-sans/latin-600.css'
// Width-matched club fonts for the page theme
import '../fonts/bookclub.css'

import { renderCaseStudy } from '../render'
import { bookClub } from '../content/book-club'

window.addEventListener('DOMContentLoaded', () => {
    renderCaseStudy(document.querySelector('main') as HTMLElement, bookClub)
})
