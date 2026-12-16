# Selection, feedback and panels

## Single-select display slots

USelect’s default slot renders selected content. Custom options retain the Reka option
label semantics alongside their authored presentation.

## Multiple selection

USelect multiple renders selections with a compact native UButton for Clear joined through
UFieldGroup. The clear button sits beside the selector trigger. See
`docs/guides/multiple-selection.md` in the installed Core package for composition and
clearing rules.

## Inline feedback and record details

Badges use UBadge. UChip supplies the native indicator dot/count theme. Core’s
`docs/guides/feedback-and-details.md` covers badge, notice and record-detail semantics.

## Tabs and collapsibles

UTabs retains the native indicator and uses manual activation. Collapsibles use Reka
Accordion and generated Nuxt slots, icons and motion. Application `ui.accordion`
configuration applies. See `docs/guides/panels.md` in Core for expansion, lifetime and
focus.

## Collapsible color

Collapsible color requests retain the native v4 Accordion appearance.

<a id="notice-dismissal-and-presentation"></a>

## Notice presentation

UAlert supplies native severity and close presentation. Default, filled, outline and soft
map to subtle, solid, outline and soft. Danger maps to error. See
`docs/guides/feedback-and-details.md#controlled-dismissal` in Core for dismissal.

### Notice action alignment

Text-led rows use the native button inset for alignment. Application theme variants
continue to set the button appearance.

## Toast and notification targets

Both targets support `feedback.floating.v2`. The viewport follows the active
managed modal in the application by default. A managed dialog or native
popover opened inside a delivery delays transfer to a newer modal for the
whole target. If the host closes first, the target and its open interaction
return together to the previous modal or page. A covering modal alone does
not pause expiry. Set `presentation: 'local'` at target creation to keep the
original overlay destination. In both modes the creating scope owns the
deliveries and their lifetime.

Toasts use UToast with the generated Toaster motion. Dark toasts use `--ui-bg-elevated` and
`--ui-border-accented`. Notifications use a native UCard with separate title and action
regions. Both show UProgress for timed delivery. [Notification
elevation](customization.md#notification-card-elevation) describes the card shadow
override. Core’s `docs/guides/toasts-and-notifications.md` covers delivery configuration,
focus and timer policy.

## Key-value allocation

Nuxt’s grid shares an intrinsic label column capped at half the list width. Values use the
remaining space.

## Scrolling content and focus clearance

Nuxt retains control theme focus rules at scrolling edges. See
`docs/guides/scrolling-content.md` in Core for scroll ownership.

## Verification and limits

Use [backend testing](testing.md) for native checks. Verify the rendered appearance with
your application’s theme and locale.
