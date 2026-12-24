<script setup lang="ts" generic="T">
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import {
    useUiTreeView,
    useUiZView,
    type UiTreeViewBinding,
    type UiTreeViewSlots,
    type UiTreeViewNode,
  } from '@uninterface/uninterface/backend'
  import UTree from '@nuxt/ui/components/Tree.vue'
  import UCheckbox from '@nuxt/ui/components/Checkbox.vue'
  import { inputIdInjectionKey } from '@nuxt/ui/composables/useFormField'
  import { useAppConfig } from '#imports'
  import type { TreeItemSelectEvent, TreeItemToggleEvent } from 'reka-ui'
  import { computed, provide, ref, useAttrs } from 'vue'
  import { useControlSize } from './controlSize'
  defineOptions({ inheritAttrs: false })
  const props = defineProps<{ binding: UiTreeViewBinding<T> }>()
  defineSlots<UiTreeViewSlots<T>>()
  const size = useControlSize('UiTree')
  const {
    root,
    uid,
    attributes,
    focus,
    focusIn,
    focusOut,
    click,
    check,
    keydown,
    statusId,
    feedback,
  } = useUiTreeView(() => props.binding)
  defineExpose({ focus })
  useUiZView()
  // The tree is the field editor. Row checkboxes must have their own IDs.
  provide(inputIdInjectionKey, ref<string>())
  interface Entry {
    key: string
    label: string
    node: UiTreeViewNode<T>
    disabled: boolean
    children?: Entry[]
    icon?: string
    trailingIcon?: string
    ui: { link?: string; linkTrailing?: string }
  }
  const config = useAppConfig()
  const attrs = useAttrs()
  const folderIcon = (expanded: boolean) =>
    config.ui?.icons?.[expanded ? 'folderOpen' : 'folder']
  function convert(
    nodes: readonly UiTreeViewNode<T>[],
    reserveTrailing: boolean,
    trailingIcon: string | undefined,
  ): Entry[] {
    return nodes.map((node) => {
      const { key, label, disabled, expandable, expanded, current, selected } =
        node.context
      const emptyBranch = expandable && !node.children.length
      // Let UTree size the leaf's empty disclosure space with its native theme.
      const spacer = reserveTrailing && !expandable
      // UTree infers branch icons from populated children. Keep those same
      // affordances visible while the shared hierarchy has no children yet.
      return {
        key,
        label,
        node,
        disabled,
        children: expandable
          ? convert(node.children, reserveTrailing, trailingIcon)
          : undefined,
        icon: emptyBranch
          ? folderIcon(expanded)
          : expandable
            ? undefined
            : config.ui?.icons?.file,
        trailingIcon: emptyBranch || spacer ? trailingIcon : undefined,
        ui: {
          // Keep Reka's selection model. UTree normally gives selected links
          // the active color and removes their hover treatment.
          link: current
            ? 'before:bg-elevated text-highlighted'
            : selected
              ? disabled || props.binding.disabled
                ? 'before:bg-transparent text-default'
                : 'before:bg-transparent text-default hover:text-highlighted hover:before:bg-elevated/50'
              : undefined,
          linkTrailing: spacer ? 'nuxt-ui-tree-trailing-spacer' : undefined,
        },
      }
    })
  }
  const items = computed(() =>
    convert(
      props.binding.nodes,
      props.binding.nodes.some(({ context }) => context.expandable),
      (attrs.trailingIcon as string | undefined) ??
        (attrs['trailing-icon'] as string | undefined) ??
        config.ui?.icons?.chevronDown,
    ),
  )
  const keyOf = (entry: Entry) => entry.key
  const selected = computed(() => {
    const matches: Entry[] = []
    function walk(entries: Entry[]) {
      for (const entry of entries) {
        if (entry.node.context.selected) matches.push(entry)
        if (entry.children) walk(entry.children)
      }
    }
    walk(items.value)
    return props.binding.selection === 'multiple' ? matches : matches[0]
  })

  function disclosureTarget(target: EventTarget | null) {
    return target instanceof Element
      ? target.closest('[role="treeitem"] > [data-slot="linkTrailing"]')
      : null
  }
  function clickRow(event: MouseEvent) {
    click(event)
    if (event.defaultPrevented) return
    const disclosure = disclosureTarget(event.target)
    if (!disclosure) return
    const key =
      disclosure.parentElement?.querySelector<HTMLElement>('[data-ui-tree-key]')
        ?.dataset.uiTreeKey
    const node = props.binding.visible.find((node) => node.context.key === key)
    if (!node?.context.expandable) return

    // Reka dispatches row selection and disclosure from the same click.
    // Handle the trailing target before either row event can run.
    event.preventDefault()
    event.stopPropagation()
    props.binding.toggle(node.context.key, !node.context.expanded)
  }
  function select(event: TreeItemSelectEvent<Entry>, entry: Entry) {
    event.preventDefault()
    if (!disclosureTarget(event.detail.originalEvent.target))
      props.binding.activate(entry.key)
  }
  function toggle(event: TreeItemToggleEvent<Entry>) {
    // Reka also emits a toggle from a row click, which activate already handled.
    event.preventDefault()
  }
