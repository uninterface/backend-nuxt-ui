<script setup lang="ts">
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import { useUiFieldFailure } from '@uninterface/uninterface/backend'
  import { useUiFieldDescription } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  import { ref } from 'vue'
  import { focusUiTarget } from '@uninterface/uninterface/backend'
  import { useFieldPresentation } from './fieldPresentation'
  import CheckableFeedback from './CheckableFeedback.vue'
  const { field, feedback } = useFieldPresentation(true)
  import USwitch from '@nuxt/ui/components/Switch.vue'
  import type { UiSwitchViewProps } from '@uninterface/uninterface/backend'
  defineOptions({ inheritAttrs: false })
  const props = defineProps<UiSwitchViewProps>()
  const invalidPresentation = useUiFieldFailure(() => props.binding)
  defineEmits<{ update: [value: boolean] }>()
  const checkbox = ref<{ $el: HTMLElement }>()
  defineExpose({
    focus: () =>
      focusUiTarget(
        () => checkbox.value?.$el?.querySelector('[role="switch"]'),
        () => props.binding.disabled,
      ),
  })
  const description = useUiFieldDescription(() => props.binding, 'replace-help')
  const controlSize = useControlSize('UiSwitch')
</script>
<template>
  <USwitch
    ref="checkbox"
    v-bind="uiNativeAttributes($attrs, 'select')"
    :id="binding.id"
    :model-value="value"
    :color="invalidPresentation ? 'error' : undefined"
    :highlight="invalidPresentation"
    :disabled="binding.disabled"
    @click="readonly && $event.preventDefault()"
    :size="controlSize"
    :label="field?.label"
    :aria-readonly="readonly || undefined"
    :ui="{
      base: 'nuxt-control-focus',
      label: field
        ? field.requiredLabel
          ? `nuxt-required${field.markerPosition === 'prefix' ? ' nuxt-required-prefix' : ''}`
          : 'after:content-none'
        : undefined,
    }"
    :aria-busy="binding.validating || undefined"
    :aria-required="binding.required || undefined"
    :aria-describedby="description"
    :aria-invalid="binding.invalid || undefined"
    @update:model-value="$emit('update', $event === true)"
  >
    <template
      v-if="feedback?.help || feedback?.issue"
      #description
    >
      <CheckableFeedback
        :id="binding.id"
        :feedback="feedback!"
      />
    </template>
  </USwitch>
</template>
