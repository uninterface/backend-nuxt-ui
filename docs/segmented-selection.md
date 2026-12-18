# Segmented selection

URadioGroup uses the bordered table variant with a hidden indicator and subtle selected
tint. Segments use the native Button spacing scale, while descriptions can extend the row.

Use `docs/guides/segmented-selection.md` in the installed Core package for composition and
keyboard behavior.

## Segment colors

UiSegmentedSelect requires `input.segmented-select.v2`, which includes
per-item colors. This backend also declares `input.segmented-select.v1`
for applications that explicitly require the earlier contract.

Set `color` on individual entry items using the same theme roles as UiButton.
Omitting `color` has the same effect as specifying `primary` in every state,
including hover and validation.

The table variant uses its group color on the checked item's tint and
border. Each enabled, unchecked item uses a lighter tint of its own role on hover. Danger maps to error.
During validation failure the error borders remain visible while the selected
item keeps its own tint.

In forced colors, an inset system highlight border marks the checked item
even when the background tint disappears. The item keeps its separate
keyboard focus outline.

<a id="ordinary-field-label-integration"></a>

## Field alignment

The editor uses native UFormField spacing and beside-label alignment. Application
RadioGroup theme configuration applies.
