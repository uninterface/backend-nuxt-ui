import '@uninterface/backend/style.css'
import UInputNumber from '@nuxt/ui/components/InputNumber.vue'
import {
  createUiFieldControl,
  createUiNumberCodec,
  UiField,
  UiNumberInput,
  UiStrategy,
  uiControlSize,
} from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'
import { h } from 'vue'

const codec = createUiNumberCodec({
  locale: 'de-DE',
  scale: 2,
  min: 0,
  max: 500,
})
const fields = {
  stack: createUiFieldControl(150, codec),
  split: createUiFieldControl(150, codec),
}
const app = createUiApplication({
  render: () =>
    h('main', { style: { inlineSize: '240px' } }, [
      h(UiStrategy, { use: uiControlSize(0) }, () =>
        (['stack', 'split'] as const).map((variant) =>
          h('section', { 'data-testid': variant }, [
            h(UiField, { field: fields[variant], label: 'Length' }, () =>
              h(UiNumberInput, { step: 25, variant }),
            ),
            h('div', { 'data-testid': 'native' }, [
              h(UInputNumber, {
                'aria-label': 'Native length',
                modelValue: 1.5,
                size: 'md',
                orientation: variant === 'stack' ? 'vertical' : 'horizontal',
                class: 'w-full',
              }),
            ]),
          ]),
        ),
      ),
    ]),
})
const host = document.body.appendChild(document.createElement('div'))
void app.ui.ready.then(() => app.mount(host))
