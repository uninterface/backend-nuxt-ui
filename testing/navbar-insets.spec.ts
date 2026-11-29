import { expect, test, type Locator } from '@playwright/test'
import { createBrowserFixture } from '@uninterface/testing/fixture-build'
import { build } from './fixture-build.mjs'

const openFixture = createBrowserFixture(
  build,
  new URL('./fixtures/navbar-insets.ts', import.meta.url),
)

async function inlineInset(
  box: Locator,
  item: Locator,
  direction: 'ltr' | 'rtl',
) {
  const [outer, inner] = await Promise.all([
    box.boundingBox(),
    item.boundingBox(),
  ])
  expect(outer).not.toBeNull()
  expect(inner).not.toBeNull()
  return direction === 'ltr'
    ? inner!.x - outer!.x
    : outer!.x + outer!.width - inner!.x - inner!.width
}

for (const width of [320, 1280]) {
  test(`navbar and ordinary content share horizontal insets at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 720 })
    await openFixture(page)
    await page.addStyleTag({ content: ':root { font-size: 16px; }' })
    const top = page.getByRole('navigation', { name: 'Top navigation' })
    const side = page.getByRole('navigation', { name: 'Side navigation' })
    const brand = top.getByRole('link', { name: 'Workspace' })
    const sideBrand = side.getByRole('link', { name: 'Workspace' })
    const sideLink = side.getByRole('link', { name: 'Reports' })
    const content = page.getByTestId('content-host')
    const heading = content.getByRole('heading', { name: 'Accounts' })
    await expect(heading).toBeVisible()
    await expect(brand).toBeVisible()
    await expect(sideBrand).toBeVisible()
    await expect(sideLink).toBeVisible()

    for (const direction of ['ltr', 'rtl'] as const) {
      await page.locator('html').evaluate((root, dir) => {
        root.setAttribute('dir', dir)
      }, direction)
      for (const [custom, ordinary, vertical] of [
        [false, 16, 24],
        [true, 20, 30],
      ] as const) {
        const override = custom
          ? await page.addStyleTag({
              content: ':root { --spacing: 0.3125rem; }',
            })
          : undefined

        const brandInset = await inlineInset(content, brand, direction)
        const headingInset = await inlineInset(content, heading, direction)
        const scenario = `${direction}, ${custom ? 'custom' : 'stock'} theme`
        expect(brandInset, scenario).toBeCloseTo(headingInset, 0)
        expect(headingInset).toBeCloseTo(ordinary, 0)
        expect(await inlineInset(side, sideBrand, direction)).toBeCloseTo(
          vertical,
          0,
        )
        const [brandBox, linkBox] = await Promise.all([
          sideBrand.boundingBox(),
          sideLink.boundingBox(),
        ])
        expect(linkBox!.y).toBeGreaterThanOrEqual(
          brandBox!.y + brandBox!.height,
        )

        await override?.evaluate((node) => node.parentNode?.removeChild(node))
      }
    }
  })
}
