<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import type { UiFileCollectionViewProps } from '@uninterface/uninterface/backend'
  import UButton from '@nuxt/ui/components/Button.vue'
  defineProps<UiFileCollectionViewProps>()
</script>
<template>
  <ul class="nuxt-ui-file-collection">
    <li
      v-for="file in files"
      :key="file.key"
    >
      <slot :file="file" />
      <div
        v-if="$slots.actions || removable"
        data-ui-move-line
      >
        <UButton
          v-if="removable"
          type="button"
          :disabled="disabled"
          :aria-label="`${removeLabel}: ${file.name}`"
          @click="remove(file.key)"
        >
          {{ removeLabel }}
        </UButton>
        <slot
          name="actions"
          :file="file"
        />
      </div>
    </li>
  </ul>
</template>
