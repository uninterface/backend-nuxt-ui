<script setup lang="ts">
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  const props = defineProps<{
    register: (node: HTMLElement, selector: string) => (() => void) | undefined
    surface: 'table' | 'tree' | 'list' | 'cards' | 'files' | 'sort'
    mode: string
    visible: boolean
    disabled: boolean
    label: string
  }>()
  const anchor = ref<HTMLElement>()
  let release: (() => void) | undefined
  onMounted(() => {
    const selector = {
      table: 'tr',
      tree: '[role=treeitem]',
      list: 'li',
      cards: 'li',
      files: 'li',
      sort: '[data-ui-collection-sort-rule]',
    }[props.surface]
    release = props.register(anchor.value!, selector)
  })
  onBeforeUnmount(() => release?.())
</script>
<template>
  <span
    ref="anchor"
    data-ui-move-anchor
    :data-ui-grabber="mode === 'grabber' && visible ? '' : undefined"
    :data-disabled="disabled || undefined"
    :title="visible && mode === 'grabber' ? label : undefined"
    tabindex="-1"
    @click.stop
  >
    <svg
      v-if="mode === 'grabber' && visible"
      viewBox="0 0 20 20"
      width="20"
      height="20"
      aria-hidden="true"
      fill="currentColor"
    >
      <g
        v-for="y in [4, 10, 16]"
        :key="y"
      >
        <circle
          cx="7"
          :cy="y"
          r="1.6"
        />
        <circle
          cx="13"
          :cy="y"
          r="1.6"
        />
      </g>
    </svg>
  </span>
</template>
