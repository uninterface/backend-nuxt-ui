<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import type { UiBadgeViewProps } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  defineProps<UiBadgeViewProps>()
  const controlSize = useControlSize('UiBadge')
  import UBadge from '@nuxt/ui/components/Badge.vue'
</script>
<template>
  <UBadge
    class="nuxt-badge"
    :color="color === 'danger' ? 'error' : color"
    :variant="variant === 'filled' ? 'solid' : variant"
    :size="controlSize"
  >
    <slot />
  </UBadge>
</template>
