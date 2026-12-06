import {
  syncUiTargetAttributes,
  uiNativeAttributes,
} from '@uninterface/uninterface/backend'
import { onBeforeUnmount, onUpdated, useAttrs, watchPostEffect } from 'vue'

// USelect emits focus/blur on popup transitions and change on model updates.
// Caller listeners observe the corresponding DOM events on the trigger.
const isTriggerListener = (key: string) =>
  /^on(?::(?:focus|blur|change)|Focus|Blur|Change)(?:Once|Capture|Passive)*$/.test(
    key,
  )

export function useSelectTriggerAttributes(
  target: () => HTMLElement | undefined,
) {
  const attrs = useAttrs()
  let listenerTarget: HTMLElement | undefined
  function syncTriggerListeners() {
    const trigger = target()
    if (listenerTarget && listenerTarget !== trigger)
      syncUiTargetAttributes(listenerTarget, {})
    listenerTarget = trigger
    if (trigger)
      syncUiTargetAttributes(
        trigger,
        Object.fromEntries(
          Object.entries(attrs).filter(([key]) => isTriggerListener(key)),
        ),
      )
  }
  watchPostEffect(syncTriggerListeners)
  onUpdated(syncTriggerListeners)
  onBeforeUnmount(() => {
    if (listenerTarget) syncUiTargetAttributes(listenerTarget, {})
  })

  return () =>
    Object.fromEntries(
      Object.entries(uiNativeAttributes(attrs, 'select')).filter(
        ([key]) => !isTriggerListener(key),
      ),
    )
}
