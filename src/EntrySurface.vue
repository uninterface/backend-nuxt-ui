<script setup lang="ts">
  import { useUiZPopup } from '@uninterface/uninterface/backend'
  import { popupTarget } from './zOrder'
  import { computed, ref, nextTick } from 'vue'
  import {
    DropdownMenuContent,
    DropdownMenuSubContent,
    injectNavigationMenuContext,
  } from 'reka-ui'
  import {
    useUiMenuPopup,
    useUiMenuPoint,
  } from '@uninterface/uninterface/backend'
  import { useMenuTheme } from './menuTheme'
  const props = defineProps<{
    sub?: boolean
    label: string
    parentKey?: string
    pending?: boolean
    anchor?: HTMLElement
    point?: { x: number; y: number }
    inline?: boolean
  }>()
  const emit = defineEmits<{ close: [] }>()
  const element = ref<HTMLElement>()
  const popup = useUiMenuPopup(element)
  useUiZPopup(() => (props.inline ? undefined : popupTarget(element.value)), {
    scope: true,
    scopeActive: () => !props.inline,
    source: 'menu popup',
  })
  const navigation = injectNavigationMenuContext(null)
  // Submenus are teleported outside NavigationMenu's content and viewport.
  // Share its native hover timer so entering a descendant cancels dismissal,
  // and leaving the whole popup tree still closes with the native delay.
  function pointerEnter(event: PointerEvent) {
    if (props.sub && event.pointerType === 'mouse')
      navigation?.onContentEnter(navigation.modelValue.value)
  }
  function pointerLeave(event: PointerEvent) {
    if (props.sub && event.pointerType === 'mouse') navigation?.onContentLeave()
  }
  function itemPointerLeave(event: PointerEvent) {
    const surface = element.value
    const item = event.target
    if (
      props.inline ||
      event.pointerType !== 'mouse' ||
      !surface ||
      !(item instanceof HTMLElement) ||
      !item.matches('[role^="menuitem"]')
    )
      return
    const focused = surface.ownerDocument.activeElement
    // Reka focuses this surface when a highlighted item loses its hover.
    // A viewport change can trigger that leave while focus is in an open child.
    if (!surface.contains(focused) && popup.contains(focused))
      event.stopPropagation()
  }
  const ui = useMenuTheme()
  const effectivePoint = useUiMenuPoint(
    () => props.point,
    () => props.anchor,
  )
  const reference = computed(() => {
    const point = effectivePoint.value
    return point
      ? {
          getBoundingClientRect: () => new DOMRect(point.x, point.y, 0, 0),
          contextElement: props.anchor,
        }
      : props.anchor
  })
  function keyboard(event: KeyboardEvent) {
    if (event.key !== 'Escape' || props.inline) return
    const child = (event.target as HTMLElement).closest(
      '[data-entry-key][aria-expanded]',
    )
    // An open child trigger handles its own Escape in EntryBranch.
    if (child?.getAttribute('aria-expanded') === 'true') return
    // Reka UI 2.11 keeps MenuSubContent mounted during its exit animation.
    // A second Escape on the collapsed trigger can still reach the child's
    // window listener, which closes the root without restoring host focus.
    // https://github.com/unovue/reka-ui/blob/v2.11.0/packages/core/src/Menu/MenuSubContent.vue
    if (!props.sub && !child) return
    event.preventDefault()
    event.stopImmediatePropagation()
    if (props.sub) {
      const trigger = document.getElementById(
        (event.currentTarget as HTMLElement)?.getAttribute('aria-labelledby') ??
          '',
      )
      emit('close')
      nextTick(() => trigger?.focus())
    } else emit('close')
  }
</script>
<template>
  <component
    :is="sub ? DropdownMenuSubContent : DropdownMenuContent"
    :ref="
      (instance: any) => {
        element = instance?.$el
      }
    "
    :reference="sub ? undefined : reference"
    :aria-label="label"
    :aria-busy="pending || undefined"
    :data-parent="parentKey"
    data-slot="content"
    :class="ui.content()"
    :side-offset="sub ? 0 : 8"
    :collision-padding="8"
    loop
    @pointerenter="pointerEnter"
    @pointerleave="pointerLeave"
    @pointerleave.capture="itemPointerLeave"
    @keydown.capture="keyboard"
    @escape-key-down="
      (event: KeyboardEvent) => {
        if (!sub) {
          event.preventDefault()
          emit('close')
        }
      }
    "
    @close-auto-focus.prevent
    @interact-outside="
      (event: Event) => {
        if (inline || anchor?.contains(event.target as Node))
          event.preventDefault()
      }
    "
  >
    <slot />
  </component>
</template>
