import bookClubShot from './assets/img/case-studies/book-club/home-desktop.webp'

/*
 * All copy for the home page, plus the project list the case studies reuse.
 *
 * Filling in later (docs/project-briefs.md): every optional field stays hidden until it
 * has a value, and a project without a url is not shown at all. Never put placeholder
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
}

export interface Project {
    title: string
    /** Case study path or live site. Without it the project is hidden. */
    url?: string
    /** First half of the kicker: 'Client', 'Own product' */
    kind?: string
    /** Second half of the kicker: what was made ('website and flyer', 'game') */
    role?: string
    /** One line: what it is */
    descr?: string
    /** One line: what changed for the client; follows descr in the same paragraph */
    outcome?: string
    stack?: string[]
    /** Screenshot, signed out, no member names. Cards without one show text only. */
    image?: ProjectImage
    /** featured: the wide card on top; card: the grid; list: the "Other projects" rows */
    placement: 'featured' | 'card' | 'list'
    /** Closing line on the featured card, e.g. pointing to the case study */
    cta?: string
}

/** A project that has enough data to be shown */
export type ShownProject = Project & { url: string }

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
        url: '/projects/book-club/',
        kind: 'Own product',
        role: 'solo, end to end',
        descr: 'Full-stack platform for a reading club: library, voting, stats and a Telegram bot. Built alone with AI coding agents: I wrote the specs, reviewed every change and kept the tests green.',
        stack: ['React', 'FastAPI', 'PostgreSQL', 'Telegram Bot API', 'Claude Code'],
        image: {
            src: bookClubShot,
            alt: 'Book Club home page: club stats, the current book styled as a library card, recently read books',
            width: 1897,
            height: 1198,
        },
        placement: 'featured',
        cta: 'How I built it →',
    },
    {
        title: 'Show Cats',
        url: 'https://showcats.hr/',
        kind: 'Client',
        descr: 'Website for a Croatian show-dance group.',
        stack: ['WordPress', 'Hostinger'],
        placement: 'card',
    },
    {
        // Hidden until the brief has a url and a description
        title: 'Rescape AI',
        placement: 'card',
    },
    {
        title: 'Medex League',
        url: 'https://medexleague.com/',
        kind: 'Client',
        stack: ['Tilda'],
        placement: 'card',
    },
    {
        title: 'Hue Glue',
        url: 'https://narangi-design.github.io/hue-glue-game/',
        kind: 'Own product',
        role: 'game',
        descr: 'Color puzzle with perceptually even Oklab gradients and keyboard drag-and-drop.',
        stack: ['TypeScript', 'React', 'Vitest', 'Claude Code'],
        placement: 'card',
    },
    {
        title: 'Soyka NL',
        url: 'https://www.soyka.nl/',
        descr: 'Redesign for a human-rights non-profit',
        stack: ['UX', 'Wix'],
        placement: 'list',
    },
    {
        title: 'Keyboard Tester',
        url: 'https://narangi-design.github.io/keyboard-tester/',
        descr: 'Web application to test your desktop keyboard. For now only for Windows',
        stack: ['TypeScript', 'React', 'CSS', 'Jest'],
        placement: 'list',
    },
]

/** Projects that can be shown, optionally of one placement only */
export function shownProjects(placement?: Project['placement']): ShownProject[] {
    return projects.filter(
        (p): p is ShownProject => Boolean(p.url) && (!placement || p.placement === placement)
    )
}

export const sections = {
    work: {
        id: 'work',
        navLabel: 'Work',
        title: 'Work',
        note: 'Client sites and own products',
    },
    workWithMe: {
        id: 'work-with-me',
        navLabel: 'Work with me',
        title: 'Work with me',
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
    { title: 'Landing page', descr: 'Structure, copy layout, design and build, ready to be found.' },
    { title: 'WordPress website', descr: 'A custom theme you can edit yourself, hosted and deployed.' },
    { title: 'Telegram bot or mini app', descr: 'Bookings, votes, catalogues — where your people already are.' },
    { title: 'Website audit', descr: 'UX, accessibility, speed and SEO, as a prioritised list of fixes.' },
]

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
        { label: 'Design and builders', value: 'Figma · WordPress, Wix, Tilda, Framer' },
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

/** Closing block on phones, where the sidebar contacts have scrolled away */
export const contactCta = {
    title: 'Have a project?',
    buttonPrefix: 'Write to',
}
