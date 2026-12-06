<script setup lang="ts">
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import UEmpty from '@nuxt/ui/components/Empty.vue'
  import type { UiEmptyViewProps } from '@uninterface/uninterface/backend'
  defineOptions({ inheritAttrs: false })
  defineProps<UiEmptyViewProps>()
  function emptyAttributes(attrs: Record<string, unknown>) {
    const { title, ...forwarded } = uiNativeAttributes(attrs, 'root')
    // Vue's attr modifier delivers the advisory title to the root, past UEmpty's title prop.
    return { ...forwarded, '^title': title }
  }
</script>
<template>
  <UEmpty
    v-bind="emptyAttributes($attrs)"
    variant="naked"
    class="nuxt-empty"
  >
    <template #description>
      <slot>{{ label }}</slot>
    </template>
    <template
      v-if="$slots.icon"
      #leading
    >
      <slot name="icon" />
    </template>
    <template
      v-if="$slots.actions"
      #actions
    >
      <slot name="actions" />
    </template>
  </UEmpty>
</template>
