# Native HTML content defaults

Core’s `docs/guides/native-html.md` defines the shared element set, wrapping and ownership.
The adapter declares `native.content.v1`.

## Setup and ownership

Load the stylesheet from [backend setup](setup.md). The document baseline applies to
ordinary content and teleported surfaces.

Tailwind Preflight resets heading scale/weight, list markers and links. The adapter restores
these in `@layer base`, using Tailwind text-size/weight tokens and Nuxt
`--ui-text-highlighted`, `--ui-text`, `--ui-primary`, `--ui-border` and `--ui-bg-accented`.
Component and utility layers retain precedence. Native emphasis, monospace and script
positioning remain with Preflight/browser behavior. Explicit ordered-list `type` hints
(numeric, alphabetic and Roman) are preserved with `revert-layer`. `start`, `reversed` and
item values retain browser numbering behavior. Forced-color link focus uses the system
Highlight color.

Native navigation lists keep zero margins/padding and no prose markers. Navigation/menu
links keep their native decoration. Private field help/errors do not gain paragraph-bottom
margins, and modal titles retain their native inherited size. These narrowly targeted
base-layer rules preserve application utility overrides and leave authored prose inside
components intact.

## Customization and limits

Use the [native theme inputs](customization.md) and the [supplied font set](typography.md).

## Verification

Use the installed Core guide’s `docs/guides/native-html.md#observable-acceptance` with your
application theme. The source-checkout suite in `testing/native-content.spec.ts` exercises
list numbering, utility overrides and native component styling.
