<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import { computed } from 'vue'
  import {
    useUiNativeTabList,
    type UiTabsViewProps,
  } from '@uninterface/uninterface/backend'
  import UTabs from '@nuxt/ui/components/Tabs.vue'
  import UButton from '@nuxt/ui/components/Button.vue'
  import UIcon from '@nuxt/ui/components/Icon.vue'
  import CommandButton from './UiButton.vue'
  import CommandMenu from './UiMenu.vue'
  import { useControlSize } from './controlSize'
  import CloseIcon from './icons/close.vue'
  import MoreIcon from './icons/more.vue'
  import { tv } from '@nuxt/ui/utils/tv'
  import { useAppConfig } from '#imports'
  import { useComponentProps } from '@nuxt/ui/composables/useComponentProps'
  import selectTheme from '#build/ui/select'
  const pickerSize = useControlSize('UiSelect')
  // Keep Select's theme and arrow on the browser's system picker.
  const config = useAppConfig()
  const defaults = useComponentProps('select', {
    variant: undefined as string | undefined,
    color: undefined as string | undefined,
  })
  const tabDefaults = useComponentProps('tabs', {
    variant: undefined as string | undefined,
  })
  const pickerTheme = computed(() => {
    const theme = tv({
      extend: selectTheme,
      ...config.ui?.select,
    }) as unknown as (options: Record<string, unknown>) => {
      base(): string
      trailing(): string
      trailingIcon(): string
    }
    return theme({
      size: pickerSize.value,
      variant: defaults.variant,
      color: defaults.color,
      trailing: true,
    })
  })
  const props = defineProps<UiTabsViewProps>()
  const emit = defineEmits<{ select: [key: string] }>()
  const {
    picker,
    focusTab,
    blur,
    current,
    choose,
    actions,
    menu,
    menuOpen,
    menuView,
    pickerActions,
    hasMenu,
    activateCommand,
    closeButton,
    closeLayer,
    closable,
    close,
    root,
    keydown,
    focusin,
  } = useUiNativeTabList(props, (key) => emit('select', key))
  const nativeItems = computed(() =>
    props.items.map((item) => ({
      ...item,
      value: item.key,
      ui: { trigger: item.closeLabel ? 'nuxt-tab-closable' : undefined },
    })),
  )
  function select(value: string | number) {
    emit('select', String(value))
  }
  import { ConfigProvider } from 'reka-ui'
  import { useNativeDirection } from './nativeDirection'
  const direction = useNativeDirection(() => root.value)
  defineExpose({ focusTab })
</script>
<template>
  <div
    ref="root"
    class="nuxt-tabs"
    @keydown.capture="keydown"
    @focusin="focusin"
    :class="{ 'nuxt-tabs-with-actions': pickerActions }"
    @focusout="blur"
  >
    <div
      v-if="pickerId"
      class="nuxt-tab-picker"
    >
      <select
        ref="picker"
        :id="pickerId"
        class="nuxt-control-focus"
        :class="pickerTheme.base()"
        :aria-label="label"
        :title="current?.text"
        :aria-controls="current?.panelId"
        :value="current?.key"
        :disabled="items.every((item) => item.disabled)"
        @focus="observeFocus?.(current?.key)"
        @change="choose"
      >
        <option
          v-for="item in items"
          :key="item.key"
          :value="item.key"
          :disabled="item.disabled"
          :selected="item.selected"
        >
          {{ item.text }}
        </option>
      </select>
      <span
        :class="pickerTheme.trailing()"
        aria-hidden="true"
      >
        <UIcon
          :name="config.ui?.icons.chevronDown"
          :class="pickerTheme.trailingIcon()"
        />
      </span>
    </div>
    <ConfigProvider
      v-else
      :dir="direction"
    >
      <UTabs
        :items="nativeItems"
        :model-value="items.find((item) => item.selected)?.key"
        :orientation="orientation"
        activation-mode="manual"
        :content="false"
        :ui="{ trigger: 'nuxt-control-focus' }"
        @update:model-value="select"
      >
        <template #default="{ item }"><slot :item="item" /></template>
      </UTabs>
    </ConfigProvider>
    <div
      v-if="closable.length"
      ref="closeLayer"
      class="nuxt-tab-buttons"
    >
      <div
        v-for="item in closable"
        :key="item.opening ?? item.key"
      >
        <UButton
          v-bind="closeButton(item.key)"
          type="button"
          color="neutral"
          variant="ghost"
          size="xs"
          square
          class="nuxt-control-focus"
          :class="{
            'nuxt-selected-close':
              item.selected && tabDefaults.variant !== 'link',
          }"
        >
          <CloseIcon
            width="1rem"
            height="1rem"
            aria-hidden="true"
          />
        </UButton>
      </div>
    </div>
    <div
      v-if="pickerActions || hasMenu"
      ref="actions"
      class="nuxt-tab-commands"
    >
      <CommandButton
        v-if="pickerId && current?.closeLabel"
        :key="current.opening ?? current.key"
        type="button"
        variant="icon"
        :loading="false"
        loading-label=""
        :aria-label="current.closeLabel"
        :aria-disabled="current.closing"
        @click="close(current.key)"
      >
        <template #icon>
          <CloseIcon
            width="1.25em"
            height="1.25em"
          />
        </template>
      </CommandButton>
      <CommandMenu
        ref="menuView"
        v-if="hasMenu"
        :binding="menu"
        @open="menuOpen = true"
        @close="menuOpen = false"
        @activate="activateCommand"
      >
        <template
          v-if="pickerId"
          #host="{ buttonTrigger }"
        >
          <CommandButton
            v-bind="buttonTrigger"
            type="button"
            variant="icon"
            :loading="false"
            loading-label=""
            :aria-label="actionsLabel"
          >
            <template #icon>
              <MoreIcon
                width="1.25em"
                height="1.25em"
              />
            </template>
          </CommandButton>
        </template>
        <template #entry="{ entry }">{{ entry.label }}</template>
      </CommandMenu>
    </div>
  </div>
</template>
