# Nuxt UI presentation and native integration

[Application setup](setup.md) · [Customization](customization.md) · [Documentation
index](README.md)

<a id="color-mode"></a>

## Document baseline

The stylesheet loads Tailwind Preflight and the Nuxt UI theme. The adapter restores heading
hierarchy, list markers, prose spacing, and link styling in the base layer.

See [native HTML](native-html.md), [font delivery](typography.md), and [color
mode](setup.md#color-mode) for document-wide effects.

### Native text presentation

Text uses Tailwind `--text-xs` through `--text-xl`. Muted text uses `--ui-text-toned`.

<a id="content-wrapping-in-narrow-regions"></a>

### Content insets

Tailwind’s `--spacing` affects content insets, navbar spacing, and layout gaps. See the Core
package’s `docs/guides/layout-framing.md#horizontal-text-wrapping` for wrapping behavior.

<a id="text-editing-modes"></a>
<a id="presentation"></a>

## Fields and controls

UFormField and native editors supply label and feedback styles. Visible errors replace help
by default. Required labels use the native asterisk suffix.

See [strategy support](strategies.md#field-presentation) for selectable field and label
treatments, and [native editors and files](reviewed-components.md) for temporal and file
input behavior.

<a id="button-presentation-preferences"></a>
<a id="neutral-buttons"></a>

### Buttons

`UiButtonGroup` uses UFieldGroup. Supply a localized `aria-label` for the group. Its buttons keep independent focus, loading and activation. Both orientations support mixed actions and toggles. The group owns button widths and scrolls locally if its contents exceed the available width.

`UiToggleButton` uses the [Nuxt UI Toggle](https://ui.nuxt.com/docs/components/toggle) with a controlled model. Standalone toggles keep the native neutral ghost and pressed soft defaults. In a field group, outline at rest and subtle when pressed keep the joined edges visible in both states. Explicit color maps to `activeColor`. A surrounding field retains its own input ID and validation. Read-only indicators keep their state visible and skip Tab navigation.

On icon-only actions and toggles, the native loading icon replaces the artwork in the
center of the button. It scales down to fit a small button without resizing the control.

Filled, outline, soft, and text map to native solid, outline, soft, and ghost. Neutral uses
an outline with neutral resting tokens and native semantic interaction states. Danger maps
to native error.

<a id="input-styled-controls"></a>

### Shared input frames

Frames use the generated Input theme and application `ui.input` configuration. The number
editor uses the InputNumber theme and configured step icons.

[Native theme setup](customization.md)

## Cards and hierarchy

Cards use UCard. Explicit shared card treatments override the corresponding native slot
defaults. The footer divider follows the Nuxt UI theme and muted text uses
`--ui-text-muted`.

See `docs/guides/cards.md` in Core for the portable card profile.

<a id="layout-separators"></a>
<a id="region-framing"></a>
<a id="compound-control-baseline-alignment"></a>
<a id="avatars"></a>

## Layout and navigation

Raised regions use `--shadow-md` and CSS size container queries.

See `docs/guides/layout-framing.md` and `docs/guides/field-alignment.md` in the Core package
for region behavior and baseline alignment.

<a id="integration-decisions"></a>
<a id="horizontal-navigation-viewport-hosting"></a>
<a id="vertical-navbar-adaptation"></a>
<a id="context-menus-during-window-resizing"></a>

### Navigation

Command menus use the Nuxt UI DropdownMenu theme. Its shortcut hints are visible from the
configured Tailwind `lg` breakpoint. See [navigation](navigation.md) for the native viewport
and side navbars.

<a id="context-menu-host-focus"></a>
<a id="reusable-focus-presentation"></a>

### Focus

For a theme outline on custom targets and context-menu hosts, see
`docs/api/functions/useUiFocusPresentation.md` in the Core package. See [tabs and
collapsibles](selection-feedback-panels.md#tabs-and-collapsibles) for focus in revealed
content.

<a id="popup-arrow-defaults"></a>
<a id="infinite-table-continuation"></a>
<a id="infinite-continuation-content"></a>
<a id="progress-bars"></a>
<a id="inline-trees"></a>

## Other component defaults

An open single- or multiple-select picker handles Escape before its enclosing overlay can
close. General UiPopover enables the native arrow. [Popup arrow
coverage](customization.md#remaining-popup-arrow-limits) lists picker, suggestion, and
tooltip exceptions. Inline trees use UTree and UCheckbox.

[Native continuation](collections.md#continuation-status) · [Progress](progress.md)

<a id="uidrawer-native-dragging"></a>
<a id="drawer-mask-motion-and-panel-boundaries"></a>
<a id="stable-drawer-region-padding"></a>

## Drawers

Both modal and retained-panel drawers use the native handle. Dragging the handle or header
requests closure. Excluding `drag` from `closeOn` removes its handle. The modal backdrop
follows accepted exit and respects reduced motion.

[Drawer customization](customization.md#drawers-and-popovers) covers stable region padding,
slot overrides, and mask styling. [Floating panels](floating-panels.md) covers docking and
resizing.

<a id="verification"></a>

## Verification and limits

Use the [testing guide](testing.md) to verify the adapter with your application’s layout and
theme. The [capability manifest](../capabilities.json) lists declared support. See [contract
adaptations](contract-adaptations.md) for additional native differences.

### Native theme and contrast limitations

In a browser audit of the stock light palette, white text on the green
primary button measured **2.23:1** and the outlined danger Reset button
measured **3.8:1**. Both fall below WCAG AA’s 4.5:1 threshold for normal
text. Semantic color overrides affect every consumer of the role.
Verify affected surfaces and interaction states in both modes.
[Nuxt UI theme customization](https://ui.nuxt.com/docs/getting-started/theme/css-variables)
