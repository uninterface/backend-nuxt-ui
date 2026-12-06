<script setup lang="ts">
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  defineOptions({ inheritAttrs: false })
  import type { UiBadgeViewProps } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  defineProps<UiBadgeViewProps>()
  const controlSize = useControlSize('UiBadge')
  import UBadge from '@nuxt/ui/components/Badge.vue'
</script>
<template>
  <UBadge
    v-bind="uiNativeAttributes($attrs, 'root')"
    as="span"
    class="nuxt-badge"
    :color="color === 'danger' ? 'error' : color"
    :variant="variant === 'filled' ? 'solid' : variant"
    :size="controlSize"
  >
    <slot />
  </UBadge>
</template>
