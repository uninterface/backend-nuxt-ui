import { expect, test } from '@playwright/test'
import { createBrowserFixture } from '@uninterface/testing/fixture-build'
import { build } from './fixture-build.mjs'

const openFixture = createBrowserFixture(
  build,
  new URL('./fixtures/tree-presentation.ts', import.meta.url),
)

test('tree field checkboxes keep their own IDs and use the row focus model', async ({
  page,
}) => {
  await openFixture(page, { field: 'multiple' })
  const tree = page.getByRole('tree', { name: 'Tree field' })
  const branch = tree.getByRole('treeitem', { name: 'Branch' })
  const branchCheckbox = branch.locator('[role="checkbox"]')
  const model = page.getByRole('status', { name: 'Selected leaf keys' })
  await expect(branchCheckbox).toHaveAttribute('tabindex', '-1')
  await branchCheckbox.click()
  await expect(branch).toBeFocused()
  await expect(branch).toHaveAttribute('aria-checked', 'true')
  await expect(branch).toHaveAttribute('aria-expanded', 'false')
  await expect(model).toHaveText('["branch"]')
  const disclosure = branch.locator('[data-slot="linkTrailing"]')
  await disclosure.click()
  const child = tree.getByRole('treeitem', { name: 'Child' })
  await expect(child).toHaveAttribute('aria-checked', 'true')
  await expect(model).toHaveText('["child"]')
  const ids = await tree.evaluate((element) => [
    element.id,
    ...Array.from(
      element.querySelectorAll('[role="checkbox"]'),
      (checkbox) => checkbox.id,
    ),
  ])
  expect(ids.every(Boolean)).toBe(true)
  expect(new Set(ids).size).toBe(ids.length)
  await disclosure.click()
  await expect(branch).toHaveAttribute('aria-expanded', 'false')
  await expect(branch).toHaveAttribute('aria-checked', 'true')
})

test('field reset cancels a pending branch check before children load', async ({
  page,
}) => {
  await openFixture(page, { field: 'multiple' })
  const tree = page.getByRole('tree', { name: 'Tree field' })
  const branch = tree.getByRole('treeitem', { name: 'Branch' })
  await branch.locator('[role="checkbox"]').click()
  await expect(branch).toHaveAttribute('aria-checked', 'true')
  await page.getByRole('button', { name: 'Reset selection' }).click()
  await expect(branch).toHaveAttribute('aria-checked', 'false')
  await branch.press('ArrowRight')
  await expect(tree.getByRole('treeitem', { name: 'Child' })).toHaveAttribute(
    'aria-checked',
    'false',
  )
  await expect(
    page.getByRole('status', { name: 'Selected leaf keys' }),
  ).toHaveText('[]')
})

for (const dir of ['ltr', 'rtl']) {
  test(`tree lists, labels and disclosure follow native Nuxt UI in ${dir}`, async ({
    page,
    hasTouch,
  }) => {
    await page.setViewportSize({ width: 390, height: 780 })
    await openFixture(page, { dir })
    const native = page.getByRole('tree', { name: 'Native tree' })
    const adapter = page.getByRole('tree', { name: 'Adapter tree' })
    const branch = adapter.getByRole('treeitem', { name: 'Branch' })
    const leaf = adapter.getByRole('treeitem', { name: 'Leaf' })
    const disclosure = branch.locator('[data-slot="linkTrailing"]')
    const spacer = leaf.locator('[data-slot="linkTrailing"]')
    const branchEnd = branch.locator('.nuxt-ui-tree-end')
    const leafEnd = leaf.locator('.nuxt-ui-tree-end')
    await expect(leafEnd).toHaveText('8')
    await expect(leafEnd).toHaveCSS('white-space', 'nowrap')
    await expect(spacer).toHaveCSS('visibility', 'hidden')
    const branchBounds = (await branchEnd.boundingBox())!
    const leafBounds = (await leafEnd.boundingBox())!
    const trailingBounds = (await disclosure.boundingBox())!
    const spacerBounds = (await spacer.boundingBox())!
    expect(spacerBounds.width).toBeCloseTo(trailingBounds.width, 1)
    if (dir === 'rtl') {
      expect(branchBounds.x).toBeCloseTo(leafBounds.x, 1)
      expect(branchBounds.x).toBeGreaterThan(
        trailingBounds.x + trailingBounds.width,
      )
    } else {
      expect(branchBounds.x + branchBounds.width).toBeCloseTo(
        leafBounds.x + leafBounds.width,
        1,
      )
      expect(branchBounds.x + branchBounds.width).toBeLessThan(trailingBounds.x)
    }
    await expect(branch.locator('[data-slot="linkLeadingIcon"]')).toHaveCount(0)
    await expect(branch.locator('[role="checkbox"]')).toBeVisible()
    await expect(branch).toHaveAttribute('aria-expanded', 'false')
    if (hasTouch) await disclosure.tap()
    else await disclosure.click()
    await expect(branch).toHaveAttribute('aria-expanded', 'true')
    await expect(branch).toHaveAttribute('aria-selected', 'false')
    await expect(branch).toHaveAccessibleDescription('12 members')
    await expect(adapter.getByRole('treeitem', { name: 'Child' })).toBeVisible()

    for (const tree of [native, adapter]) {
      await expect(tree).toHaveCSS('direction', dir)
      await expect(tree).toHaveCSS('list-style-type', 'none')
      await expect(tree).toHaveCSS('padding-inline-start', '0px')
      await expect(tree).toHaveCSS('margin-block-end', '0px')
      const group = tree.getByRole('group')
      await expect(group).toHaveCSS('list-style-type', 'none')
      await expect(group).toHaveCSS('padding-inline-start', '0px')
      await expect(group).toHaveCSS('margin-inline-start', '20px')
    }

    for (const name of ['Branch', 'Child', 'Leaf']) {
      const geometry = (tree: typeof adapter) =>
        tree.getByRole('treeitem', { name }).evaluate((row, label) => {
          const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT)
          let text = walker.nextNode()
          while (text && text.textContent?.trim() !== label)
            text = walker.nextNode()
          if (!text) throw new Error(`Missing tree label: ${label}`)
          const range = document.createRange()
          range.selectNodeContents(text)
          const glyphs = range.getBoundingClientRect()
          const bounds = row.getBoundingClientRect()
          return {
            height: bounds.height,
            inset:
              getComputedStyle(row).direction === 'rtl'
                ? bounds.right - glyphs.right
                : glyphs.left - bounds.left,
          }
        }, name)
      const actual = await geometry(adapter)
      const expected = await geometry(native)
      expect(actual.height).toBeCloseTo(expected.height, 1)
      expect(actual.inset).toBeCloseTo(expected.inset, 1)
    }

    const nativeIcon = native
      .getByRole('treeitem', { name: 'Branch' })
      .locator('[data-slot="linkTrailingIcon"]')
    await expect(
      disclosure.locator('[data-slot="linkTrailingIcon"]'),
    ).toHaveClass((await nativeIcon.getAttribute('class'))!)
    const checkbox = branch.locator('[role="checkbox"]')
    if (hasTouch) await checkbox.tap()
    else await checkbox.click()
    await expect(branch).toHaveAttribute('aria-selected', 'true')
    await expect(branch).toHaveAttribute('aria-expanded', 'true')
    if (hasTouch) await disclosure.tap()
    else await disclosure.click()
    await expect(branch).toHaveAttribute('aria-expanded', 'false')
    await expect(branch).toHaveAttribute('aria-selected', 'true')
    if (hasTouch) await checkbox.tap()
    else await checkbox.click()
    await expect(branch).toHaveAttribute('aria-expanded', 'false')
    await expect(branch).toHaveAttribute('aria-selected', 'false')
  })
}

