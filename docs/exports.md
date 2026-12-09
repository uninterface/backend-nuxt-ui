# Nuxt UI package exports

Install `@uninterface/backend-nuxt-ui` under the `@uninterface/backend` alias. [Application
setup](setup.md) · [Documentation index](README.md)

| Module | Export and responsibility |
| --- | --- |
| `@uninterface/backend` | `uiBackend` descriptor and theme types. |
| `@uninterface/backend/capabilities.json` | [Declared capabilities](../capabilities.json). |
| `@uninterface/backend/style.css` | Document and component styles. |
| `@uninterface/backend/font.css` | [Native font stack](typography.md#native-font-stack) with no font delivery. |
| `@uninterface/backend/font-cdn.css` | CDN entry for the [default web font set](typography.md#default-font-set). |
| `@uninterface/backend/font-bundled.css` | Local assets for the same web font set. |
| `@uninterface/backend/vite` | `backendPlugins()`. Required build hook for Tailwind and generated Nuxt UI themes. [Vite setup](setup.md#configure-vite). |
| `@uninterface/backend/integration` | Default integration descriptor for `createUiApplication`. |
| `@uninterface/backend/layout` | `uiLayoutPresentation` spacing for shared layouts. |
| `@uninterface/backend/focus` | `uiFocusPresentation` bindings consumed by Core. |
| `@uninterface/backend/UiXxx.vue` | Individual compiled Vue views used by static assembly. |
| `@uninterface/backend/testing` | `uiTestAdapter` for Playwright. |
| `@uninterface/backend/testing/dom` | `uiDomTestAdapter` for mounted DOM tests. |

## View modules and compatibility

For shared view signatures and the assembly protocol, see `docs/api/backend/assembly.md` in
the installed Core package. [Setup](setup.md) identifies compatible versions.

## Native presentation configuration

Use `backendPlugins({ ui })` to provide serializable Nuxt UI presentation configuration at
build time. The adapter keeps its mandatory settings and rejects unknown top-level options.
[Customization and theme assets](customization.md)
