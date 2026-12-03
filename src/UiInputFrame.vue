<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import {
    useUiFieldFailure,
    useUiFieldDescription,
    useUiInputFrameSurface,
    type UiInputFrameViewProps,
  } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  import { useInputSurface } from './inputSurface'
  defineOptions({ inheritAttrs: false })
  const props = defineProps<UiInputFrameViewProps>()
  const emit = defineEmits<{ enter: []; leave: [] }>()
  const { attrs, focus } = useUiInputFrameSurface(props, emit)
  defineExpose({ focus })
  const invalid = useUiFieldFailure(() => props.binding)
  const description = useUiFieldDescription(
    () => props.descriptionBinding,
    'replace-help',
  )
  const size = useControlSize('UiInputFrame')
  const { classes } = useInputSurface(
    () => size.value,
    () => invalid.value,
  )
</script>
<template>
  <div
    v-bind="{ ...$attrs, ...attrs }"
    :class="[classes, 'nuxt-input-frame']"
    :data-disabled="binding.disabled ? '' : undefined"
    :aria-describedby="description"
  >
    <slot name="leading" />
    <slot />
    <slot name="trailing" />
  </div>
</template>
