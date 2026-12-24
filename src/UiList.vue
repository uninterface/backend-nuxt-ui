<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'

  defineOptions({ inheritAttrs: false })
  import { useUiLoadingSurface } from '@uninterface/uninterface/backend'
  import LoadingRegion from './UiLoadingRegion.vue'
  import UButton from '@nuxt/ui/components/Button.vue'
  import UCheckbox from '@nuxt/ui/components/Checkbox.vue'
  import UInputNumber from '@nuxt/ui/components/InputNumber.vue'
  import USelect from '@nuxt/ui/components/Select.vue'
  import { computed } from 'vue'
  import {
    useUiCollectionView,
    type UiListViewProps,
  } from '@uninterface/uninterface/backend'
  import Status from './CollectionStatus.vue'
  const props = defineProps<UiListViewProps>()
  const { root, target, sentinel, rowRef, failure } = useUiCollectionView(props)
  useUiZView({ descendantHost: () => root.value })
  const grid = computed(() =>
    props.columns
      ? `repeat(${props.columns}, minmax(0, 1fr))`
      : props.columnWidth
        ? `repeat(auto-fit, minmax(min(100%, ${props.columnWidth}), 1fr))`
        : undefined,
  )
  const loadingSurface = useUiLoadingSurface(() => root.value)
</script>
<template>
  <div
    class="nuxt-collection-frame"
    :data-collection-full="height === 'full' || undefined"
  >
    <div
      ref="root"
      v-bind="$attrs"
      class="nuxt-collection"
      :data-full="height === 'full' || undefined"
      :data-loading-empty="(loading && rows.length === 0) || undefined"
      :data-scroll="scroll"
      :role="scroll !== 'none' ? 'region' : undefined"
      :aria-label="scroll !== 'none' ? label : undefined"
      :tabindex="scroll !== 'none' ? 0 : undefined"
    >
      <ul
        ref="target"
        class="nuxt-list"
        :style="{ gridTemplateColumns: grid }"
        :aria-label="label"
        :aria-busy="busy"
        tabindex="-1"
      >
        <li
          v-for="row in rows"
          :key="row.key"
          data-ui-collection-row
          :aria-current="row.context.current || undefined"
          :ref="(element) => rowRef(row.key, element)"
          :data-selectable="selection !== 'none' || undefined"
        >
          <div
            v-if="selection !== 'none'"
            class="nuxt-list-selection"
          >
            <input
              v-if="row?.radio"
              type="radio"
              :aria-label="row.selectLabel"
              :checked="row.context.selected"
              :disabled="
                row.context.selectionPending || !row.context.selectable
              "
              @change="row.context.requestSelected(true)"
            />
            <UCheckbox
              v-else
              :aria-label="row.selectLabel"
              :aria-busy="row.context.selectionPending || undefined"
              :model-value="
                row.context.checkState === 'mixed'
                  ? 'indeterminate'
                  : row.context.selected
              "
              :disabled="
                row.context.selectionPending || !row.context.selectable
              "
              @update:model-value="row.context.requestSelected($event === true)"
            />
          </div>
          <div class="nuxt-list-content">
            <slot :row="row" />
            <p v-if="row.issue">{{ row.issue }}</p>
          </div>
        </li>
      </ul>
      <div
        v-if="infinite"
        ref="sentinel"
        aria-hidden="true"
        class="nuxt-collection-sentinel"
      />
      <div
        v-if="failed && failurePlacement === 'append' && !loading"
        ref="failure"
        class="nuxt-collection-failure"
        data-collection-failure="append"
      >
        <slot
          name="infinity-error"
          :error="error!"
          :retry="retry"
          :can-retry="canRetry"
        />
      </div>
      <Status v-bind="props">
        <template
          v-if="$slots['infinity-loading']"
          #infinity-loading="values"
        >
          <slot
            name="infinity-loading"
            v-bind="values"
          />
        </template>
        <template
          v-if="$slots['infinity-complete']"
          #infinity-complete="values"
        >
          <slot
            name="infinity-complete"
            v-bind="values"
          />
        </template>

        <template
          v-if="$slots.empty"
          #empty="values"
        >
          <slot
            name="empty"
            v-bind="values"
          />
        </template>
      </Status>
    </div>
  </div>
  <LoadingRegion
    :surface="loadingSurface"
    :loading="loading"
    :label="message"
    :announce="false"
    :manage-busy="false"
  />
</template>
