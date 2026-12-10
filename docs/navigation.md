# Navigation menus in Nuxt UI

Horizontal navigation uses Reka NavigationMenu and the generated Nuxt theme. Vertical trees
use Accordion, and flyouts use DropdownMenu. The horizontal viewport teleports into the
active overlay target and follows its trigger.

For navigation modes, the `end` slot and current-location behavior, see
`docs/guides/navigation-menus.md` in the installed Core package.

## Native width and rail

Horizontal and vertical-tree menus fill the offer. Vertical-popup menus size to
their content. Authored leaf end content uses the native item width while an entry
description remains available to assistive technology.

The icon rail defaults to `3rem` wide with `1.25rem` icons. The
`navigation-rail-inline-size` theme measurement sets the rail width and
aligns the labeled root leading column to its center. Persistent submenu
levels retain the native indentation and guide line. Choose a width that
fits the icon artwork and the row's hit area. For Core versions that
expose the `measurements` option, see **Theme measurements** in the
corresponding Core guide index for application overrides.

## Vertical navbar

The side navbar stacks its groups with Nuxt theme spacing.
