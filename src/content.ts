import bookClubShot from './assets/img/projects/book-club.webp'
import showCatsShot from './assets/img/projects/show-cats.webp'
import rescapeCover from './assets/img/projects/rescape-ai.webp'
import medexShot from './assets/img/projects/medex-league.webp'
import hueGlueCover from './assets/img/projects/hue-glue.webp'

/*
 * All copy for the home page, plus the project list the case studies reuse.
 *
 * Filling in later (docs/project-briefs.md): every optional field stays hidden until it
 * has a value, and a project with neither a case study nor a site is not shown at all. Never put placeholder
 * text in here; leave the field out instead.
 */

export interface SiteLink {
    label: string
    url: string
}

export interface Profile {
    site: string
    name: string
    tagline: string
    availability: string
    email: string
    links: SiteLink[]
}

export interface ProjectImage {
    src: string
    alt: string
    width: number
    height: number
    /** Which part stays in view when the card crops it (CSS object-position); top centre by default */
    focus?: string
    /** The coloured ground around the preview: a deep tone of the project's own palette for the dark theme, a pale one for the light */
    ground?: { dark: string; light: string }
}

export interface Project {
    title: string
    /** Path to the case study, if there is one */
    caseStudy?: string
    /** The live site, app or game */
    site?: string
    /** Button label for the site when 'Open the live site' doesn't fit, e.g. 'Play the game' */
    siteLabel?: string
    /** First half of the kicker, above the title: 'Client', 'Own product' */
    kind?: string
    /** Second half of the kicker: what was made ('website', 'landing page', 'game'). Never a skill or a tool: those go in stack */
    role?: string
    /** One line: what it is. Shown in the list rows and case studies, not on the cards */
    descr?: string
    /** One line: what changed for the client; follows descr in the same paragraph, in the rows */
    outcome?: string
    /** Skills and technologies, shown as tags under the title */
    stack?: string[]
    /** Screenshot, signed out, no member names. Cards without one show text only. */
    image?: ProjectImage
    /** featured: the wide card on top; card: the grid; list: the "Other projects" rows */
    placement: 'featured' | 'card' | 'list'
}

/**
 * A project that has somewhere to go: a case study, a live site or both.
 * url is where its preview, title and list row lead: the case study if there is one.
 */
export type ShownProject = Project & { url: string }

/** Button labels on the project cards */
export const caseStudyLabel = 'Read the case study'
export const siteLabel = 'Open the live site'

export interface SectionMeta {
    id: string
    navLabel: string
    title: string
    /** A short line beside the heading */
    note?: string
}

export interface Offer {
    title: string
    descr: string
    /** Projects above that show this kind of work */
    examples?: string[]
}

export interface Skill {
    title: string
    benefit: string
}

export type Fact =
    | { label: string; value: string }
    | { label: string; links: SiteLink[] }

export interface About {
    statement: string
    /** Ends the statement, in the accent colour */
    statementAccent: string
    skills: Skill[]
    workflow: string
    facts: Fact[]
}

