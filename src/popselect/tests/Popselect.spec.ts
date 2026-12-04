import { DOMWrapper, mount } from '@vue/test-utils'
import { h } from 'vue'
import { NScrollbar } from '../../_internal'
import { NPopselect } from '../index'

describe('n-popselect', () => {
  it('should work with import on demand', () => {
    mount(NPopselect, {
      slots: {
        default: () => 'star kirby'
      }
    })
  })

  it('should be active after clicked and options `disabled`', async () => {
    const wrapper = mount(NPopselect, {
      attachTo: document.body,
      props: {
        trigger: 'click',
        value: '',
        options: [
          { label: 'Drive My Car', value: 'Drive My Car' },
          { label: 'Norwegian Wood', value: 'Norwegian Wood' },
          { label: 'Nowhere Man', value: 'Nowhere Man', disabled: true }
        ]
      },
      slots: {
        default: () => h('button', { class: 'test-btn' }, '点击打开')
      }
    })

    await wrapper.find('.test-btn').trigger('click')
    expect(
      document.querySelector('.n-base-select-option--disabled')?.textContent
    ).toBe('Nowhere Man')
    expect(document.querySelector('.n-base-select-menu')).not.toEqual(null)

    await wrapper.find('.test-btn').trigger('click')
    expect(document.querySelector('.n-base-select-menu')).toEqual(null)

    wrapper.unmount()
  })

  it('should work with `multiple` and `scrollable` prop', async () => {
    const wrapper = mount(NPopselect, {
      attachTo: document.body,
      props: {
        multiple: true,
        trigger: 'click',
        value: '',
        options: [
          { label: 'Drive My Car', value: 'Drive My Car' },
          { label: 'Norwegian Wood', value: 'Norwegian Wood' },
          { label: 'Nowhere Man', value: 'Nowhere Man' }
        ]
      },
      slots: {
        default: () => h('button', { class: 'test-btn' }, '点击打开')
      }
    })

    await wrapper.find('.test-btn').trigger('click')
    expect(document.querySelector('.n-base-select-menu--multiple')).not.toEqual(
      null
    )

    await wrapper.setProps({ scrollable: true })
    expect(wrapper.findComponent(NScrollbar).exists()).not.toEqual(null)

    wrapper.unmount()
  })

  it.each([false, true])(
    'should select options with custom fields: %s',
    async (customFields) => {
      const options = customFields
        ? [
            { id: 1, name: 'test1' },
            { id: 2, name: 'test2' }
          ]
        : [
            { value: 1, label: 'test1' },
            { value: 2, label: 'test2' }
          ]
      const onUpdateValue = vi.fn()
      const wrapper = mount(NPopselect, {
        attachTo: document.body,
        props: {
          trigger: 'click',
          value: 1,
          options,
          onUpdateValue
        },
        attrs: customFields
          ? { 'label-field': 'name', 'value-field': 'id' }
          : {},
        slots: {
          default: () => h('button', { class: 'test-btn' }, 'Open')
        }
      })

      try {
        await wrapper.find('.test-btn').trigger('click')
        const menu = new DOMWrapper(document.body)
        const optionNodes = menu.findAll('.n-base-select-option')
        expect(optionNodes.map(option => option.text())).toEqual([
          'test1',
          'test2'
        ])
        expect(optionNodes[0].classes()).toContain(
          'n-base-select-option--selected'
        )

        await optionNodes[1].trigger('click')
        expect(onUpdateValue).toHaveBeenCalledTimes(1)
        expect(onUpdateValue).toHaveBeenCalledWith(2, options[1])

        await wrapper.setProps({ value: 2 })
        await wrapper.find('.test-btn').trigger('click')
        expect(menu.find('.n-base-select-option--selected').text()).toBe(
          'test2'
        )
      }
      finally {
        wrapper.unmount()
      }
    }
  )

  it('should add and remove multiple values with custom fields', async () => {
    const options = [
      { id: 'first', name: 'test1' },
      { id: 'second', name: 'test2' }
    ]
    const onUpdateValue = vi.fn()
    const wrapper = mount(NPopselect, {
      attachTo: document.body,
      props: {
        trigger: 'click',
        multiple: true,
        value: ['first'],
        labelField: 'name',
        valueField: 'id',
        options,
        onUpdateValue
      },
      slots: {
        default: () => h('button', { class: 'test-btn' }, 'Open')
      }
    })

    try {
      await wrapper.find('.test-btn').trigger('click')
      const menu = new DOMWrapper(document.body)
      await menu.findAll('.n-base-select-option')[1].trigger('click')
      expect(onUpdateValue).toHaveBeenNthCalledWith(
        1,
        ['first', 'second'],
        options
      )

      await wrapper.setProps({ value: ['first', 'second'] })
      expect(menu.findAll('.n-base-select-option--selected')).toHaveLength(2)
      await menu.findAll('.n-base-select-option')[0].trigger('click')
      expect(onUpdateValue).toHaveBeenNthCalledWith(2, ['second'], [options[1]])

      await wrapper.setProps({ value: ['second'] })
      expect(menu.find('.n-base-select-option--selected').text()).toBe('test2')
      expect(onUpdateValue).toHaveBeenCalledTimes(2)
    }
    finally {
      wrapper.unmount()
    }
  })

  it('should cancel a selected value with custom fields', async () => {
    const onUpdateValue = vi.fn()
    const wrapper = mount(NPopselect, {
      attachTo: document.body,
      props: {
        trigger: 'click',
        cancelable: true,
        value: 'first',
        labelField: 'name',
        valueField: 'id',
        options: [{ id: 'first', name: 'test1' }],
        onUpdateValue
      },
      slots: {
        default: () => h('button', { class: 'test-btn' }, 'Open')
      }
    })

    try {
      await wrapper.find('.test-btn').trigger('click')
      const menu = new DOMWrapper(document.body)
      await menu.find('.n-base-select-option--selected').trigger('click')
      expect(onUpdateValue).toHaveBeenCalledTimes(1)
      expect(onUpdateValue).toHaveBeenCalledWith(null, null)

      await wrapper.setProps({ value: null })
      expect(menu.find('.n-base-select-option--selected').exists()).toBe(false)
    }
    finally {
      wrapper.unmount()
    }
  })
})
