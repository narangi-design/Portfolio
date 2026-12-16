import { el, append } from '../../shared/dom'
import { createIcon } from './icon'
import type { ChatMessage } from '../types'
import './chat.css'

function createButtons(labels: string[]): HTMLElement {
    const row = el('span', 'chat_buttons')
    for (const label of labels) row.appendChild(el('span', 'chat_button', label))
    return row
}

function createMessage(message: ChatMessage): HTMLElement {
    if ('divider' in message) return el('li', 'chat_divider')

    if (message.from === 'member') {
        const li = el('li', 'chat_message chat_message--member')
        if ('video' in message) {
            li.classList.add('chat_message--video')
            li.appendChild(createIcon('video'))
            li.appendChild(el('span', 'visually-hidden', 'A video of the meeting'))
            return li
        }
        li.appendChild(el('span', '', message.text))
        if (message.note) li.appendChild(el('span', 'chat_note', ` (${message.note})`))
        return li
    }

    const li = el('li', 'chat_message chat_message--bot')
    if (message.meta) li.appendChild(el('span', 'chat_meta', message.meta))
    li.appendChild(el('span', message.lines ? 'chat_strong' : '', message.text))
    for (const line of message.lines ?? []) li.appendChild(el('span', 'chat_line', line))
    if (message.cover || message.buttons) {
        const row = el('span', 'chat_actions')
        if (message.cover) row.appendChild(el('span', 'chat_cover'))
        if (message.buttons) row.appendChild(createButtons(message.buttons))
        li.appendChild(row)
    }
    return li
}

/** A Telegram exchange with the club bot, in the club's colours whatever the page theme */
export function createChat(messages: ChatMessage[], label: string): HTMLElement {
    const list = el('ol', 'chat')
    list.setAttribute('aria-label', label)
    return append(list, ...messages.map(createMessage))
}
