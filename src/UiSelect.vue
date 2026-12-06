<script setup lang="ts">
  import { onDeactivated, shallowRef as zRef } from 'vue'
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import { useUiOverlayTarget } from '@uninterface/uninterface/backend'
  const overlayTarget = useUiOverlayTarget()
  import { useUiFieldFailure } from '@uninterface/uninterface/backend'
  import { useUiFieldDescription } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  import { focusUiTarget } from '@uninterface/uninterface/backend'
  import { ConfigProvider } from 'reka-ui'
  import { useNativeDirection } from './nativeDirection'
  import { computed, onBeforeUnmount, ref } from 'vue'
  import USelect from '@nuxt/ui/components/Select.vue'
  import { selectEscape } from './selectEscape'
  import { useSelectTriggerAttributes } from './selectTriggerAttributes'
  import { useFieldPresentation } from './fieldPresentation'
  useFieldPresentation()
  import type {
    UiSelectViewProps,
    UiSelectViewSlots,
  } from '@uninterface/uninterface/backend'

  defineOptions({ inheritAttrs: false })
  const props = defineProps<UiSelectViewProps>()
  defineSlots<UiSelectViewSlots>()
  const invalidPresentation = useUiFieldFailure(() => props.binding)
  const emit = defineEmits<{
    update: [value: string]
    blur: []
    requestLoad: []
  }>()
  const opened = ref(false)
  const { dismiss, escapeContent } = selectEscape(opened)
  const select = ref<{ triggerRef?: HTMLElement; viewportRef?: HTMLElement }>()
  const triggerAttributes = useSelectTriggerAttributes(
    () => select.value?.triggerRef,
  )
  const direction = useNativeDirection(
    () => select.value?.triggerRef?.parentElement ?? undefined,
  )
  let blurTimer: ReturnType<typeof setTimeout> | undefined
  function checkBlur() {
    clearTimeout(blurTimer)
    // Nuxt UI reports blur whenever its popup closes, including Escape with
    // focus returning to the trigger. Wait for that restoration and report
    // only an actual exit from the complete widget.
    blurTimer = setTimeout(() => {
      const active = document.activeElement
      if (
        !select.value?.triggerRef?.contains(active) &&
        !select.value?.viewportRef?.contains(active)
      )
        emit('blur')
    }, 0)
  }
  onBeforeUnmount(() => clearTimeout(blurTimer))
  // Reka reserves an empty string for clearing. Encode all business keys so
  // an empty key and a status candidate remain outside that widget namespace.
  const encode = (value: string) => `value:${value}`
  const placeholder = computed(
    () =>
      props.value === '' &&
      props.options.find((option) => option.value === '' && option.hidden)
        ?.label,
  )
  const label = computed(
    () =>
      props.options.find((option) => option.value === props.value)?.label ??
      props.value,
  )
  const items = computed(() => {
    if (!props.available)
      return [{ value: 'status:', label: props.status.message, disabled: true }]
    const result: {
      value?: string
      label: string
      disabled?: boolean
      type?: 'label'
    }[] = []
    let group: string | undefined
    for (const option of props.options) {
      if (option.hidden) continue
      if (option.group !== group && option.group !== undefined)
        result.push({ type: 'label', label: option.group })
      group = option.group
      result.push({
        value: encode(option.value),
        label: option.label,
        disabled: option.disabled,
      })
    }
    return result
  })
  function requestLoad() {
    if (!props.binding.disabled) emit('requestLoad')
  }
  function keydown(event: KeyboardEvent) {
    if (
      ['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' ', 'F4'].includes(
        event.key,
      ) ||
      (event.key.length === 1 && !event.ctrlKey && !event.metaKey)
    )
      requestLoad()
  }
  function update(value: unknown) {
    if (
      typeof value !== 'string' ||
      !value.startsWith('value:') ||
      props.binding.disabled ||
      !props.available
    )
      return
    const selected = value.slice('value:'.length)
    if (
      props.options.some(
        (option) =>
          option.value === selected && !option.hidden && !option.disabled,
      )
    )
      emit('update', selected)
  }
  function open(value: boolean) {
    opened.value = value
    if (value) requestLoad()
  }
  defineExpose({
    focus: () =>
      focusUiTarget(
        () => select.value?.triggerRef,
        () => props.binding.disabled,
      ),
  })
  const description = useUiFieldDescription(() => props.binding, 'replace-help')
  const controlSize = useControlSize('UiSelect')
  import { useUiZPopup } from '@uninterface/uninterface/backend'
  import { popupTarget, controlledPopup } from './zOrder'
  useUiZPopup(() => popupTarget(select.value?.viewportRef), {
    source: 'UiSelect choices',
  })
  onDeactivated(() => {
    opened.value = false
  })
</script>
<template>
  <ConfigProvider :dir="direction">
    <USelect
      ref="select"
      :portal="overlayTarget ?? true"
      :content="escapeContent"
      v-bind="triggerAttributes()"
      :id="binding.id"
      class="w-full nuxt-control-focus"
      :color="invalidPresentation ? 'error' : undefined"
      :highlight="invalidPresentation"
      :size="controlSize"
      :ui="
        $slots.option && available ? { itemWrapper: 'flex-none' } : undefined
      "
      :model-value="
        placeholder !== false && placeholder !== undefined ? '' : encode(value)
      "
      :placeholder="placeholder || undefined"
      :loading="status.pending"
      :multiple="false"
      :items="items"
      :open="opened"
      :disabled="binding.disabled"
      :required="binding.required"
      :aria-busy="binding.validating || status.pending || undefined"
      :aria-required="binding.required || undefined"
      :aria-invalid="binding.invalid || undefined"
      :aria-describedby="
        [
          description,
          status.message ? `${binding.id}-source-status` : undefined,
          $slots.value ? `${binding.id}-selected-label` : undefined,
        ]
          .filter(Boolean)
          .join(' ') || undefined
      "
      @pointerdown="requestLoad"
      @click="requestLoad"
      @keydown.capture="dismiss"
      @keydown="keydown"
      @update:open="open"
      @update:model-value="update"
      @blur="checkBlur"
      @focusout="checkBlur"
    >
      <!-- Keep Reka's SelectItemText reserved for the option name and type-ahead. -->
      <template
        v-if="$slots.option"
        #item-leading="{ item }"
      >
        <span
          v-if="item.value?.startsWith('value:')"
          class="min-w-0 flex-1 truncate"
          aria-hidden="true"
        >
          <slot
            name="option"
            :value="item.value.slice(6)"
            :label="item.label"
            :disabled="item.disabled"
          />
        </span>
      </template>
      <template #item-label="{ item }">
        <span
          :class="{
            'sr-only': $slots.option && item.value?.startsWith('value:'),
          }"
          :data-uninterface-key="
            item.value?.startsWith('value:') ? item.value.slice(6) : undefined
          "
        >
          {{ item.label }}
        </span>
      </template>
      <template
        v-if="placeholder === false || placeholder === undefined"
        #default
      >
        <span
          v-if="$slots.value"
          aria-hidden="true"
        >
          <slot name="value" />
        </span>
        <template v-else>{{ label }}</template>
      </template>
    </USelect>
  </ConfigProvider>
  <span
    v-if="$slots.value"
    :id="`${binding.id}-selected-label`"
    class="sr-only"
  >
    {{ label }}
  </span>
  <span
    :id="`${binding.id}-source-status`"
    :data-uninterface-source-state="status.state"
    class="sr-only nuxt-select-status"
    role="status"
    aria-live="polite"
  >
    {{ status.message }}
  </span>
</template>
