import { computed } from 'vue'
import { useAppConfig } from '#imports'
import theme from '#build/ui/input'
import { useComponentProps } from '@nuxt/ui/composables/useComponentProps'
import { tv } from '@nuxt/ui/utils/tv'

/** Resolve the native Input theme for a compound surface. */
export function useInputSurface(
  size: () => string | undefined,
  invalid: () => boolean,
  classOverride?: () => string | undefined,
) {
  const config = useAppConfig()
  const defaults = useComponentProps('input', {
    variant: undefined as string | undefined,
    color: undefined as string | undefined,
  })
  const classes = computed(() => {
    const highlight = invalid()
    const ui = (
      tv({ extend: theme, ...config.ui?.input }) as unknown as (
        options: Record<string, unknown>,
      ) => { base(options?: { class?: string }): string }
    )({
      size: size(),
      variant: defaults.variant,
      color: highlight ? 'error' : defaults.color,
      highlight,
    })
    return ui.base({ class: classOverride?.() })
  })
  return { classes, variant: computed(() => defaults.variant) }
}
