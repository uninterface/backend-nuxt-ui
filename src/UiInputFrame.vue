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
  import { useAttrs } from 'vue'
  import { provideNumberInputPresentation } from './numberInputPresentation'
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
  const viewAttrs = useAttrs()
  const numeric = 'data-ui-number-input' in viewAttrs
  const size = useControlSize(numeric ? 'UiNumberInput' : 'UiInputFrame')
  const number = numeric
    ? provideNumberInputPresentation(
        () => viewAttrs['data-ui-number-input'] === 'split',
        () => size.value,
        () => invalid.value,
        () => props.binding.disabled,
      )
    : undefined
  const { classes } = useInputSurface(
    () => size.value,
    () => invalid.value,
  )
</script>
<template>
  <div
    v-bind="{ ...$attrs, ...attrs }"
    :class="
      number
        ? ['nuxt-input-frame', number.ui.root(), number.ui.base()]
        : ['nuxt-input-frame', classes]
    "
    :data-disabled="binding.disabled ? '' : undefined"
    :aria-describedby="description"
  >
    <slot name="leading" />
    <slot />
    <slot name="trailing" />
  </div>
</template>
