import type { ComponentPublicInstance } from 'vue'
import { onBeforeUpdate } from 'vue'

// Number of decimal places of a number as written, e.g. 2 for 0.25 and 7 for 1e-7
export function getPrecision(value: number): number {
  const match = /(?:\.(\d+))?(?:e([+-]\d+))?$/.exec(String(value))
  if (!match)
    return 0
  return Math.max(
    0,
    (match[1] ? match[1].length : 0) - (match[2] ? Number(match[2]) : 0)
  )
}

export function isTouchEvent(e: MouseEvent | TouchEvent): e is TouchEvent {
  return window.TouchEvent && e instanceof window.TouchEvent
}

type RefType = HTMLElement | ComponentPublicInstance
type RefKey = number
type RefsValue<T extends RefType> = Map<RefKey, T>
export function useRefs<T extends RefType>(): [
  RefsValue<T>,
  (key: RefKey) => (el: any) => void
] {
  const refs = new Map()
  const setRefs = (index: RefKey) => (el: any) => {
    refs.set(index, el)
  }

  onBeforeUpdate(() => {
    refs.clear()
  })

  return [refs, setRefs]
}
