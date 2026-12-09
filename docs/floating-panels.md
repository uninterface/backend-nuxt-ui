# Floating launchers, docking and resizing

Use [application setup](setup.md). The installed Core guide `docs/guides/floating-panels.md`
covers composition, safe-area positioning, docking, and resize behavior.

## Native integration

The overlay uses Nuxt Drawer theme slots and Vaul’s native drag handle. Docking disables
gesture dismissal and uses the separate resize control. See [drawer
customization](customization.md#drawers-and-popovers) for slots and mask styling.

## Application customization

Use [native theme customization](customization.md) for the surface. The installed Core
floating-panels guide covers changing launcher clearance.

## Limits and verification

Use [native tests](testing.md) to check this adapter. Core’s floating-panels guide covers
viewport bounds and shared acceptance.

## Drawer boundary and depth

Docking uses `--ui-border` and `--shadow-md`. Set these at the application root. The
`ui.drawer` ring configures the native content surface. The separate docking edge follows
those theme variables.
