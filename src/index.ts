import { createProfileSidebar } from './header'
import { createWorkSection } from './home/work'
import { createWorkWithMeSection } from './home/work-with-me'
import { createAboutSection } from './home/about'
import { createContactCta } from './home/contact'
import { observeSections } from './shared/section-observer'
import { about, contactCta, offers, offersCtaLabel, offersNote, otherProjectsTitle, profile, sections, shownProjects } from './content'
import './home/home.css'
import './styles/fonts.css'

window.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('home')
    const main = document.querySelector('main') as HTMLElement

    main.append(
        createWorkSection({
            meta: sections.work,
            cards: [...shownProjects('featured'), ...shownProjects('card')],
            otherTitle: otherProjectsTitle,
            other: shownProjects('list'),
        }),
        createWorkWithMeSection(sections.workWithMe, offers, offersNote, {
            label: offersCtaLabel,
            href: `mailto:${profile.email}`,
        }),
        createAboutSection(sections.about, about),
        createContactCta(profile, contactCta.title, contactCta.buttonPrefix)
    )

    const navItems = Object.values(sections).map(s => ({ label: s.navLabel, href: `#${s.id}` }))
    document.body.prepend(createProfileSidebar(profile, navItems))

    const links = document.querySelectorAll<HTMLAnchorElement>('.section-nav_link')
    // The page opens on Projects, before the observer has seen a section cross its band
    links[0]?.classList.add('is-active')
    observeSections({
        root: null,
        sections: main.querySelectorAll<HTMLElement>('.home-section'),
        links,
        rootMargin: '-35% 0px -55% 0px',
    })
})
