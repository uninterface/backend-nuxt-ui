<script setup lang="ts">
  import { useUiZPart } from '@uninterface/uninterface/backend'
  const vUiZPart = useUiZPart()
  import UCheckbox from '@nuxt/ui/components/Checkbox.vue'
  import { computed } from 'vue'
  import type {
    UiCollectionCardViewProps,
    UiCollectionCardFieldView,
  } from '@uninterface/uninterface/backend'
  const props = defineProps<UiCollectionCardViewProps>()
  const inPlace = (place: UiCollectionCardFieldView['placement']) =>
    props.fields.filter((field) => field.placement === place)
  const hasMedia = computed(() => inPlace('media').length > 0)
</script>
<template>
  <div
    v-if="part === 'header'"
    class="nuxt-collection-card-header"
  >
    <div
      v-if="selection !== 'none'"
      class="nuxt-collection-card-selection"
    >
      <input
        v-if="row?.radio"
        type="radio"
        :aria-label="row.selectLabel"
        :checked="row.context.selected"
        :disabled="row.context.selectionPending || !row.context.selectable"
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
        :disabled="row.context.selectionPending || !row.context.selectable"
        @update:model-value="row.context.requestSelected($event === true)"
      />
    </div>
    <div
      v-if="inPlace('leading').length"
      class="nuxt-collection-card-leading"
    >
      <div
        v-for="field in inPlace('leading')"
        :key="field.key"
        :data-ui-menu-field="field.key"
        v-ui-z-part="field.z"
      >
        <slot
          name="field"
          :field="field"
        />
      </div>
    </div>
    <div class="nuxt-card-title nuxt-collection-card-title">
      <div
        v-for="field in inPlace('title')"
        :key="field.key"
        :data-ui-menu-field="field.key"
        v-ui-z-part="field.z"
      >
        <slot
          name="field"
          :field="field"
        />
      </div>
    </div>
    <div
      v-if="
        inPlace('header-end').length ||
        (!hasMedia && inPlace('overlay-end').length)
      "
      class="nuxt-collection-card-indicators"
    >
      <div
        v-for="field in inPlace('header-end')"
        :key="field.key"
        :data-ui-menu-field="field.key"
        v-ui-z-part="field.z"
      >
        <slot
          name="field"
          :field="field"
        />
      </div>
      <div
        v-for="field in !hasMedia ? inPlace('overlay-end') : []"
        :key="field.key"
        :data-ui-menu-field="field.key"
        v-ui-z-part="field.z"
      >
        <slot
          name="field"
          :field="field"
        />
      </div>
    </div>
  </div>
  <div
    v-else-if="part === 'body'"
    class="nuxt-collection-card-body"
  >
    <div
      v-if="hasMedia"
      class="nuxt-collection-card-media"
    >
      <div
        v-for="field in inPlace('media')"
        :key="field.key"
        :data-ui-menu-field="field.key"
        v-ui-z-part="field.z"
      >
        <slot
          name="field"
          :field="field"
        />
      </div>
      <div
        v-if="inPlace('overlay-end').length"
        class="nuxt-collection-card-overlay"
      >
        <div
          v-for="field in inPlace('overlay-end')"
          :key="field.key"
          :data-ui-menu-field="field.key"
          v-ui-z-part="field.z"
        >
          <slot
            name="field"
            :field="field"
          />
        </div>
      </div>
    </div>
    <dl
      v-if="inPlace('body').length"
      class="nuxt-collection-card-details"
    >
      <div
        v-for="field in inPlace('body')"
        :key="field.key"
        :data-ui-menu-field="field.key"
        v-ui-z-part="field.z"
      >
        <dt>{{ field.label }}</dt>
        <dd>
          <slot
            name="field"
            :field="field"
          />
        </dd>
      </div>
    </dl>
  </div>
  <div
    v-else
    class="nuxt-collection-card-actions"
  >
    <slot />
  </div>
</template>
