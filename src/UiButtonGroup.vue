<script setup lang="ts">
  import {
    UiButtonGroupHost,
    useUiZView,
    type UiButtonGroupViewProps,
  } from '@uninterface/uninterface/backend'
  import UFieldGroup from '@nuxt/ui/components/FieldGroup.vue'

  defineProps<UiButtonGroupViewProps>()
  useUiZView()
</script>
<template>
  <UiButtonGroupHost class="nuxt-button-group">
    <UFieldGroup :orientation="orientation">
      <slot />
    </UFieldGroup>
  </UiButtonGroupHost>
</template>
