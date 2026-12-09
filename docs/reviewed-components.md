<a id="component-presentation"></a>

# Native editor and file presentation

The installed Core package’s `docs/guides/temporal-inputs.md` and `docs/guides/files.md`
cover shared editing and upload behavior.

## Temporal editors

Date, time and datetime use UInputDate, UInputTime and UInputDate with time segments.
Bounded ranges use native range segments. UInput preserves values outside the native domain
and explicit millisecond precision. The adapter observes incomplete native segments so
validation sees an unfinished draft.

## Suggestions and native controls

Suggestions use UPopover with generated InputMenu styling. Application `ui.inputMenu`
configuration applies. Breadcrumbs consume the generated theme and use direction-aware
separators.

## Concise upload states

Upload uses generated Input styling with a separate FileUpload-style chooser, UAvatar
artwork and native UProgress/UButton. A borderless Input theme keeps a visible chooser
focus cue.

## Image-only preview

Image presentation uses the adapter’s bounded image view and contained broken-image glyph.

<a id="upload-minimum-size-audit"></a>

## Upload size checks

The upload region needs at least 14rem inline and 8rem block. Compact / regular / large use
8rem / 10rem / 16rem block sizes. Use Core’s files guide for placement and acceptance.

## Transfer failure and retry presentation

Transfer feedback uses the native error color and UButton actions. Compact and fill layouts
omit extra chooser block padding.

## Narrow datetime ranges

A datetime range wraps to two endpoint rows when the field’s content width is at most 36em.
The same native range editor stays mounted as the rows change.

## Native editing and popup boundaries

A temporal editor reports blur when focus leaves the complete segmented
control. The adapter applies range segment names and feedback associations
after mount. Initial server HTML has no verified segment-level naming.
See [popup arrow limits](customization.md#remaining-popup-arrow-limits) for
the picker and suggestion treatments.
