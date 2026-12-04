import type { TreeNode } from 'treemate'
import type { CSSProperties, PropType, Ref } from 'vue'
import type {
  NodeProps,
  RenderLabel
} from '../../_internal/select-menu/src/interface'
import type { MaybeArray } from '../../_utils'
import type {
  OnUpdateValue,
  OnUpdateValueImpl,
  SelectBaseOption,
  SelectGroupOption,
  SelectIgnoredOption,
  SelectMixedOption,
  Value,
  ValueAtom
} from '../../select/src/interface'
import type { PopselectSize } from './public-types'
import { happensIn } from 'seemly'
import { createTreeMate } from 'treemate'
import {
  computed,
  defineComponent,
  h,
  inject,
  nextTick,
  toRef,
  watch,
  watchEffect
} from 'vue'
import { NInternalSelectMenu } from '../../_internal'
import { useConfig, useTheme, useThemeClass } from '../../_mixins'
import { call, keysOf, warn } from '../../_utils'
import { createTmOptions } from '../../select/src/utils'
import { popselectLight } from '../styles'
import { popselectInjectionKey } from './interface'
import style from './styles/index.cssr'

export const panelProps = {
  multiple: Boolean,
  value: {
    type: [String, Number, Array] as PropType<Value | null>,
    default: null
  },
  cancelable: Boolean,
  options: {
    type: Array as PropType<SelectMixedOption[]>,
    default: () => []
  },
  labelField: {
    type: String,
    default: 'label'
  },
  valueField: {
    type: String,
    default: 'value'
  },
  size: String as PropType<PopselectSize>,
  scrollable: Boolean,
  'onUpdate:value': [Function, Array] as PropType<MaybeArray<OnUpdateValue>>,
  onUpdateValue: [Function, Array] as PropType<MaybeArray<OnUpdateValue>>,
  onMouseenter: Function as PropType<(e: MouseEvent) => void>,
  onMouseleave: Function as PropType<(e: MouseEvent) => void>,
  renderLabel: Function as PropType<RenderLabel>,
  showCheckmark: {
    type: Boolean,
    default: undefined
  },
  nodeProps: Function as PropType<NodeProps>,
  virtualScroll: Boolean,
  // deprecated
  onChange: [Function, Array] as PropType<MaybeArray<OnUpdateValue> | undefined>
} as const

export const panelPropKeys = keysOf(panelProps)