export const profile: Profile = {
    site: 'narangi.design',
    name: 'Daria Riabova',
    tagline: 'I design and build websites and small web apps — from structure and UX to code, SEO and launch.',
    availability: 'Available for work',
    email: 'dg.riabova@gmail.com',
    links: [
        { label: 'GitHub', url: 'https://github.com/narangi-design' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/narangi/' },
    ],
}

export const projects: Project[] = [
    {
        title: 'Book Club',
        caseStudy: '/projects/book-club/',
        site: 'https://bookclub.narangi.design/',
        kind: 'Own product',
        role: 'web app + Telegram bot',
        descr: 'Case study: a Telegram bot and a web app that run a reading club from nomination to discussion.',
        stack: ['React', 'FastAPI', 'PostgreSQL', 'Telegram Bot API'],
        image: {
            src: bookClubShot,
            ground: { dark: '#1f3d38', light: '#cfe0d9' },
            alt: 'Book Club web app: the book the club is reading now, styled as a library card with a date stamp, and a row of recently read books',
            width: 1200,
            height: 845,
        },
        placement: 'featured',
    },
    {
        title: 'Show Cats',
        site: 'https://showcats.hr/',
        kind: 'Client',
        role: 'website',
        descr: 'Website for a Croatian show-dance group.',
        outcome: 'They now edit and fill it themselves, without a developer: content goes in through WordPress, with a template ready for every page they need.',
        stack: ['WordPress', 'Hostinger'],
        image: {
            src: showCatsShot,
            ground: { dark: '#3b3550', light: '#dcd7e6' },
            alt: 'Show Cats home page: four dancers in white feathered costumes around the group\'s logo',
            width: 1200,
            height: 758,
        },
        placement: 'card',
    },
    {
        title: 'Rescape AI',
        caseStudy: '/projects/rescape-ai/',
        site: 'https://rescapeai.com/',
        kind: 'Client',
        role: 'UX improvements',
        descr: 'UX improvements to the Crop and Mask menus of an AI service that redesigns outdoor spaces, on mobile and desktop.',
        stack: ['UX design', 'Figma'],
        image: {
            src: rescapeCover,
            ground: { dark: '#2f3d33', light: '#e4dccf' },
            alt: 'Rescape AI logo with the title UX Improvement',
            width: 1178,
            height: 657,
            focus: 'left center',
        },
        placement: 'card',
    },
    {
        title: 'Medex League',
        site: 'https://medexleague.com/',
        kind: 'Client',
        role: 'landing page',
        descr: 'Lead-generation landing page for a skill-based competition platform for doctors, designed and built on Tilda.',
        stack: ['Web design', 'Tilda'],
        image: {
            src: medexShot,
            ground: { dark: '#4a2d3b', light: '#ecd3de' },
            alt: 'Medex League landing page: Skill based competition platform for doctors, with a Join the Contest button',
            width: 1200,
            height: 711,
        },
        placement: 'card',
    },
    {
        title: 'Hue Glue',
        site: 'https://narangi-design.github.io/hue-glue-game/',
        siteLabel: 'Play the game',
        kind: 'Own product',
        role: 'game',
        descr: 'Color puzzle with perceptually even Oklab gradients and keyboard drag-and-drop.',
        stack: ['TypeScript', 'React', 'Vitest', 'Claude Code'],
        image: {
            src: hueGlueCover,
            ground: { dark: '#4a3226', light: '#f0dccd' },
            alt: 'Hue Glue Game cover: four colour squares and the line Rearrange the cells, restore the gradient',
            width: 1200,
            height: 630,
            focus: 'center',
        },
        placement: 'card',
    },
    {
        title: 'Soyka NL',
        site: 'https://www.soyka.nl/',
        descr: 'Redesign for a human-rights non-profit',
        stack: ['UX', 'Wix'],
        placement: 'list',
    },
    {
        title: 'Keyboard Tester',
        site: 'https://narangi-design.github.io/keyboard-tester/',
        descr: 'Web application to test your Win desktop keyboard.',
        stack: ['TypeScript', 'React', 'CSS', 'Jest'],
        placement: 'list',
    },
]

/** Projects that can be shown, optionally of one placement only */
export function shownProjects(placement?: Project['placement']): ShownProject[] {
    return projects.flatMap(p => {
        const url = p.caseStudy ?? p.site
        return url && (!placement || p.placement === placement) ? [{ ...p, url }] : []
    })
}

export const sections = {
    work: {
        id: 'projects',
        navLabel: 'Projects',
        title: 'Projects',
        note: 'Client sites and own products',
    },
    workWithMe: {
        id: 'hire-me',
        navLabel: 'Hire me',
        title: 'Hire me',
        note: 'One person instead of an agency',
    },
    about: {
        id: 'about',
        navLabel: 'About',
        title: 'About',
    },
} satisfies Record<string, SectionMeta>

export const otherProjectsTitle = 'Other projects'

export const offers: Offer[] = [
    {
        title: 'Landing page or website',
        descr: 'A landing page that brings in leads, or an information site you fill in yourself.',
        examples: ['Medex League', 'Show Cats'],
    },
    {
        title: 'Web app for your data',
        descr: 'A clear interface to your own database: find, add and edit what you keep there.',
        examples: ['Book Club'],
    },
    {
        title: 'Telegram bot or mini app',
        descr: 'Bots and web apps inside Telegram, where your people already are.',
        examples: ['Book Club'],
    },
    {
        title: 'Website audit & accessibility',
        descr: 'UX, speed and SEO checked, and the fixes that make your site accessible.',
    },
]

/** The button under the offers; the address comes from the profile */
export const offersCtaLabel = 'Discuss your project'

/** One line under the offers: the tools */
export const offersNote = 'On code or no-code / low-code: WordPress, Webflow, Tilda, Wix — whatever fits the project.'

export const about: About = {
    statement: "I've worked on every side of a web project — SEO, project management, UX, code.",
    statementAccent: 'Now I do them together.',
    skills: [
        { title: 'SEO', benefit: 'so your site gets found' },
        { title: 'Project management', benefit: 'so it ships on time, without you chasing anyone' },
        { title: 'UX design', benefit: 'so people understand it and use it' },
        { title: 'Frontend', benefit: "so it's fast, accessible and yours to keep" },
    ],
    workflow:
        "I work with AI coding agents the way I used to work with dev teams: I write the spec, split the work, review every change, and tests catch what slips through. That's how one person can carry a project from idea to launch. The decisions — what to build and why — stay mine.",
    facts: [
        { label: 'Code', value: 'React, TypeScript, HTML, CSS, Tailwind · FastAPI, PostgreSQL, Docker' },
        { label: 'Design and builders', value: 'Figma · WordPress, Webflow, Wix, Tilda, Framer' },
        { label: 'Workflow', value: 'Claude Code · written specs before code · review of every change' },
        { label: 'Quality', value: 'WCAG 2.2, ARIA · tests and type checks in CI (GitHub Actions)' },
        { label: 'Languages', value: 'English, Russian, Dutch (A2)' },
        {
            label: 'Certificates',
            links: [
                { label: 'Google UX Design', url: 'https://coursera.org/share/d52311d5be6a2fbaa49ec14a31c42910' },
                { label: 'Front-End Engineer', url: 'https://www.codecademy.com/profiles/Be_Narangi/certificates/2682884a0719474f96407efe432fdd87' },
                { label: 'Intermediate TypeScript', url: 'https://www.codecademy.com/profiles/Be_Narangi/certificates/84f728978e434c02a78abaa0baca0d6c' },
            ],
        },
    ],
}

/** Closing block at the end of the page */
export const contactCta = {
    title: 'Have a project?',
    buttonPrefix: 'Write to',
}
