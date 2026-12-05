import type { SlotsType } from 'vue'
import type { ThemeProps } from '../../_mixins'
import type { ExtractPublicPropTypes } from '../../_utils'
import type { PopoverInst, PopoverSlots } from '../../popover'
import type { TooltipTheme, TooltipThemeOverrides } from '../styles'
import { merge } from 'lodash-es'
// Tooltip: popover wearing waistcoat
import { computed, defineComponent, h, ref } from 'vue'
import { useConfig, useTheme } from '../../_mixins'
import { omit } from '../../_utils'
import { NPopover } from '../../popover'
import { popoverBaseProps } from '../../popover/src/Popover'
import { tooltipLight } from '../styles'

export type TooltipInst = PopoverInst

export const tooltipProps = {
  ...popoverBaseProps,
  ...(useTheme.props as ThemeProps<TooltipTheme, TooltipThemeOverrides>)
}

export type TooltipProps = ExtractPublicPropTypes<typeof tooltipProps>

export interface TooltipSlots extends PopoverSlots {}

export default defineComponent({
  name: 'Tooltip',
  props: tooltipProps,
  slots: Object as SlotsType<TooltipSlots>,
  __popover__: true,
  setup(props) {
    const { mergedClsPrefixRef } = useConfig(props)
    const themeRef = useTheme(
      'Tooltip',
      '-tooltip',
      undefined,
      tooltipLight,
      props,
      mergedClsPrefixRef
    )
    const popoverRef = ref<PopoverInst | null>(null)
    const tooltipExposedMethod: TooltipInst = {
      syncPosition() {
        popoverRef.value!.syncPosition()
      },
      setShow(show: boolean) {
        popoverRef.value!.setShow(show)
      }
    }
    return {
      ...tooltipExposedMethod,
      // reduce dts: string ref only, type unused in render
      popoverRef: popoverRef as unknown,
      mergedTheme: themeRef,
      popoverThemeOverrides: computed(() => {
        const { self, peerOverrides } = themeRef.value
        // Resolved self also contains common and peers from theme overrides.
        const selfOverrides: TooltipThemeOverrides = self
        return merge(
          omit(selfOverrides, ['common', 'peers']),
          peerOverrides.Popover
        )
      })
    }
  },
  render() {
    const { mergedTheme, internalExtraClass } = this
    return h(
      NPopover,
      {
        ...this.$props,
        theme: mergedTheme.peers.Popover,
        themeOverrides: this.popoverThemeOverrides,
        builtinThemeOverrides: undefined,
        internalExtraClass: internalExtraClass.concat('tooltip'),
        ref: 'popoverRef'
      },
      this.$slots
    )
  }
})
