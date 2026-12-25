<script setup lang="ts">
  import UButton from '@nuxt/ui/components/Button.vue'
  import { useAppConfig } from '#imports'
  const config = useAppConfig()
  defineProps<{
    depth: number
    label: string
    expanded: boolean
    branch: boolean
    disabled: boolean
    current: boolean
    busy: boolean
  }>()
  defineEmits<{ toggle: [] }>()
</script>
<template>
  <div
    data-ui-move-node
    class="nuxt-ui-tree-cell"
    :style="{ '--nuxt-ui-tree-level': depth - 1 }"
    :aria-current="current || undefined"
    :aria-busy="busy || undefined"
  >
    <UButton
      v-if="branch"
      data-ui-tree-disclosure
      :aria-expanded="expanded"
      :aria-label="label"
      :disabled="disabled"
      @click.stop="$emit('toggle')"
      color="neutral"
      variant="ghost"
      size="xs"
      :icon="config.ui?.icons?.chevronDown ?? 'i-lucide-chevron-down'"
      :ui="{
        base: 'p-1',
        leadingIcon: expanded ? 'size-4 rotate-180' : 'size-4',
      }"
    />
    <span
      v-else
      class="nuxt-ui-tree-branch-space"
    >
      <span class="sr-only">{{ label }}</span>
    </span>

    <slot />
  </div>
</template>
