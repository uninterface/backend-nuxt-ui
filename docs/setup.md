# Set up the Nuxt UI backend

Follow these adapter steps alongside Core’s shared application setup.

## Requirements

This adapter uses Nuxt UI 4.12.0 in a Vue/Vite application. Its build hook requires Vite `^7.3.7 || ~8.1.6 || ~8.2.4 || ^8.3.3` with a compatible `@vitejs/plugin-vue`. Keep Nuxt UI, direct Reka imports and vaul-vue on the same pinned Reka UI 2.11.0 instance.

## Select the backend

Install the adapter under the name `@uninterface/backend`.

```sh
npm install @uninterface/uninterface@^0.1.0 @uninterface/backend@npm:@uninterface/backend-nuxt-ui@4.12.0
```

For other releases, select a Core version within the adapter’s peer range.
See [package build](package-build.md) for a source checkout.

For the common Vue steps, use [Core 0.1.0 Getting Started](https://github.com/uninterface/uninterface/blob/v0.1.0/docs/getting-started.md).
After installing, use the version shipped at
`node_modules/@uninterface/uninterface/docs/getting-started.md`.

## Configure Vite

Import the backend hook from the installed adapter.

```ts
import backendPlugins from '@uninterface/backend/vite'
```

Invoke `backendPlugins()` after `vue()` in the Vite `plugins` array. Set
`resolve.dedupe` to `['vue', '@uninterface/uninterface']`.

Use the adapter hook for Tailwind processing, generated themes and the guarded native locale and field integrations. The hook configures the toolkit for plain Vue/Vite. A Nuxt application and router are optional application choices. Keep competing Nuxt UI build plugins off this adapter’s views.

## Initialize the application

Continue at **Initialize the application** in the installed Core guide.
Use the typography imports below for this adapter.
The stylesheet includes Tailwind and Nuxt UI themes, with document-wide effects. See [native content](native-html.md) for the resulting baseline.

Core installs the adapter’s per-application Nuxt UI context, including its locale, tooltip, portal and overlay providers. Use the adapter’s integration for those views.

<a id="typography-fonts-first-backend-styles-second"></a>

## Typography

Import this adapter’s native font stack before its backend stylesheet:

```ts
import '@uninterface/backend/font.css'
import '@uninterface/backend/style.css'
```

For CDN or local delivery, use an [optional web font entry](typography.md#default-font-set)
in place of `font.css`. See the [native font stack](typography.md#native-font-stack)
for the family order and application override.

## Check the assembled application

Run the example under **Use semantic components** in the installed Core getting-started
guide.

## Scope and verification

Use the [capability manifest](../capabilities.json) to check application
requirements. See [backend presentation](presentation.md) for limits and
[testing](testing.md) for backend test setup.

## Localization and icons

The adapter lazily loads Nuxt UI’s Arabic pack. Some native strings may remain untranslated. Use the Core `backend` setup option to extend the integration for additional native locale resources. The Vite hook preserves locale isolation between mounted applications.

### Common icon assets

The Vite hook resolves configured native icon collections at build time, using application dependencies first. An unresolved collection fails the build. See the [icon license](icon-licenses/Lucide.txt) and [asset sources](icon-licenses/SOURCES.md). Use Core’s
`docs/guides/localization-and-icons.md` for application messages and icon
overrides.

## Color mode

The document selector is the native `light` or `dark` class. Use the
`colorMode` option in Core’s `docs/guides/color-mode.md` to manage it. For
SSR, emit the selector for the resolved initial mode before hydration.

## Server rendering and identity

The supported SSR path is the Core Vue editing baseline. The build hook coordinates native field IDs and the adapter settles checkbox label presentation after mount. Broader Nuxt application and arbitrary-component SSR require separate verification.

## Customize presentation

See [customization](customization.md) for supported overrides and their
limits, [strategy support](strategies.md) for supported presentation
preferences, and [native HTML](native-html.md) for the document baseline.
