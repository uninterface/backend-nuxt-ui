import { h, nextTick } from 'vue'
import { createUiListControl, UiPaginator } from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'

export async function mountNumberedPaginator() {
  let total: 0 | 250 | undefined = 250
  const control = createUiListControl<number>({
    itemKey: (item) => item,
    query: { filters: {}, sort: [] },
    pagination: { kind: 'numbered', canJump: true, pageSize: 10 },
    async source(query) {
      const page = query.pagination
      if (page?.kind !== 'numbered')
        throw new Error('Expected numbered pagination')
      return {
        items: total === 0 ? [] : [1, 2],
        complete: false,
        pagination:
          total === undefined
            ? { ...page, hasNext: page.number === 1 }
            : { ...page, total },
      }
    },
  })
  const errors: string[] = []
  const app = createUiApplication({
    render: () =>
      h(UiPaginator, {
        binding: control.bindings.paginator!,
        'aria-label': 'Pages',
      }),
  })
  app.config.errorHandler = (error) => errors.push(String(error))
  await app.ui.ready
  await app.ui.i18n.loadNamespace('uninterface.collections')
  const host = document.body.appendChild(document.createElement('div'))
  function dispose() {
    app.unmount()
    control.dispose()
    host.remove()
  }
  try {
    app.mount(host)
    await control.refresh()
    await nextTick()
    return {
      host,
      errors,
      dispose,
      async load(nextTotal: typeof total) {
        total = nextTotal
        await control.refresh()
        await nextTick()
      },
    }
  } catch (error) {
    dispose()
    throw error
  }
}
