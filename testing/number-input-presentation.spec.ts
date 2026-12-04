import { expect, test } from '@playwright/test'
import { createBrowserFixture } from '@uninterface/testing/fixture-build'
import { build } from './fixture-build.mjs'

const openFixture = createBrowserFixture(
  build,
  new URL('./fixtures/number-input-presentation.ts', import.meta.url),
)

test('number input uses Nuxt UI action icons, alignment and field height', async ({
  page,
}) => {
  await openFixture(page)
  for (const variant of ['stack', 'split']) {
    const section = page.getByTestId(variant)
    const reference = section.getByTestId('native')
    const native = reference.getByRole('spinbutton')
    const frame = section.getByRole('group', { name: 'Length' })
    const editor = frame.getByRole('spinbutton')
    await expect(editor).toHaveValue('1,50')
    await expect(editor).toHaveCSS(
      'text-align',
      await native.evaluate((input) => getComputedStyle(input).textAlign),
    )
    const surface = (await frame.boundingBox())!
    const nativeSurface = (await native.boundingBox())!
    expect(surface.height).toBeCloseTo(nativeSurface.height, 1)
    for (const [slot, name] of [
      ['increment', 'Increase value'],
      ['decrement', 'Decrease value'],
    ]) {
      const action = frame.getByRole('button', { name })
      const nativeAction = reference.locator(`[data-slot="${slot}"] button`)
      const icon = action.locator('[data-slot="leadingIcon"]')
      const nativeIcon = nativeAction.locator('[data-slot="leadingIcon"]')
      await expect(icon).toHaveClass((await nativeIcon.getAttribute('class'))!)
      await expect(action).toHaveCSS(
        'color',
        await nativeAction.evaluate((button) => getComputedStyle(button).color),
      )
      const bounds = (await action.boundingBox())!
      const nativeBounds = (await nativeAction.boundingBox())!
      expect(bounds.width).toBeCloseTo(nativeBounds.width, 1)
      expect(bounds.height).toBeCloseTo(nativeBounds.height, 1)
      expect(bounds.x - surface.x).toBeCloseTo(
        nativeBounds.x - nativeSurface.x,
        1,
      )
      expect(bounds.y - surface.y).toBeCloseTo(
        nativeBounds.y - nativeSurface.y,
        1,
      )
      const glyph = (await icon.boundingBox())!
      const nativeGlyph = (await nativeIcon.boundingBox())!
      expect(glyph.width).toBeCloseTo(nativeGlyph.width, 1)
      expect(glyph.height).toBeCloseTo(nativeGlyph.height, 1)
      expect(glyph.x - bounds.x).toBeCloseTo(nativeGlyph.x - nativeBounds.x, 1)
      expect(glyph.y - bounds.y).toBeCloseTo(nativeGlyph.y - nativeBounds.y, 1)
    }
  }
})
