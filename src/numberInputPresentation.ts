import { computed, provide, type ComputedRef, type InjectionKey } from 'vue'
import { useAppConfig } from '#imports'
import theme from '#build/ui/input-number'
import { useComponentProps } from '@nuxt/ui/composables/useComponentProps'
import { tv } from '@nuxt/ui/utils/tv'

type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
type Action = 'increment' | 'decrement'
type Slots = Record<'root' | 'base' | Action, () => string>
interface Presentation {
  ui: Slots
  color:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'info'
    | 'warning'
    | 'error'
    | 'neutral'
  size?: Size
  icons: Record<Action, string | undefined>
}

export const numberInputPresentationKey: InjectionKey<
  ComputedRef<Presentation>
> = Symbol('Nuxt UI number input presentation')

export function provideNumberInputPresentation(
  split: () => boolean,
  size: () => Size | undefined,
  invalid: () => boolean,
  disabled: () => boolean,
) {
  const config = useAppConfig()
  const defaults = useComponentProps('inputNumber', {
    variant: undefined as string | undefined,
    color: undefined as Presentation['color'] | undefined,
    incrementIcon: undefined as string | undefined,
    decrementIcon: undefined as string | undefined,
    fixed: undefined as boolean | undefined,
  })
  // InputNumber's Reka editor parses and rewrites the draft on blur. Reuse
  // the generated theme and native actions around the field's text editor.
  const themed = computed(
    () =>
      tv({ extend: theme, ...config.ui?.inputNumber }) as unknown as (
        options: Record<string, unknown>,
      ) => Slots,
  )
  const presentation = computed<Presentation>(() => {
    const horizontal = split()
    const color = invalid() ? 'error' : (defaults.color ?? 'primary')
    return {
      ui: themed.value({
        orientation: horizontal ? 'horizontal' : 'vertical',
        decrement: horizontal,
        increment: true,
        size: size(),
        variant: defaults.variant,
        fixed: defaults.fixed,
        color,
        highlight: invalid(),
        disabled: disabled(),
      }),
      size: size(),
      color,
      icons: {
        increment:
          defaults.incrementIcon ??
          config.ui?.icons?.[horizontal ? 'plus' : 'chevronUp'],
        decrement:
          defaults.decrementIcon ??
          config.ui?.icons?.[horizontal ? 'minus' : 'chevronDown'],
      },
    }
  })
  provide(numberInputPresentationKey, presentation)
  return presentation
}
