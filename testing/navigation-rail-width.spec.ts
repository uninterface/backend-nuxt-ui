import { test, expect } from '@playwright/test'
import { waitForPresentation } from '@uninterface/testing/playwright'
import { createBrowserFixture } from '@uninterface/testing/fixture-build'
import { build } from './fixture-build.mjs'

const openFixture = createBrowserFixture(
  build,
  new URL('./fixtures/navigation-rail-width.ts', import.meta.url),
)

for (const dir of ['ltr', 'rtl']) {
  test(`vertical navigation follows the rail width in ${dir.toUpperCase()}`, async ({
    page,
  }) => {
    await openFixture(page, { dir })
    const rootFontSize = await page
      .locator('html')
      .evaluate((html) => parseFloat(getComputedStyle(html).fontSize))
    const modes = ['icon-popup', 'vertical-tree', 'vertical-popup'] as const
    const keys = ['overview', 'reports', 'help']

    for (const { label, width } of [
      { label: undefined, width: 3 * rootFontSize },
      { label: 'Rail width 40px', width: 40 },
      { label: 'Rail width 5rem', width: 5 * rootFontSize },
    ]) {
      if (label) await page.getByRole('button', { name: label }).click()
      for (const mode of modes) {
        const surface = page.locator(`[data-navigation-mode="${mode}"]`)
        await waitForPresentation(surface)
        const rows = await surface
          .locator(keys.map((key) => `[data-entry-key="${key}"]`).join(', '))
          .evaluateAll((entries) =>
            entries.map((entry) => {
              const menu = entry.closest('[data-navigation-mode]')!
              const bounds = menu.getBoundingClientRect()
              const row = entry.getBoundingClientRect()
              const icon = entry
                .querySelector('[data-icon]')!
                .getBoundingClientRect()
              const center = icon.left + icon.width / 2
              return {
                direction: getComputedStyle(entry).direction,
                inlineCenter:
                  getComputedStyle(menu).direction === 'rtl'
                    ? bounds.right - center
                    : center - bounds.left,
                rowWidth: row.width,
                rowCenterError: Math.abs(center - (row.left + row.width / 2)),
                iconWidth: icon.width,
              }
            }),
          )
        expect(rows).toHaveLength(keys.length)
        for (const row of rows) {
          expect(row.direction).toBe(dir)
          expect(Math.abs(row.inlineCenter - width / 2)).toBeLessThanOrEqual(1)
          expect(row.iconWidth).toBeCloseTo(1.25 * rootFontSize, 0)
          if (mode === 'icon-popup') {
            expect(row.rowWidth).toBeCloseTo(width, 0)
            expect(row.rowCenterError).toBeLessThanOrEqual(1)
          }
        }
      }
    }
  })
}
