import mobileCropBefore from '../../assets/img/case-studies/rescape-ai/mobile-crop-before.webp'
import mobileCropAfter from '../../assets/img/case-studies/rescape-ai/mobile-crop-after.webp'
import mobileVerticalBefore from '../../assets/img/case-studies/rescape-ai/mobile-vertical-before.webp'
import mobileVerticalAfter from '../../assets/img/case-studies/rescape-ai/mobile-vertical-after.webp'
import mobileMaskBefore from '../../assets/img/case-studies/rescape-ai/mobile-mask-before.webp'
import mobileMaskAfter from '../../assets/img/case-studies/rescape-ai/mobile-mask-after.webp'
import desktopCropBefore from '../../assets/img/case-studies/rescape-ai/desktop-crop-before.webp'
import desktopCropAfter from '../../assets/img/case-studies/rescape-ai/desktop-crop-after.webp'
import desktopMaskBefore from '../../assets/img/case-studies/rescape-ai/desktop-mask-before.webp'
import desktopMaskAfter from '../../assets/img/case-studies/rescape-ai/desktop-mask-after.webp'
import type { UxCaseStudy } from '../types'

export const rescapeAi: UxCaseStudy = {
    pageTitle: 'Rescape AI UX improvements — case study | Daria Riabova',
    url: '/projects/rescape-ai/',

    sections: {
        overview: { id: 'overview', navLabel: 'Overview' },
        mobile: { id: 'mobile', navLabel: 'Mobile', title: 'Mobile' },
        desktop: { id: 'desktop', navLabel: 'Desktop', title: 'Desktop' },
        result: { id: 'result', navLabel: 'Result', title: 'Result' },
    },

    hero: {
        eyebrow: 'Case study · Client project',
        title: 'Rescape AI',
        lead: 'A UX review and redesign of the Crop and Mask menus in an AI service that redesigns outdoor spaces from a photo, on mobile and desktop.',
        links: {
            primary: { label: 'Live site', url: 'https://rescapeai.com/' },
        },
    },

    role: {
        title: 'My role',
        tags: ['UX review', 'UI design', 'Figma'],
        text: 'The founder built Rescape AI himself with AI tools, without a UX background, and asked me to review it as a specialist and suggest how to improve the interface. I went through the Crop and Mask steps on a phone and on desktop, found where they get in the way, and redesigned both menus for both platforms.',
    },

    mobile: {
        intro: 'Before generating, the user crops the photo to the aspect ratio the model needs, then paints over what must stay as it is.',
        stages: [
            {
                eyebrow: 'Stage 1',
                title: 'Crop menu',
                format: 'phone',
                before: {
                    src: mobileCropBefore,
                    alt: 'Old Crop menu on a phone: a small horizontal photo at the top, the hint in a grey bar at the bottom, a barely visible Next button',
                },
                after: {
                    src: mobileCropAfter,
                    alt: 'New Crop menu on a phone: the photo fills the width, the hint is part of the screen, a highlighted Save button',
                },
                changes: [
                    { before: 'A horizontal photo is shown at full width', after: 'The crop frame fills the screen, the parts left out sit at the sides' },
                    { before: 'The Crop menu looks like a warning pop-up', after: 'The Crop menu looks like part of the interface' },
                    { before: 'The button is hard to see', after: 'The button is highlighted' },
                ],
            },
            {
                eyebrow: 'Stage 2',
                title: 'A vertical photo',
                format: 'phone',
                before: {
                    src: mobileVerticalBefore,
                    alt: 'Old Crop menu with a tall photo: a narrow, small preview in the middle of a black screen',
                },
                after: {
                    src: mobileVerticalAfter,
                    alt: 'New Crop menu with a tall photo: a wider preview whose top and bottom fade out',
                },
                changes: [
                    { before: 'A very narrow photo doesn’t fit', after: 'The edges fade out, showing they aren’t the photo’s real edges' },
                    { before: 'A small preview', after: 'A wide preview that uses the screen' },
                ],
            },
            {
                eyebrow: 'Stage 3',
                title: 'Mask menu',
                format: 'phone',
                before: {
                    src: mobileMaskBefore,
                    alt: 'Old Mask menu on a phone: a long hint and four text buttons in a row, Undo, Redo, Erase and Save',
                },
                after: {
                    src: mobileMaskAfter,
                    alt: 'New Mask menu on a phone: a shorter hint, icon buttons for undo, redo and erase, and Save set apart on the right',
                },
                changes: [
                    { before: 'The hint is wordy', after: 'The hint is short and plain' },
                    { before: 'Different kinds of buttons look the same', after: 'Icons for undo, redo and erase; Save stands apart by spacing and colour' },
                ],
            },
        ],
    },

    desktop: {
        intro: 'On desktop the same two menus, styled to match the new mobile version.',
        stages: [
            {
                eyebrow: 'Stage 1',
                title: 'Crop menu',
                format: 'wide',
                before: {
                    src: desktopCropBefore,
                    alt: 'Old Crop menu on desktop: the photo in the middle, the hint and the Next button in a bar along the bottom of the window',
                },
                after: {
                    src: desktopCropAfter,
                    alt: 'New Crop menu on desktop: the photo, and beside it a framed hint with a highlighted Next button',
                },
                changes: [
                    { before: 'The hint and the button sit in a bar along the bottom edge, far from the photo', after: 'The toolbar sits next to the photo and stands out' },
                    { before: 'Looks different from the mobile menu', after: 'Matches the mobile version' },
                ],
            },
            {
                eyebrow: 'Stage 2',
                title: 'Mask menu',
                format: 'wide',
                before: {
                    src: desktopMaskBefore,
                    alt: 'Old Mask menu on desktop: the hint, a stroke width slider and four text buttons in a bar along the bottom of the window',
                },
                after: {
                    src: desktopMaskAfter,
                    alt: 'New Mask menu on desktop: a framed panel next to the photo with the hint, the slider and icon buttons, and Save below it',
                },
                changes: [
                    { before: 'The tools sit in a bar along the bottom edge, far from the photo', after: 'The toolbar sits next to the photo and stands out' },
                    { before: 'Undo, Redo, Erase and Save are the same text buttons', after: 'Icons for the tools, Save on its own, as on mobile' },
                ],
            },
        ],
    },

    result: {
        paragraphs: ['The founder built the redesigned menus into the live site.'],
        quote: { text: 'Hey just added your design UI to RescapeAI. Looks great!', source: 'The founder of Rescape AI' },
    },

    theme: { name: 'rescape', fonts: [] },
}
