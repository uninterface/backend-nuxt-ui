<a id="verification"></a>

# Presentation strategies

Use `docs/guides/strategies.md` in the installed Core package for shared values, agreement
and scope.

## Control size

Editors and buttons map −2 through 2 to xs, sm, md, lg and xl. Trees and badges use the same five
sizes. With no agreed request, native size configuration applies.

## Field presentation

UFormField uses native vertical/horizontal orientation. Default/show follows the configured
orientation, and unqualified beside resolves to beside-far. Ordinary groups use
above/hidden. Floating falls back to ordinary placement. Required annotations default to
suffix. Native slots replace help during ordinary error feedback. Concurrent help uses the
shared theme slots. Tooltip feedback uses UTooltip.

### Checkable-control labels

Aligned and separated labels use native FormField orientation and native checkbox label
treatment.

## Layout density

Nuxt uses the Tailwind spacing scale. Changing `--spacing` affects other theme uses of that
token. See `docs/guides/layout-density.md` in Core for application composition.

<a id="hierarchy"></a>

## Card presentation

See [native card treatment](presentation.md#cards-and-hierarchy) and Core’s
`docs/guides/cards.md` for hierarchy and customization.

## Button width

Full-width actions stretch the native UButton and its host.

## Docked drawer motion

See the [native drawer guide](floating-panels.md#drawer-boundary-and-depth) and Core’s
`docs/guides/floating-panels.md`.
