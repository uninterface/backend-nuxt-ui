<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import {
    useUiFieldFailure,
    useUiFieldDescription,
    type UiPreviewRegionViewProps,
  } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  import { useInputSurface } from './inputSurface'
  defineOptions({ inheritAttrs: false })
  const props = defineProps<UiPreviewRegionViewProps>()
  const invalid = useUiFieldFailure(() => props.binding)
  const description = useUiFieldDescription(() => props.binding, 'replace-help')
  const size = useControlSize('UiPreviewRegion')
  const { classes } = useInputSurface(
    () => size.value,
    () => invalid.value,
  )
</script>
<template>
  <div
    v-bind="$attrs"
    :id="binding.id"
    data-ui-preview-region
    :data-extent="extent"
    role="group"
    :aria-label="label"
    :aria-describedby="description"
    :aria-invalid="binding.invalid || undefined"
    :aria-disabled="binding.disabled || undefined"
    :aria-busy="binding.validating || undefined"
    :class="[classes, 'nuxt-ui-preview-region']"
    :data-disabled="binding.disabled ? '' : undefined"
  >
    <div
      class="nuxt-ui-preview-viewport"
      data-preview-viewport
    >
      <slot />
    </div>
  </div>
</template>
