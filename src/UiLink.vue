<script setup lang="ts">
  import {
    uiNativeAttributes,
    useUiZView,
  } from '@uninterface/uninterface/backend'
  useUiZView()

  import type { UiLinkViewProps } from '@uninterface/uninterface/backend'
  import ULink from '@nuxt/ui/components/Link.vue'

  defineOptions({ inheritAttrs: false })
  const props = defineProps<UiLinkViewProps>()
  // ULink reserves type for buttons and treats an empty href as absent.
  // Vue's ^ prefix passes these values to the anchor as native attributes.
  function destinationAttrs(attrs: Record<string, unknown>) {
    const {
      type,
      'aria-current': current,
      ...forwarded
    } = uiNativeAttributes(attrs, 'anchor')
    return {
      ...forwarded,
      'aria-current': props.current ? 'page' : current,
      ...(props.href === undefined || type === undefined
        ? {}
        : { '^type': type }),
      ...(props.href === '' ? { '^href': '' } : {}),
    }
  }
</script>
<template>
  <ULink
    v-bind="destinationAttrs($attrs)"
    :href="href"
    :aria-disabled="disabled || undefined"
    :disabled="disabled"
    :raw="unstyled"
    :as="
      unstyled || href === '' || (disabled && $attrs.role === 'link')
        ? 'a'
        : undefined
    "
    :class="
      unstyled
        ? 'unstyled-link'
        : color
          ? `text-${color === 'danger' ? 'error' : color === 'info' ? 'info' : color}`
          : undefined
    "
  >
    <slot name="icon" />
    <slot />
  </ULink>
</template>

<style scoped>
  .unstyled-link {
    display: block;
    color: inherit;
    text-decoration: none;
  }
  .unstyled-link:hover,
  .unstyled-link:active {
    color: inherit;
    text-decoration: none;
  }
  .unstyled-link:focus-visible:has([data-ui-card-link-focus-visible]) {
    outline: none;
  }
  .unstyled-link[aria-disabled='true'] {
    cursor: not-allowed;
  }
</style>
