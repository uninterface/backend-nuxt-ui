<script setup lang="ts">
  import { UiButtonHost } from '@uninterface/uninterface/backend'
  import { provide, ref } from 'vue'
  import {
    useUiZView,
    useUiToggleButtonPresentation,
    focusUiTarget,
    type UiToggleButtonViewProps,
  } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  import UToggle from '@nuxt/ui/components/Toggle.vue'
  import { useFieldGroup } from '@nuxt/ui/composables/useFieldGroup'
  import {
    formFieldInjectionKey,
    inputIdInjectionKey,
  } from '@nuxt/ui/composables/useFormField'

  defineOptions({ inheritAttrs: false })
  const props = defineProps<UiToggleButtonViewProps>()
  defineEmits<{ request: [next: boolean] }>()
  useUiZView()
  const { targetAttrs, width } = useUiToggleButtonPresentation(props)
  const controlSize = useControlSize('UiToggleButton')
  // UFieldGroup joins adjacent native rings. Ghost and soft have no ring.
  const { orientation } = useFieldGroup({})
  // UToggle normally registers with a surrounding UFormField. A mode
  // must never take the editor's name, label association or validation route.
  provide(formFieldInjectionKey, undefined)
  provide(inputIdInjectionKey, ref<string>())
  // UToggle's fragment root is not the button. Its label stays mounted
  // in both icon and text modes, even when the group omits the host span.
  const label = ref<HTMLSpanElement>()
  defineExpose({
    focus: () =>
      focusUiTarget(
        () => label.value?.closest('button'),
        () => props.readonly || props.disabled,
      ),
  })
</script>
<template>
  <UiButtonHost
    :status="loading ? loadingLabel : ''"
    status-class="sr-only nuxt-button-status"
    class="nuxt-button-host"
    :data-ui-button-width="width()"
    :data-ui-control-frame="frame?.owner"
  >
    <UToggle
      v-bind="targetAttrs()"
      type="button"
      :size="controlSize"
      :loading="loading"
      as="button"
      class="nuxt-button nuxt-toggle-button nuxt-control-focus"
      :model-value="pressed"
      :variant="orientation ? 'outline' : undefined"
      :active-variant="orientation ? 'subtle' : undefined"
      :active-color="color === 'danger' ? 'error' : color"
      :block="width() === 'full'"
      :square="iconOnly"
      @update:model-value="$emit('request', $event)"
    >
      <template
        v-if="$slots.icon && !iconOnly && !loading"
        #leading
      >
        <span
          class="nuxt-button-icon"
          aria-hidden="true"
        >
          <slot name="icon" />
        </span>
      </template>
      <span
        v-if="iconOnly"
        class="nuxt-button-icon"
        aria-hidden="true"
      >
        <slot name="icon" />
      </span>
      <span
        ref="label"
        class="nuxt-button-label"
        :class="{ 'sr-only nuxt-button-label-hidden': iconOnly }"
      >
        <slot />
      </span>
    </UToggle>
  </UiButtonHost>
</template>
