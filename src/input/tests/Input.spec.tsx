import type { InputInst } from '../index'
import { mount } from '@vue/test-utils'
import { defineComponent, h, onMounted, ref } from 'vue'
import { NInput } from '../index'
import InputGroup from '../src/InputGroup'
import InputGroupLabel from '../src/InputGroupLabel'
import WordCount from '../src/WordCount'

describe('n-input', () => {
  it('should work with import on demand', () => {
    mount(NInput)
  })

  it('should call input callbacks', async () => {
    const onUpdateValue = vi.fn()
    const wrapper = mount(NInput, {
      props: {
        onUpdateValue
      }
    })
    wrapper.find('input').element.value = 'cool'
    await wrapper.find('input').trigger('input')
    expect(onUpdateValue).toHaveBeenCalledWith('cool', { source: 0 })
    wrapper.unmount()
  })

  it('`loading` prop', async () => {
    const wrapper = mount(NInput)
    expect(wrapper.find('.n-input__suffix').exists()).toBe(false)
    expect(wrapper.find('.n-base-loading__container').exists()).toBe(false)
    await wrapper.setProps({ loading: false })
    expect(wrapper.find('.n-input__suffix').exists()).toBe(true)
    expect(wrapper.find('.n-base-loading__container').exists()).toBe(false)
    await wrapper.setProps({ loading: true })
    expect(wrapper.find('.n-base-loading__container').exists()).toBe(true)
    wrapper.unmount()
  })

  it('should work with `clearable` prop', async () => {
    const wrapper = mount(NInput)
    expect(wrapper.find('.n-base-clear').exists()).not.toBe(true)
    await wrapper.setProps({
      clearable: true
    })
    expect(wrapper.find('.n-base-clear').exists()).toBe(true)
    wrapper.unmount()
  })

  it('should work with `disabled` prop', async () => {
    const wrapper = mount(NInput)
    expect(wrapper.find('.n-input').classes()).not.toContain(
      'n-input--disabled'
    )
    await wrapper.setProps({
      disabled: true
    })
    expect(wrapper.find('.n-input').classes()).toContain('n-input--disabled')
    wrapper.unmount()
  })

  it('should work with `placeholder` prop', async () => {
    const wrapper = mount(NInput)
    expect(wrapper.find('input').attributes('placeholder')).toBe('Please Input')
    await wrapper.setProps({
      placeholder: 'test-placeholder'
    })
    expect(wrapper.find('input').attributes('placeholder')).toBe(
      'test-placeholder'
    )
    wrapper.unmount()
  })

  it('should work with `readonly` prop', async () => {
    const wrapper = mount(NInput)
    expect(wrapper.find('input').attributes('readonly')).not.toBe('')

    await wrapper.setProps({ readonly: true })
    expect(wrapper.find('input').attributes('readonly')).toBe('')
    wrapper.unmount()
  })

  it('should work with `round` prop', async () => {
    const wrapper = mount(NInput)
    expect(wrapper.find('.n-input').classes()).not.toContain('n-input--round')

    await wrapper.setProps({ round: true })
    expect(wrapper.find('.n-input').classes()).toContain('n-input--round')
    wrapper.unmount()
  })

  it('should work with `rows` prop', async () => {
    const wrapper = mount(NInput, { props: { type: 'textarea' } })
    expect(wrapper.find('textarea').attributes('rows')).toBe('3')

    await wrapper.setProps({ type: 'textarea', rows: 5 })
    expect(wrapper.find('textarea').attributes('rows')).toBe('5')
    wrapper.unmount()
  })

  it('should work with `size` prop', async () => {
    ;(['small', 'medium', 'large'] as const).forEach((size) => {
      const wrapper = mount(NInput, { props: { size } })
      expect(wrapper.find('.n-input').attributes('style')).toMatchSnapshot()
      wrapper.unmount()
    })
  })

  it('should work with `status` prop', async () => {
    ;(['success', 'warning', 'error'] as const).forEach((status) => {
      const wrapper = mount(NInput, { props: { status } })
      expect(wrapper.find('.n-input').classes()).toContain(
        `n-input--${status}-status`
      )
      wrapper.unmount()
    })
  })

  it('should work with `type` prop', async () => {
    const wrapper = mount(NInput)
    await wrapper.setProps({ type: 'text' })
    expect(wrapper.find('input').exists()).toBe(true)

    await wrapper.setProps({ type: 'textarea' })
    expect(wrapper.find('.n-input').classes()).toContain('n-input--textarea')
    expect(wrapper.find('textarea').exists()).toBe(true)
    wrapper.unmount()
  })

  it('should work with `show-password-on` prop', async () => {
    let wrapper = mount(NInput, {
      props: { type: 'password', showPasswordOn: 'click' }
    })
    expect(wrapper.find('input').attributes('type')).toBe('password')
    await wrapper.find('.n-base-icon').trigger('click')
    expect(wrapper.find('input').attributes('type')).toBe('text')

    wrapper = mount(NInput, {
      props: { type: 'password', showPasswordOn: 'mousedown' }
    })
    expect(wrapper.find('input').attributes('type')).toBe('password')
    await wrapper.find('.n-base-icon').trigger('mousedown')
    expect(wrapper.find('input').attributes('type')).toBe('text')

    wrapper.unmount()
  })

  it('should work with `show-count` prop', async () => {
    const maxlength = 30
    const wrapper = mount(NInput)
    expect(wrapper.findComponent(WordCount).exists()).not.toBe(true)

    await wrapper.setProps({ showCount: true, maxlength })
    expect(
      wrapper.find('.n-input__suffix').findComponent(WordCount).exists()
    ).toBe(true)
    expect(wrapper.find('.n-input-word-count').text()).toBe(`0 / ${maxlength}`)

    await wrapper.setProps({ showCount: true, maxlength, type: 'textarea' })
    expect(
      wrapper.find('.n-input--textarea').findComponent(WordCount).exists()
    ).toBe(true)
    expect(wrapper.find('.n-input-word-count').text()).toBe(`0 / ${maxlength}`)
    wrapper.unmount()
  })

  it('should work with `pair` `separator` `placeholder` prop', async () => {
    const wrapper = mount(NInput, {
      props: { pair: true, separator: '-', placeholder: ['从', '到'] }
    })

    expect(wrapper.find('.n-input').classes()).toContain('n-input--pair')
    expect(wrapper.find('.n-input__separator').text()).toBe('-')
    expect(wrapper.findAll('input')[0].attributes('placeholder')).toBe('从')
    expect(wrapper.findAll('input')[1].attributes('placeholder')).toBe('到')

    wrapper.unmount()
  })

  it('should work with `on-blur` prop', async () => {
    const onBlur = vi.fn()
    const wrapper = mount(NInput, {
      props: { onBlur }
    })
    await wrapper.find('input').trigger('focus')
    await wrapper.find('input').trigger('blur')
    expect(onBlur).toHaveBeenCalled()
    wrapper.unmount()
  })

  it('should work with `on-change` prop', async () => {
    const onChange = vi.fn()
    const wrapper = mount(NInput, {
      props: { onChange }
    })
    wrapper.find('input').element.focus()
    await wrapper.find('input').setValue('test')
    await wrapper.find('input').trigger('blur')
    expect(onChange).toHaveBeenCalled()
    wrapper.unmount()
  })

  it('should work with `on-focus` prop', async () => {
    const onFocus = vi.fn()
    const wrapper = mount(NInput, {
      props: { onFocus }
    })
    await wrapper.find('input').trigger('focus')
    expect(onFocus).toHaveBeenCalled()
    wrapper.unmount()
  })

  it('should work with `on-input` prop', async () => {
    const onInput = vi.fn()
    const wrapper = mount(NInput, {
      props: { onInput }
    })
    wrapper.find('input').element.focus()
    await wrapper.find('input').setValue('test')
    expect(onInput).toHaveBeenCalled()
    wrapper.unmount()
  })

  it('should work with `on-update:value` prop', async () => {
    const onUpdateValue = vi.fn()
    const wrapper = mount(NInput, {
      props: { onUpdateValue }
    })
    wrapper.find('input').element.focus()
    await wrapper.find('input').setValue('test')
    expect(onUpdateValue).toHaveBeenCalled()
    wrapper.unmount()
  })

  it('should work with `prefix` slots', async () => {
    const wrapper = mount(NInput, {
      slots: { prefix: '￥' }
    })
    expect(wrapper.find('.n-input__prefix').exists()).toBe(true)
    expect(wrapper.find('.n-input__prefix').text()).toBe('￥')
    wrapper.unmount()
  })

  it('should work with `suffix` slots', async () => {
    const wrapper = mount(NInput, {
      slots: { suffix: '元' }
    })
    expect(wrapper.find('.n-input__suffix').exists()).toBe(true)
    expect(wrapper.find('.n-input__suffix').text()).toBe('元')
    wrapper.unmount()
  })

  it('should work with `separator` slot', async () => {
    const wrapper = mount(NInput, {
      props: { pair: true },
      slots: { separator: '-' }
    })

    expect(wrapper.find('.n-input').classes()).toContain('n-input--pair')
    expect(wrapper.find('.n-input__separator').text()).toBe('-')
    wrapper.unmount()
  })

  it('should work with `InputGroup` `InputGroupLabel` slot', async () => {
    const wrapper = mount(InputGroup, {
      slots: {
        default: () => [
          h(InputGroupLabel, null, { default: () => 'test1' }),
          h(NInput),
          h(InputGroupLabel, null, { default: () => 'test2' })
        ]
      }
    })

    expect(wrapper.find('.n-input-group').exists()).toBe(true)
    expect(wrapper.find('.n-input-group').element.children.length).toBe(3)
    expect(
      wrapper.find('.n-input-group').element.children[0].getAttribute('class')
    ).toContain('n-input-group-label')
    expect(wrapper.find('.n-input-group').element.children[0].textContent).toBe(
      'test1'
    )
    expect(
      wrapper.find('.n-input-group').element.children[1].getAttribute('class')
    ).toContain('n-input')
    expect(
      wrapper.find('.n-input-group').element.children[2].getAttribute('class')
    ).toContain('n-input-group-label')
    expect(wrapper.find('.n-input-group').element.children[2].textContent).toBe(
      'test2'
    )
    wrapper.unmount()
  })

  it('should work with `blur` `focus` `select` methods', async () => {
    const onBlur = vi.fn()
    const onFocus = vi.fn()
    const onSelect = vi.fn()
    const Mock = defineComponent({
      setup() {
        const inputInstRef = ref<InputInst | null>(null)
        onMounted(() => {
          inputInstRef.value?.focus()
          inputInstRef.value?.blur()
          inputInstRef.value?.select()
        })
        return () => {
          return (
            <NInput
              ref={inputInstRef}
              onBlur={onBlur}
              onFocus={onFocus}
              // @ts-expect-error onSelect is not an exposed jsx prop
              onSelect={onSelect}
            />
          )
        }
      }
    })

    const wrapper = mount(() => <Mock />, {
      attachTo: document.body
    })
    expect(onBlur).toHaveBeenCalled()
    expect(onFocus).toHaveBeenCalled()
    // won't call onSelect because it not a NInput prop
    expect(onSelect).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('should not overwrite a native undo when focus returns before the input event', async () => {
    const onUpdateValue = vi.fn()
    const wrapper = mount(NInput, {
      attachTo: document.body,
      props: {
        value: 'aaa',
        onUpdateValue
      }
    })
    const input = wrapper.find('input').element
    input.dispatchEvent(
      new InputEvent('beforeinput', {
        bubbles: true,
        inputType: 'historyUndo'
      })
    )
    // Chromium has already reverted the DOM value when focus comes back.
    input.value = 'a'
    await wrapper.find('input').trigger('focus')
    expect(input.value).toBe('a')
    input.dispatchEvent(
      new InputEvent('input', {
        bubbles: true,
        inputType: 'historyUndo'
      })
    )
    await wrapper.find('input').trigger('input')
    expect(onUpdateValue).toHaveBeenCalledWith('a', { source: 0 })
    wrapper.unmount()
  })

  it('should still sync the input element when the bound value changes', async () => {
    const wrapper = mount(NInput, {
      props: {
        value: 'aaa'
      }
    })
    await wrapper.setProps({ value: 'bbb' })
    expect(wrapper.find('input').element.value).toBe('bbb')
    wrapper.unmount()
  })
})
