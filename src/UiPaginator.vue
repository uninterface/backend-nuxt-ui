<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()
  import {
    useUiCollectionFooterNavigation,
    useUiCollectionFooterCompact,
  } from '@uninterface/uninterface/backend'
  const footerCompact = useUiCollectionFooterCompact()

  import UButton from '@nuxt/ui/components/Button.vue'
  import UPagination from '@nuxt/ui/components/Pagination.vue'
  import type { ButtonProps } from '@nuxt/ui/components/Button.vue'
  import { computed } from 'vue'
  import { useUiResponsive } from '@uninterface/uninterface'
  import { useAppConfig } from '#imports'
  import { useLocale } from '@nuxt/ui/composables/useLocale'
  import { useComponentProps } from '@nuxt/ui/composables/useComponentProps'
  import { tv } from '@nuxt/ui/utils/tv'
  import theme from '#build/ui/pagination'
  import type { UiPaginatorViewProps } from '@uninterface/uninterface/backend'
  const props = defineProps<UiPaginatorViewProps>()
  const footerWidth = useUiCollectionFooterNavigation(
    () => (4 + Math.min(props.pageCount ?? 1, 5)) * 2.5,
    () => 14 + Math.max(0, String(props.page ?? 1).length - 1) * 0.65,
  )
  const compact = computed(
    () => footerCompact?.value ?? context.value === 'mobile',
  )
  const numbered = computed(
    () =>
      props.page !== undefined &&
      props.pageCount !== undefined &&
      props.pageCount > 0 &&
      props.page <= props.pageCount &&
      props.total !== undefined &&
      props.canJump,
  )
  const { context } = useUiResponsive()
  const config = useAppConfig()
  const { dir } = useLocale()
  // Reka's default labels are English. Native slots retain the pagination
  // presentation while supplying our localized accessible names.
  const presentation = useComponentProps(
    'pagination',
    {} as {
      siblingCount?: number
      color?: ButtonProps['color']
      variant?: ButtonProps['variant']
      activeColor?: ButtonProps['color']
      activeVariant?: ButtonProps['variant']
      size?: ButtonProps['size']
      ui?: Record<string, string>
      firstIcon?: string
      prevIcon?: string
      nextIcon?: string
      lastIcon?: string
    },
  )
  const controls = computed(() => [
    {
      slot: 'first' as const,
      label: props.firstLabel,
      enabled: props.canFirst,
      run: props.first,
      icon:
        presentation.firstIcon ??
        (dir.value === 'rtl'
          ? config.ui?.icons.chevronDoubleRight
          : config.ui?.icons.chevronDoubleLeft),
    },
    {
      slot: 'prev' as const,
      label: props.previousLabel,
      enabled: props.canPrevious,
      run: props.previous,
      icon:
        presentation.prevIcon ??
        (dir.value === 'rtl'
          ? config.ui?.icons.chevronRight
          : config.ui?.icons.chevronLeft),
    },
    {
      slot: 'next' as const,
      label: props.nextLabel,
      enabled: props.canNext,
      run: props.next,
      icon:
        presentation.nextIcon ??
        (dir.value === 'rtl'
          ? config.ui?.icons.chevronLeft
          : config.ui?.icons.chevronRight),
    },
    {
      slot: 'last' as const,
      label: props.lastLabel,
      enabled: props.canLast,
      run: props.last,
      icon:
        presentation.lastIcon ??
        (dir.value === 'rtl'
          ? config.ui?.icons.chevronDoubleLeft
          : config.ui?.icons.chevronDoubleRight),
    },
  ])
  const ui = computed(() =>
    (
      tv({
        extend: theme,
        ...config.ui?.pagination,
      }) as unknown as () => Record<
        string,
        (options?: Record<string, unknown>) => string
      >
    )(),
  )
</script>
<template>
  <nav
    class="nuxt-paginator"
    :data-compact="compact ? '' : undefined"
    :aria-label="label"
    :aria-busy="pending"
  >
    <UPagination
      v-if="numbered"
      as="div"
      :show-controls="true"
      :show-edges="false"
      :page="page"
      :total="total"
      :items-per-page="acceptedPageSize"
      :disabled="pending"
      :sibling-count="
        compact
          ? (footerWidth ?? 0) >= 360
            ? 1
            : 0
          : (presentation.siblingCount ?? 2)
      "
      @update:page="goTo"
    >
      <template
        v-for="control in controls"
        :key="control.slot"
        #[control.slot]
      >
        <UButton
          :aria-label="control.label"
          :icon="control.icon"
          :color="presentation.color ?? 'neutral'"
          :variant="presentation.variant ?? 'outline'"
          :size="presentation.size"
        />
      </template>
      <template #item="{ item, page: current }">
        <UButton
          v-if="item.type === 'page'"
          :aria-label="pageName(item.value)"
          :label="String(item.value)"
          :color="
            current === item.value
              ? (presentation.activeColor ?? 'primary')
              : (presentation.color ?? 'neutral')
          "
          :variant="
            current === item.value
              ? (presentation.activeVariant ?? 'solid')
              : (presentation.variant ?? 'outline')
          "
          :size="presentation.size"
          :ui="{ label: ui.label({ class: presentation.ui?.label }) }"
          square
        />
      </template>
    </UPagination>
    <div
      v-else
      :class="ui.root({ class: presentation.ui?.root })"
    >
      <div :class="ui.list({ class: presentation.ui?.list })">
        <template
          v-for="control in controls"
          :key="control.slot"
        >
          <span
            v-if="control.slot === 'next' && pageLabel"
            :aria-label="pageLabel"
          >
            {{ compact ? page : pageLabel }}
          </span>
          <UButton
            type="button"
            :class="
              ui[control.slot]({ class: presentation.ui?.[control.slot] })
            "
            :disabled="!control.enabled"
            :aria-label="control.label"
            :icon="control.icon"
            :color="presentation.color ?? 'neutral'"
            :variant="presentation.variant ?? 'outline'"
            :size="presentation.size"
            @click="control.run"
          />
        </template>
      </div>
    </div>
  </nav>
</template>
