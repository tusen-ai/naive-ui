import { mount } from '@vue/test-utils'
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

  it('closes a hover-triggered menu when the pointer leaves it', async () => {
    const onUpdateShow = vi.fn()
    const wrapper = mount(NPopselect, {
      attachTo: document.body,
      props: {
        trigger: 'hover',
        delay: 0,
        duration: 0,
        onUpdateShow,
        options: [{ label: 'Apple', value: 'apple' }]
      },
      slots: { default: () => h('button', 'Open') }
    })

    try {
      await wrapper.get('button').trigger('mouseenter')
      expect(onUpdateShow).toHaveBeenLastCalledWith(true)
      const menu = document.querySelector('.n-base-select-menu')
      expect(menu).not.toBeNull()
      menu!.dispatchEvent(new MouseEvent('mouseenter'))
      expect(onUpdateShow).toHaveBeenCalledTimes(1)
      menu!.dispatchEvent(new MouseEvent('mouseleave'))
      expect(onUpdateShow.mock.calls).toEqual([[true], [false]])
    }
    finally {
      wrapper.unmount()
    }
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
})