</script>
<template>
  <div
    ref="root"
    class="nuxt-ui-tree"
    @focusin="focusIn"
    @focusout="focusOut"
    @keydown.capture="keydown"
    @click.capture="clickRow"
  >
    <div
      v-if="binding.empty"
      class="nuxt-ui-tree-empty"
    >
      <slot name="empty" />
    </div>
    <div
      v-for="status in feedback"
      :key="status.key ?? ''"
      class="nuxt-ui-tree-status"
    >
      <slot
        name="feedback"
        :id="statusId(status.key)"
        :status="status"
      />
    </div>
    <UTree
      v-bind="{
        ...uiNativeAttributes($attrs, 'root'),
        ...attributes,
        ...(size ? { size } : {}),
      }"
      :items="items"
      :get-key="keyOf"
      :expanded="[...binding.expandedKeys]"
      :model-value="selected"
      :multiple="binding.selection === 'multiple'"
      :as="{ link: 'div' }"
      :disabled="binding.disabled"
      :propagate-select="false"
      :bubble-select="false"
      :on-select="select"
      :on-toggle="toggle"
    >
      <template
        v-if="$slots.icon || binding.selection !== 'none'"
        #item-leading="{ item, ui }"
      >
        <div
          v-if="binding.selection !== 'none'"
          class="nuxt-ui-tree-check"
          @mousedown.prevent
          @click.stop
        >
          <input
            v-if="
              binding.selection === 'single' &&
              binding.singleSelectionIndicator === 'radio'
            "
            type="radio"
            class="nuxt-collection-radio"
            :data-size="size"
            data-ui-tree-check
            aria-hidden="true"
            tabindex="-1"
            :checked="item.node.context.selected"
            :disabled="
              binding.readonly ||
              item.node.context.disabled ||
              !item.node.context.selectable
            "
            @change="check(item.key)"
          />
          <UCheckbox
            v-else
            data-ui-tree-check
            :size="size"
            aria-hidden="true"
            tabindex="-1"
            :model-value="
              item.node.context.indeterminate
                ? 'indeterminate'
                : item.node.context.selected
            "
            :disabled="
              binding.readonly ||
              item.node.context.disabled ||
              !item.node.context.selectable
            "
            @update:model-value="check(item.key)"
          />
        </div>
        <span
          v-if="$slots.icon"
          aria-hidden="true"
          data-slot="linkLeadingIcon"
          :class="ui.linkLeadingIcon()"
        >
          <slot
            name="icon"
            :item="item.node.item"
            :context="item.node.context"
          />
        </span>
      </template>
      <template #item-label="{ item }">
        <span
          :data-ui-tree-key="item.node.context.key"
          class="nuxt-ui-tree-content"
        >
          <span class="nuxt-ui-tree-line">
            <span class="nuxt-ui-tree-label">
              <slot
                :item="item.node.item"
                :context="item.node.context"
              >
                {{ item.node.context.label }}
              </slot>
            </span>
            <slot
              v-if="item.node.loading"
              name="loading"
              :id="statusId(item.node.context.key)"
            />
            <span
              v-if="$slots.end"
              :id="uid + '-end-' + encodeURIComponent(item.node.context.key)"
              class="nuxt-ui-tree-end"
            >
              <slot
                name="end"
                :item="item.node.item"
                :context="item.node.context"
              />
            </span>
            <slot
              name="actions"
              :item="item.node.item"
              :context="item.node.context"
            />
          </span>
          <slot
            name="description"
            :item="item.node.item"
            :context="item.node.context"
          />
        </span>
      </template>
    </UTree>
  </div>
</template>
