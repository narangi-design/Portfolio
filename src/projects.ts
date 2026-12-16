import type { SnippetDefinition } from './project-snippets'

/** Every project, for the home page grid and the "More projects" block on case pages */
export const projects: SnippetDefinition[] = [
    {
        title: 'Book Club',
        url: '/projects/book-club/',
        descr: 'Case study: a Telegram bot and a web app that run a reading club from nomination to discussion.',
        labels: ['React', 'FastAPI', 'PostgreSQL', 'Telegram Bot API'],
        image: '',
    },
    {
        title: 'Hue Glue',
        url: 'https://narangi-design.github.io/hue-glue-game/',
        descr: 'Color puzzle with perceptually even Oklab gradients and keyboard drag-and-drop.',
        labels: ['TypeScript', 'React', 'Vitest', 'Claude Code'],
        image: '',
    },
    {
        title: 'Keyboard Tester',
        url: 'https://narangi-design.github.io/keyboard-tester/',
        descr: 'Web application to test your desktop keyboard. For now only for Windows',
        labels: ['TypeScript', 'React', 'CSS', 'Jest'],
        image: '',
    },
    {
        title: 'Soyka NL',
        url: 'https://www.soyka.nl/',
        descr: 'Website for a non-profit organization advocating for human rights and democracy',
        labels: ['Wix', 'CSS'],
        image: '',
    },
]
