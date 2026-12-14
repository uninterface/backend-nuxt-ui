# Nuxt UI contract adaptations

Use [presentation](presentation.md) for adapter defaults and limitations. The installed
Core package’s `docs/api/backend/README.md` describes the shared adapter contracts.

<a id="native-size-and-field-label-support"></a>

## Fields, controls and strategies

See [strategy support](strategies.md) for native sizing and labels, [segmented
selection](segmented-selection.md) for its field treatment, and [native
editors](reviewed-components.md) for file and temporal differences.

## Collections and navigation

[Collections](collections.md) covers native pagination, scrolling and table hydration.
[Navigation](navigation.md) describes the available native menu treatments.

<a id="collapsible-color"></a>
<a id="notice-variants"></a>
<a id="multiple-selection"></a>
<a id="floating-feedback-integration"></a>

## Feedback, surfaces and stacking

General popovers use the native arrow. [Popup arrow
coverage](customization.md#remaining-popup-arrow-limits) lists the native exceptions.

See [selection, feedback and panels](selection-feedback-panels.md) for multi-select,
collapsibles, notices, toasts and notifications.

<a id="default-font-families"></a>

## Temporal and appearance adaptation

Use [editor and file presentation](reviewed-components.md) and [application
setup](setup.md#localization-and-icons) for native locale and icon integration. See
[typography](typography.md#default-font-set) for the supplied fonts.

<a id="upload-allocation"></a>
<a id="upload-integration"></a>

## Support and native defaults

Check the [capability manifest](../capabilities.json) for declared support and [upload
allocation](reviewed-components.md#upload-size-checks) for the package’s size requirements.

## Checkable label and description alignment

Checkable descriptions align to the native checkbox or switch label rather than restarting
at the field boundary. See [checkable field
strategies](strategies.md#checkable-control-labels).

## Linear layout sizing

This adapter declares `layout.division.v2` and retains v1. Use a matching Core
package with the `layoutGridTracks` backend helper. Horizontal scroll rows
keep a standalone button in an adaptive content allocation at its natural
width so short labels stay together. Messages can still wrap. Numeric
allocations and non-scrolling rows keep their usual sizing. Choose
`preferred` when preserving intrinsic width takes priority over fitting the row.
Allow scrolling if it overflows. Vertical intrinsic tracks keep their height.
See the installed Core package's `docs/api/components/UiLayout.md` for the
allocation rules and the keyed control example in `docs/guides/responsive-layouts.md`.
