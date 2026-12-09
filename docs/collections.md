# Collection presentation

This page describes native presentation and integration limits. For supported list and table
capabilities, see the [manifest](../capabilities.json). Column geometry and creation-row
placement are in [table columns](table-columns.md).

<a id="business-summaries-and-action-variants"></a>

## Shared collection presentation

Use `docs/guides/collection-views.md` in the installed Core package for shared behavior,
and `docs/api/backend/collections.md` for the view contract.

## Pagination

UPagination, standalone USelect and horizontal UFormField/UInput use native slots and RTL
icons. The mobile sibling count defaults to zero and can be configured. Directional buttons
keep native spacing and reflect source availability.

<a id="space-aware-footer-allocation"></a>

## Collection footer

The native table example uses end-aligned navigation. When the whole footer cannot fit,
supporting info, size and jumper precede a full navigation row.

## Compact jumper and validation feedback

The horizontal jumper uses UFormField and UInput. UTooltip retains its arrow and permits
wrapped validation messages.

See `docs/api/components/UiPaginatorJumper.md` in Core for the shared feedback strategy.

## Height and scrolling

The named collection host owns scrolling. UTable uses `sticky="header"` in full height, and
its nested overflow wrapper allows the named host to scroll.

## Empty presentation

UEmpty uses its naked variant for optional message, artwork and actions.

<a id="read-failure-placement"></a>

## Continuation status

UTable’s `body-bottom` slot hosts continuation before the creation row and sticky footer.
Pending and complete messages use the dimmed text token. See
`docs/guides/collection-views.md#infinite-continuation-content` in Core for slots and retry.

<a id="table-sort-priority"></a>

## Header sorting

Neutral ghost header buttons follow UTable’s documented header-button composition. The
adapter keeps UTable sorting in manual mode.

## Header filtering

A compact UButton uses neutral or primary ghost treatment for the filter trigger. UTable
uses manual filtering. See `docs/guides/column-filtering.md` in Core for setup, applied
state and query ownership.

<a id="collection-header"></a>
<a id="shared-filter-editors"></a>
<a id="built-in-filter-presentations"></a>
<a id="reusable-query-panels"></a>
<a id="sort-priority-header-layout-and-badge-editors"></a>

## Collection header and query controls

The Core package’s `docs/guides/collection-header.md` and
`docs/guides/collection-panels.md` cover responsive headers and query controls.

## Header keyboard order

The resize separator follows the interactive UTable header controls in focus order.

<a id="direct-sort-badge-reordering"></a>

## Criterion badges

Criterion badges preserve themed removal controls and show a distinct reorder focus outline.
See Core’s `docs/api/backend/collection-presentation.md#useuicollectionbadgereorder` for the
reorder contract.

## Card-grid width preferences

Cards use a 20rem preferred minimum and a 25rem maximum by default. To change those defaults
with application CSS, set `--ui-collection-card-default-min` and
`--ui-collection-card-default-max` on `.nuxt-collection-cards` after the backend stylesheet.
Keep the bounds positive and ordered. See
`docs/guides/collection-views.md#card-grid-width-preferences` in Core for per-collection
options and single-column stretching.

## Summary layout and bounded scrolling

UTable pins its header and footer in full-height tables. The footer uses a native opaque
background for readable summaries while records scroll.

## Server rendering and hydration

The basic table renders headers, rows, editors and declared summaries, including an empty
result. UTable’s caption API supplies the accessible name in the initial HTML through a
visually hidden caption. Matching client state hydrates the tested rows without an extra
view-owned read.

Verify creation, continuation and responsive combinations separately.

<a id="editable-collection-focus"></a>

See Core’s `docs/guides/collection-editors.md` for editable collection focus.
