import homeDesktop from '../../assets/img/case-studies/book-club/home-desktop.webp'
import bookPageMobile from '../../assets/img/case-studies/book-club/book-page-mobile.webp'
import type { CaseStudy } from '../types'

export const bookClub: CaseStudy = {
    pageTitle: 'Book Club Platform — case study | Daria Riabova',
    url: '/projects/book-club/',

    sections: {
        overview: { id: 'overview', navLabel: 'Overview' },
        problem: { id: 'problem', navLabel: 'Problem', title: 'Problem' },
        features: { id: 'what-it-does', navLabel: 'What it does', title: 'What it does' },
        decisions: { id: 'key-decisions', navLabel: 'Key decisions', title: 'Key decisions' },
        tech: { id: 'under-the-hood', navLabel: 'Under the hood', title: 'Under the hood' },
        next: { id: 'whats-next', navLabel: "What's next", title: "What's next" },
    },

    hero: {
        eyebrow: 'Case study · Solo pet project',
        title: 'Book Club Platform',
        lead: "A Telegram bot and a web app that run a reading club from nomination to discussion, for a community I've moderated since 2022.",
        links: {
            primary: { label: 'Live site', url: 'https://bookclub.narangi.design/' },
            secondary: { label: 'Code on GitHub', url: 'https://github.com/narangi-design/bookclub-frontend' },
        },
        note: {
            icon: 'globe',
            text: 'The club speaks Russian, so the bot and the site do too. Bot replies on this page are translated; screenshots are shown as they are.',
        },
        stats: [
            { value: '36', label: 'active members use it' },
            { value: '98', label: 'books read since March 2022' },
            { value: '17', label: 'polls run through the bot' },
            { value: '6 mo', label: 'from first commit to a running platform' },
        ],
        image: {
            src: homeDesktop,
            alt: 'Book Club home page on desktop: club stats, the current book styled as a library card, recently read books',
            caption: 'Signed out, member names are struck through.',
        },
    },

    role: {
        title: 'My role',
        tags: ['Product', 'UX/UI design', 'Architecture', 'AI-assisted development'],
        text: 'I came up with the product and designed all of it: the flows, the interface, the data model and the architecture. Claude wrote the code. I checked it with manual and unit tests, and with feedback from the members who use the site.',
    },

    problem: {
        title: 'Every cycle by hand',
        text: 'Nominations in a spreadsheet, a die roll for candidates, a poll built by hand, then the sheet updated and a results post written. Stats counted by hand; a Google Form for the yearly award.',
        comparison: {
            title: 'Then → now',
            rows: [
                { topic: 'Nominations', then: 'A spreadsheet kept by hand', now: '/add, with duplicate checks and covers' },
                { topic: 'Poll', then: 'A die roll, rows copied into a poll', now: '/create_poll' },
                { topic: 'Results', then: 'The sheet edited, a post written', now: '/results, straight to the site' },
                { topic: 'Stats', then: 'Counted by hand', now: 'Always up to date on the site' },
                { topic: 'Book of the Year', then: 'Google Forms', now: 'On the site, from December 2026' },
            ],
        },
        highlight: {
            value: '3',
            label: "commands are the longest routine now: /create_poll, /second_round if there's a tie, /results. Everything else happens on its own.",
        },
        growth: [
            {
                label: 'MVP',
                text: 'The old bot’s two jobs (add a book, run a poll) on a real database, with four years of history rebuilt from chat logs.',
            },
            {
                label: 'Grew into',
                text: 'Runoffs, covers, recordings, meetings, recommendations, a web app with Telegram login, my own server. One at a time.',
            },
        ],
    },

    journey: {
        title: 'From nomination to discussion',
        intro: "One book's way through the club. Chats are shown in the club's own colours; bot replies translated from Russian.",
        steps: [
            {
                title: 'A member nominates a book',
                text: 'Typos don’t create duplicates. Covers come from Google Books or from a member.',
                chat: [
                    { from: 'member', text: '/add Chuck Palahniuk — Choke' },
                    {
                        from: 'bot',
                        text: 'The book is on the list, Daria!',
                        lines: ['Title: “Choke”', 'Author: Chuck Palahniuk', 'Good luck in the vote. 😈'],
                    },
                    { from: 'bot', text: 'Pick a cover:', cover: true, buttons: ['Take it', '❌'] },
                    { divider: true },
                    { from: 'bot', text: 'Looks like “Choke” is already on the list.' },
                ],
            },
            {
                title: 'The club votes',
                text: 'Twelve random books from the list. A tie means a runoff. Results go straight to the site.',
                chat: [
                    { from: 'member', text: '/create_poll' },
                    {
                        from: 'bot',
                        meta: 'Club Rock · poll',
                        text: 'Choosing our next book, Book Club!',
                        lines: ['○ Choke — Chuck Palahniuk', '○ Never Let Me Go — Kazuo Ishiguro', '+ 10 more random picks'],
                    },
                    { from: 'member', text: '/results', note: 'reply to the poll' },
                    { from: 'bot', text: "It's a tie: Choke, Never Let Me Go. We need a second round, run /second_round." },
                    { from: 'member', text: '/second_round → /results' },
                    { from: 'bot', text: 'Results saved!' },
                ],
            },
            {
                title: 'We meet and talk',
                text: 'The time is written in plain words; the bot pins the announcement and reminds everyone an hour before. The recording goes to its book in two taps.',
                chat: [
                    { from: 'member', text: '/meeting Friday 19:00' },
                    { from: 'bot', text: 'Schedule the meeting? 🗓 Friday, 18 December, 19:00 (MSK)', buttons: ['✅ Yes', '❌ No, not that'] },
                    { divider: true },
                    { from: 'member', video: true },
                    { from: 'member', text: '/discussion', note: 'reply to the video' },
                    { from: 'bot', text: 'Which book should this recording go to?', buttons: ['Choke', '❌ Cancel'] },
                ],
            },
        ],
        outcome: {
            title: "Everything lands on the book's page",
            text: 'Nobody types any of it: the bot already collected it on the way.',
            image: {
                src: bookPageMobile,
                alt: "A book page on a phone: cover, status Read, dates added and chosen, a link to the discussion recording, and the book's voting history with the winning poll expanded",
            },
            traces: [
                { icon: 'book', title: 'Cover and dates.', text: 'From the nomination: when it was added and how long it waited.' },
                { icon: 'vote', title: 'Voting history.', text: 'From the polls: every vote it was in and how it placed.' },
                { icon: 'mic', title: 'The recording.', text: 'From the meeting: our discussion, for signed-in members.' },
            ],
        },
        extras: {
            title: 'Around the cycle',
            groups: [
                {
                    label: 'On the site',
                    items: [
                        { icon: 'chart', title: 'Stats:', text: 'who nominated, who won, what we read each year.' },
                        { icon: 'card', title: 'The library card:', text: "the home page opens on the book we're reading now." },
                        { icon: 'phone', title: 'Phones too:', text: 'a bottom tab bar and layouts rebuilt for small screens.' },
                    ],
                },
                {
                    label: 'In the chat',
                    items: [
                        { icon: 'bookmark', title: 'Recommendations:', text: "reply /recommend to a message, and it's saved to the site." },
                        { icon: 'wave', title: 'A welcome:', text: "newcomers get the rules, the site and what we're reading now." },
                    ],
                },
            ],
        },
    },

    decisions: {
        major: [
            {
                title: 'Stay where the club lives',
                text: "The club was born in Telegram, its members' main place to talk online. So the bot does the work in the chat, and the site shows the results. Moving people elsewhere was never the plan.",
            },
            {
                title: "AI built it. AI doesn't live in it.",
                text: 'The bot has no language model. Its voice is hand-written scenarios, so it never becomes a stranger in the chat.',
            },
            {
                title: 'Visible privacy',
                text: 'Signed out, member names are struck through, not hidden: guests see the data is there and protected.',
            },
        ],
        minor: [
            { title: 'Stateless bot buttons', text: 'Each button carries its own data; the bot keeps no session state.' },
            { title: 'One place for voting logic', text: 'First rounds and runoffs share one save, so tie rules live in one function.' },
            { title: 'Thin components', text: 'Data comes through TanStack Query hooks; components just draw.' },
        ],
    },

    underTheHood: {
        architecture: {
            title: 'Architecture',
            clients: ['Web app (React)', 'Telegram bot'],
            api: 'FastAPI',
            storage: 'PostgreSQL',
            note: 'Docker Compose on my own VPS behind nginx; backups every three days.',
        },
        stack: {
            title: 'Stack',
            items: ['React 19', 'TypeScript', 'TanStack Query', 'Recharts', 'Radix UI', 'FastAPI', 'PostgreSQL', 'python-telegram-bot', 'Docker'],
        },
        dataModel: {
            title: 'Data model, simplified',
            intro: 'Years of chat history, rebuilt into PostgreSQL. Discussion recordings and covers live on the book itself.',
            entities: [
                { id: 'authors', name: 'Authors', details: [] },
                { id: 'polls', name: 'Polls', details: ['first round or runoff, options, vote count per book, winner'] },
                {
                    id: 'books',
                    name: 'Books',
                    core: true,
                    details: ['title, author', 'status: to read, read, removed', 'who nominated it, and when', 'the poll that elected it', 'cover', 'discussion recording'],
                },
                { id: 'recommendations', name: 'Recommendations', details: ['saved from the chat with /recommend'] },
                { id: 'members', name: 'Members', details: ['club members, matched to Telegram login'] },
                { id: 'award', name: 'Book of the Year', details: ['yearly survey, answers, tiebreak round'] },
            ],
            relations: [
                { from: 'authors', to: 'books', label: 'wrote', direction: 'horizontal' },
                { from: 'polls', to: 'books', label: 'list', direction: 'horizontal' },
                { from: 'books', to: 'members', label: 'added by', direction: 'horizontal' },
                { from: 'books', to: 'award', label: 'compete in', direction: 'horizontal' },
                { from: 'recommendations', to: 'members', label: 'posted by', direction: 'vertical' },
                { from: 'members', to: 'award', label: 'vote in', direction: 'vertical' },
            ],
            layout: {
                columns: 'minmax(0, 1fr) 6.5rem minmax(0, 1fr) 6.5rem minmax(0, 1fr)',
                rows: 'minmax(6.5rem, auto) 3rem minmax(6.5rem, auto) 3rem minmax(6.5rem, auto)',
                areas: [
                    'authors r1 books . recommendations',
                    '. . books . r5',
                    '. . books r3 members',
                    '. . books . r6',
                    'polls r2 books r4 award',
                ],
            },
            footnote: 'Simplified from 18 tables. A runoff poll points to the poll it settles; tiebreak details are folded into Book of the Year, which is modelled ahead of its move from Google Forms.',
        },
    },

    next: [
        {
            icon: 'star',
            title: 'Book of the Year on the site',
            text: 'The first vote runs this December, on the site instead of Google Forms. The bot announces it, sends a reminder and calls a second round on a tie.',
        },
        {
            icon: 'panel',
            title: 'Everything on the site, too',
            text: 'An admin panel, so members can do on the site all they now do through the bot and the Telegram app. Not needed for one club, but the first step if the platform grows.',
        },
    ],

    theme: {
        name: 'bookclub',
        retype: '.case-hero_title, .stat_value, .case-card_title, .case-section_title',
        fonts: ['700 1em "Brygada 1918 Matched"', '400 1em "Nunito Sans Matched"', '500 1em "Nunito Sans Matched"', '400 1em "Nunito Sans"'],
    },
}
