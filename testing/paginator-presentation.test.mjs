import { test } from 'node:test'
import assert from 'node:assert/strict'
import { withBuiltDomFixture } from '@uninterface/testing/jsdom'
import { build } from './fixture-build.mjs'

test('nuxt-ui: native pagination is used for bounded numbered sources', async () => {
  await withBuiltDomFixture(
    build,
    new URL('./fixtures/paginator-presentation.ts', import.meta.url),
    async ({ mountNumberedPaginator }) => {
      const fixture = await mountNumberedPaginator()
      try {
        const nav = fixture.host.querySelector('nav[aria-label="Pages"]')
        assert.ok(nav)
        assert.ok(nav.querySelector('[data-slot="list"] [data-type="page"]'))
        assert.equal(
          nav.querySelector('input[type="number"]'),
          null,
          'native page buttons replace the custom page input',
        )
        const numberedFirstClass = nav.querySelector(
          'button[aria-label="First"]',
        ).className
        await fixture.load(0)
        const controls = [...nav.querySelectorAll('button')]
        assert.equal(controls.length, 4)
        assert.ok(controls.every((button) => button.disabled))
        assert.ok(controls.every((button) => button.querySelector('svg')))
        assert.equal(
          nav.querySelector('[aria-current="page"], [aria-current="true"]'),
          null,
        )
        assert.equal(controls[0].className, numberedFirstClass)
        assert.equal(nav.querySelector('[data-type="page"]'), null)
        await fixture.load(undefined)
        const next = nav.querySelector('button[aria-label="Next"]')
        assert.equal(next?.disabled, false)
        assert.match(nav.textContent, /Page 1/)
        next.click()
        await new Promise((resolve) => setTimeout(resolve, 0))
        assert.match(nav.textContent, /Page 2/)
        assert.equal(
          nav.querySelector('button[aria-label="Next"]')?.disabled,
          true,
        )
        assert.deepEqual(Array.from(fixture.errors), [])
      } finally {
        fixture.dispose()
      }
    },
  )
})
