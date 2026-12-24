import '@uninterface/backend/style.css'
import UCheckbox from '@nuxt/ui/components/Checkbox.vue'
import UTree from '@nuxt/ui/components/Tree.vue'
import {
  createUiFieldControl,
  createUiTreeControl,
  UiButton,
  UiField,
  UiTree,
  type UiTreeLoadErrorContext,
  type UiTreeSlotProps,
} from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'
import { h, ref } from 'vue'

const branch = { key: 'branch', label: 'Branch' }
const child = { key: 'child', label: 'Child', icon: 'i-lucide-file' }
const leaf = { key: 'leaf', label: 'Leaf', icon: 'i-lucide-file' }
const params = new URLSearchParams(location.search)
const failure = new TypeError('Branch unavailable')
const loadErrors = ref<string[]>([])
const retryBranch = ref<() => Promise<boolean>>()
let failNext = params.has('failure')
type Item = typeof branch
const control = createUiTreeControl<Item>({
  source: [
    {
      ...branch,
      item: branch,
      selectable: true,
      async children() {
        if (failNext) {
          failNext = false
          throw failure
        }
        return [{ ...child, item: child }]
      },
    },
    { ...leaf, item: leaf },
  ],
})
const nativeItems = [{ ...branch, children: [child] }, leaf]
const field = createUiFieldControl<string[]>([])
const flat = createUiTreeControl<Item>({ source: [{ ...leaf, item: leaf }] })
const empty = createUiTreeControl<Item>({ source: [] })
let failRoot: (error: Error) => void
const firstRootLoad = new Promise<never>((_, reject) => {
  failRoot = reject
})
let firstAttempt = true
const lazyEmpty = createUiTreeControl<Item>({
  source: () => {
    if (!firstAttempt) return []
    firstAttempt = false
    return firstRootLoad
  },
})
const adapterControl = params.has('flat')
  ? flat
  : params.get('empty') === 'static'
    ? empty
    : params.get('empty') === 'lazy'
      ? lazyEmpty
      : control
void adapterControl.load()
const locale = params.get('dir') === 'rtl' ? 'ar' : 'en'
const app = createUiApplication(
  {
    render: () =>
      h('main', { style: { inlineSize: '320px', margin: 'auto' } }, [
        h(
          UTree,
          {
            'aria-label': 'Native tree',
            items: nativeItems,
            getKey: (item) => item.key,
            expanded: ['branch'],
            as: { link: 'div' },
          },
          { 'item-leading': () => h(UCheckbox, { tabindex: -1 }) },
        ),
        params.has('field')
          ? [
              h(UiField, { field, label: 'Tree field' }, () =>
                h(UiTree<Item>, {
                  binding: control.bindings.tree,
                  selection: 'multiple',
                }),
              ),
              h(
                UiButton,
                { onClick: () => field.reset() },
                () => 'Reset selection',
              ),
              h(
                'output',
                { 'aria-label': 'Selected leaf keys' },
                JSON.stringify(field.state.input),
              ),
            ]
          : h(
              UiTree<Item>,
              {
                binding: adapterControl.bindings.tree,
                selection: 'single',
                singleSelectionIndicator: 'checkbox',
                label: 'Adapter tree',
                onLoadError(
                  error: Error,
                  { parentKey }: UiTreeLoadErrorContext,
                ) {
                  loadErrors.value.push(
                    error === failure
                      ? `${error.name}: ${parentKey}`
                      : 'Unexpected error',
                  )
                  if (error === failure && parentKey !== undefined)
                    retryBranch.value = () => adapterControl.refresh(parentKey)
                },
              },
              {
                end: ({ item }: UiTreeSlotProps<{ key: string }>) =>
                  item.key === 'branch'
                    ? '12 members'
                    : item.key === 'leaf'
                      ? '8'
                      : undefined,
                empty: params.has('custom-empty')
                  ? () =>
                      h(
                        'strong',
                        { 'data-ui-tree-empty': 'custom' },
                        'Custom empty',
                      )
                  : undefined,
              },
            ),
        params.has('failure') &&
          h(
            'output',
            { 'aria-label': 'Load errors' },
            loadErrors.value.join(', '),
          ),
        params.has('failure') &&
          h(
            UiButton,
            {
              disabled: retryBranch.value === undefined,
              onClick: () => retryBranch.value?.(),
            },
            () => 'Reload branch',
          ),
        adapterControl === lazyEmpty && [
          h(UiButton, { onClick: () => failRoot(failure) }, () => 'Fail root'),
          h(
            UiButton,
            { onClick: () => lazyEmpty.refresh() },
            () => 'Reload root',
          ),
        ],
      ]),
  },
  { document, i18n: { locale } },
)
const host = document.body.appendChild(document.createElement('div'))
void app.ui.ready.then(() => app.mount(host))