test('a leaf-only tree uses the full row width for end content', async ({
  page,
}) => {
  await openFixture(page, { flat: '1' })
  const tree = page.getByRole('tree', { name: 'Adapter tree' })
  const leaf = tree.getByRole('treeitem', { name: 'Leaf' })
  await expect(leaf.locator('[data-slot="linkTrailing"]')).toHaveCount(0)
  const inset = await leaf.locator('.nuxt-ui-tree-end').evaluate((end) => {
    const row = end.closest('[role=treeitem]')!
    return (
      row.getBoundingClientRect().right -
      end.getBoundingClientRect().right -
      parseFloat(getComputedStyle(row).paddingInlineEnd)
    )
  })
  expect(inset).toBeCloseTo(0, 1)
})

test('the load error event preserves the Error and branch key for application retry', async ({
  page,
}) => {
  await openFixture(page, { failure: '1' })
  const tree = page.getByRole('tree', { name: 'Adapter tree' })
  const branch = tree.getByRole('treeitem', { name: 'Branch' })
  await branch.press('ArrowRight')
  const errors = page.getByRole('status', { name: 'Load errors' })
  await expect(errors).toHaveText('TypeError: branch')
  await expect(branch.getByRole('button', { name: 'Retry' })).toBeVisible()
  await expect(page.getByText('Entries could not be loaded.')).toHaveCount(0)
  await page.getByRole('button', { name: 'Reload branch' }).click()
  await expect(tree.getByRole('treeitem', { name: 'Child' })).toBeVisible()
  await expect(errors).toHaveText('TypeError: branch')
  await expect(branch.getByRole('button', { name: 'Retry' })).toHaveCount(0)
})

test('a supplied empty root displays one collection empty state', async ({
  page,
}) => {
  await openFixture(page, { empty: 'static' })
  const tree = page.getByRole('tree', { name: 'Adapter tree' })
  await expect(tree.getByRole('treeitem')).toHaveCount(0)
  const empty = page.getByText('No items.', { exact: true })
  await expect(empty).toHaveCount(1)
  await expect(empty).toBeVisible()
})

test('a custom empty slot replaces only the empty root presentation', async ({
  page,
}) => {
  await openFixture(page, { empty: 'static', 'custom-empty': '1' })
  const tree = page.getByRole('tree', { name: 'Adapter tree' })
  await expect(tree.getByRole('treeitem')).toHaveCount(0)
  await expect(page.locator('[data-ui-tree-empty="custom"]')).toHaveCount(1)
  await expect(page.getByText('No items.', { exact: true })).toHaveCount(0)
  await openFixture(page, { 'custom-empty': '1' })
  await expect(page.locator('[data-ui-tree-empty="custom"]')).toHaveCount(0)
  await expect(page.getByText('No items.', { exact: true })).toHaveCount(0)
})

test('a lazy root shows the empty state only after a successful load', async ({
  page,
}) => {
  await openFixture(page, { empty: 'lazy' })
  const tree = page.getByRole('tree', { name: 'Adapter tree' })
  const empty = page.getByText('No items.', { exact: true })
  await expect(tree).toHaveAttribute('aria-busy', 'true')
  await expect(page.locator('[data-ui-tree-loading]')).toBeVisible()
  await expect(empty).toHaveCount(0)
  await page.getByRole('button', { name: 'Fail root' }).click()
  await expect(tree).not.toHaveAttribute('aria-busy', 'true')
  await expect(empty).toHaveCount(0)
  await page.getByRole('button', { name: 'Reload root' }).click()
  await expect(tree.getByRole('treeitem')).toHaveCount(0)
  await expect(empty).toHaveCount(1)
  await expect(empty).toBeVisible()
})