export default defineComponent({
  name: 'PopselectPanel',
  props: panelProps,
  setup(props) {
    if (__DEV__) {
      watchEffect(() => {
        if (props.onChange !== undefined) {
          warn(
            'popselect',
            '`on-change` is deprecated, please use `on-update:value` instead.'
          )
        }
      })
    }

    const NPopselect = inject(popselectInjectionKey)!

    const { mergedClsPrefixRef, inlineThemeDisabled, mergedComponentPropsRef }
      = useConfig(props)
    const mergedSizeRef = computed<PopselectSize>(() => {
      return (
        props.size
        || mergedComponentPropsRef?.value?.Popselect?.size
        || 'medium'
      )
    })

    const themeRef = useTheme(
      'Popselect',
      '-pop-select',
      style,
      popselectLight,
      NPopselect.props,
      mergedClsPrefixRef
    )

    const treeMateRef = computed(() => {
      return createTreeMate<
        SelectBaseOption,
        SelectGroupOption,
        SelectIgnoredOption
      >(props.options, createTmOptions(props.valueField, 'children'))
    })

    function doUpdateValue(
      value: Value | null,
      option: SelectBaseOption | null | SelectBaseOption[]
    ): void {
      const {
        onUpdateValue,
        'onUpdate:value': _onUpdateValue,
        onChange
      } = props
      if (onUpdateValue)
        call(onUpdateValue as OnUpdateValueImpl, value, option)
      if (_onUpdateValue) {
        call(_onUpdateValue as OnUpdateValueImpl, value, option)
      }
      if (onChange)
        call(onChange as OnUpdateValueImpl, value, option)
    }
    function handleToggle(tmNode: TreeNode<SelectBaseOption>): void {
      toggle(tmNode.key)
    }
    function handleMenuMousedown(e: MouseEvent): void {
      if (
        !happensIn(e, 'action')
        && !happensIn(e, 'empty')
        && !happensIn(e, 'header')
      ) {
        e.preventDefault()
      }
    }
    function toggle(value: ValueAtom): void {
      const {
        value: { getNode }
      } = treeMateRef
      if (props.multiple) {
        if (Array.isArray(props.value)) {
          const newValue: ValueAtom[] = []
          const newOptions: SelectBaseOption[] = []
          let shouldAddValue = true
          props.value.forEach((v) => {
            if (v === value) {
              shouldAddValue = false
              return
            }
            const tmNode = getNode(v)
            if (tmNode) {
              newValue.push(tmNode.key)
              newOptions.push(tmNode.rawNode)
            }
          })
          if (shouldAddValue) {
            newValue.push(value)
            newOptions.push(getNode(value)!.rawNode)
          }
          doUpdateValue(newValue, newOptions)
        }
        else {
          const tmNode = getNode(value)
          if (tmNode) {
            doUpdateValue([value], [tmNode.rawNode])
          }
        }
      }
      else {
        if (props.value === value && props.cancelable) {
          doUpdateValue(null, null)
        }
        else {
          const tmNode = getNode(value)
          if (tmNode) {
            doUpdateValue(value, tmNode.rawNode)
          }
          const { 'onUpdate:show': _onUpdateShow, onUpdateShow }
            = NPopselect.props
          if (_onUpdateShow)
            call(_onUpdateShow, false)
          if (onUpdateShow)
            call(onUpdateShow, false)
          NPopselect.setShow(false)
        }
      }
      void nextTick(() => {
        NPopselect.syncPosition()
      })
    }
    watch(toRef(props, 'options'), () => {
      void nextTick(() => {
        NPopselect.syncPosition()
      })
    })
    const cssVarsRef = computed(() => {
      const {
        self: { menuBoxShadow }
      } = themeRef.value
      return {
        '--n-menu-box-shadow': menuBoxShadow
      }
    })
    const themeClassHandle = inlineThemeDisabled
      ? useThemeClass('select', undefined, cssVarsRef, NPopselect.props)
      : undefined

    return {
      mergedTheme: NPopselect.mergedThemeRef,
      mergedClsPrefix: mergedClsPrefixRef,
      treeMate: treeMateRef,
      handleToggle,
      handleMenuMousedown,
      cssVars: inlineThemeDisabled
        ? undefined
        : (cssVarsRef as Ref<CSSProperties>),
      themeClass: themeClassHandle?.themeClass,
      onRender: themeClassHandle?.onRender,
      mergedSize: mergedSizeRef,
      scrollbarProps: NPopselect.props.scrollbarProps
    }
  },
  render() {
    this.onRender?.()
    return (
      <NInternalSelectMenu
        clsPrefix={this.mergedClsPrefix}
        focusable
        nodeProps={this.nodeProps}
        class={[`${this.mergedClsPrefix}-popselect-menu`, this.themeClass]}
        style={this.cssVars}
        theme={this.mergedTheme.peers.InternalSelectMenu}
        themeOverrides={this.mergedTheme.peerOverrides.InternalSelectMenu}
        multiple={this.multiple}
        treeMate={this.treeMate}
        labelField={this.labelField}
        valueField={this.valueField}
        size={this.mergedSize}
        value={this.value}
        virtualScroll={this.virtualScroll}
        scrollable={this.scrollable}
        scrollbarProps={this.scrollbarProps}
        renderLabel={this.renderLabel}
        onToggle={this.handleToggle}
        onMouseenter={this.onMouseenter}
        onMouseleave={this.onMouseenter}
        onMousedown={this.handleMenuMousedown}
        showCheckmark={this.showCheckmark}
      >
        {{
          header: () => this.$slots.header?.() || [],
          action: () => this.$slots.action?.() || [],
          empty: () => this.$slots.empty?.() || []
        }}
      </NInternalSelectMenu>
    )
  }
})
