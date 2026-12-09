# Modal presentation

This adapter requires browser `HTMLDialogElement.showModal()` support. The installed Core
package’s `docs/guides/modals.md` covers width, scrolling, focus and dismissal.
Compare your theme using the [native modal reference](examples/NativeReference.vue).

## Modal surface and action placement

The modal uses Nuxt’s generated `ui.modal` content, title, body, footer and close slots. The
close affordance uses `ui.icons.close`. The browser backdrop uses Nuxt’s
elevated-background color at 75% opacity. Set the browser `::backdrop` to
override it. The `ui.modal.overlay` classes apply to native Nuxt overlays.

## Owned popups and region isolation

The dialog owns the top layer, width, and popup target. The inner `[data-slot="content"]`
receives `ui.modal.content`. Apply content selectors to that inner surface. Its
header/body/footer dividers stay independent of teleported selects and tooltips. Verify
popup focus, divider layout, and centering after changing slot styles.

<a id="shared-modal-width"></a>

See `docs/guides/modals.md#responsive-width` in Core for width options.

## Content-owned scrolling

The generated modal body is shrinkable in content-owned mode. The native surface and
viewport clearance remain in effect. See `docs/api/components/UiModal.md` in Core for
selecting the scroll owner.
