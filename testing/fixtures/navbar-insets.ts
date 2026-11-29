import '@uninterface/backend/style.css'
import { UiContent, UiNavbar, UiRegionLayout } from '@uninterface/uninterface'
import { createApp, h } from 'vue'

const host = document.body.appendChild(document.createElement('div'))
createApp({
  render: () => [
    h(
      UiNavbar,
      { 'aria-label': 'Top navigation' },
      { brand: () => h('a', { href: '#workspace' }, 'Workspace') },
    ),
    h('main', { id: 'workspace', 'data-testid': 'content-host' }, [
      h(UiContent, {}, () => h('h1', 'Accounts')),
      h(
        UiRegionLayout,
        {
          direction: 'horizontal',
          division: { start: 1, main: 1 },
          navigationRegion: 'start',
        },
        {
          start: () =>
            h(
              UiNavbar,
              { 'aria-label': 'Side navigation' },
              {
                brand: () => h('a', { href: '#workspace' }, 'Workspace'),
                default: () => h('a', { href: '#reports' }, 'Reports'),
              },
            ),
          main: () => h(UiContent, { id: 'reports' }, () => 'Report summary'),
        },
      ),
    ]),
  ],
}).mount(host)
