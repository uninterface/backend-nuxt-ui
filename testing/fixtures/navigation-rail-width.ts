import '@uninterface/backend/style.css'
import '@uninterface/uninterface/style.css'
import {
  createUiEntryControl,
  UiNavMenu,
  type UiThemeMeasurements,
} from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'
import { h, onScopeDispose, ref } from 'vue'

document.documentElement.dir =
  new URLSearchParams(location.search).get('dir') === 'rtl' ? 'rtl' : 'ltr'
const measurements = ref<Partial<UiThemeMeasurements>>({})
const app = createUiApplication(
  {
    setup() {
      const icon = { name: 'info' }
      const entries = createUiEntryControl([
        { key: 'overview', label: 'Overview', icon },
        {
          kind: 'submenu',
          key: 'reports',
          label: 'Reports',
          icon,
          children: [{ key: 'summary', label: 'Summary' }],
        },
        {
          kind: 'group',
          key: 'resources',
          label: 'Resources',
          entries: [{ key: 'help', label: 'Help', icon }],
        },
      ])
      onScopeDispose(entries.dispose)
      return () => [
        ...(['vertical-tree', 'vertical-popup', 'icon-popup'] as const).map(
          (presentation) =>
            h(UiNavMenu, {
              control: entries,
              presentation,
              ariaLabel: presentation,
            }),
        ),
        ...(['40px', '5rem'] as const).map((width) =>
          h(
            'button',
            {
              type: 'button',
              onClick: () => {
                measurements.value = { 'navigation-rail-inline-size': width }
              },
            },
            `Rail width ${width}`,
          ),
        ),
      ]
    },
  },
  { measurements },
)
const host = document.body.appendChild(document.createElement('div'))
void app.ui.ready.then(() => app.mount(host))
