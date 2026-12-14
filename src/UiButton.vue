<script setup lang="ts">
  import { UiButtonHost } from '@uninterface/uninterface/backend'
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import { useControlSize } from './controlSize'
  import {
    focusUiTarget,
    useUiButtonPresentation,
  } from '@uninterface/uninterface/backend'
  import { computed, inject, ref, useAttrs } from 'vue'
  import UButton from '@nuxt/ui/components/Button.vue'
  import { numberInputPresentationKey } from './numberInputPresentation'
  import type { UiButtonViewProps } from '@uninterface/uninterface/backend'
  defineOptions({ inheritAttrs: false })
  const props = withDefaults(defineProps<UiButtonViewProps>(), {
    color: 'secondary',
  })
  const color = computed(() =>
    props.color === 'danger' ? 'error' : props.color,
  )
  const element = ref<{ $el: HTMLElement }>()
  defineExpose({
    focus: () =>
      focusUiTarget(
        () => element.value?.$el,
        () => Boolean(props.disabled || props.loading),
      ),
  })
  const {
    variant: buttonVariant,
    width: buttonWidth,
    iconOnly,
    hint,
  } = useUiButtonPresentation(props, { collectionActionVariant: 'bordered' })
  const controlSize = useControlSize('UiButton')
  const attrs = useAttrs()
  const numberInput = inject(numberInputPresentationKey, undefined)
  const stepAction =
    attrs['data-ui-number-step'] === 'increase'
      ? 'increment'
      : attrs['data-ui-number-step'] === 'decrease'
        ? 'decrement'
        : undefined
  const number = stepAction ? numberInput : undefined
</script>
<template>
  <UiButtonHost
    :status="loading ? loadingLabel : ''"
    status-class="sr-only nuxt-button-status"
    :class="number && stepAction ? number.ui[stepAction]() : 'nuxt-button-host'"
    :data-slot="number ? stepAction : undefined"
    :data-ui-button-width="buttonWidth()"
    :data-ui-control-frame="frame?.owner"
  >
    <UButton
      :block="
        buttonWidth() === undefined ? undefined : buttonWidth() === 'full'
      "
      :size="number ? number.size : controlSize"
      ref="element"
      v-bind="uiNativeAttributes(attrs, 'button')"
      as="button"
      href=""
      to=""
      :class="number ? 'nuxt-control-focus' : 'nuxt-button nuxt-control-focus'"
      :loading-auto="false"
      :square="Boolean(number) || iconOnly()"
      :icon="number && stepAction ? number.icons[stepAction] : undefined"
      :type="type"
      :form="form"
      :title="hint()"
      :data-ui-button-variant="buttonVariant()"
      :color="number?.color ?? color"
      :variant="
        number
          ? 'link'
          : buttonVariant() === undefined
            ? undefined
            : (
                {
                  filled: 'solid',
                  outline: 'outline',
                  neutral: 'outline',
                  soft: 'soft',
                  text: 'ghost',
                  icon: 'ghost',
                } as const
              )[buttonVariant()!]
      "
      :disabled="disabled || loading"
      :loading="loading"
      :aria-busy="loading || undefined"
    >
      <template
        v-if="$slots.icon && !iconOnly() && !loading"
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
        v-if="iconOnly()"
        class="nuxt-button-icon"
        aria-hidden="true"
      >
        <slot name="icon" />
      </span>
      <span
        v-if="!number || !stepAction || !number.icons[stepAction]"
        class="nuxt-button-label"
        :class="{ 'sr-only nuxt-button-label-hidden': iconOnly() }"
      >
        <slot />
      </span>
    </UButton>
  </UiButtonHost>
</template>
