import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import { NSplit } from '../index'

function mockElementRect(el: Element, rect: Partial<DOMRect>): void {
  vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    width: 0,
    height: 0,
    x: 0,
    y: 0,
    toJSON: () => ({}),
    ...rect
  } as DOMRect)
}

describe('n-split', () => {
  it('should work with import on demand', () => {
    mount(NSplit)
  })

  it('should work with `direction` prop', async () => {
    const wrapper = mount(NSplit)
    expect(wrapper.find('.n-split').classes()).toContain('n-split--horizontal')

    await wrapper.setProps({ direction: 'vertical' })
    expect(wrapper.find('.n-split').classes()).toContain('n-split--vertical')
    wrapper.unmount()
  })

  it('should work with `defaultSize` prop', async () => {
    const wrapper = mount(NSplit, {
      props: { defaultSize: 0.3 }
    })
    // The style uses calc() format: flex: 0 0 calc(30% - 0.9px)
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 calc(30%'
    )
    wrapper.unmount()
  })

  it('should work with `size` prop (controlled)', async () => {
    const wrapper = mount(NSplit, {
      props: { size: 0.4 }
    })
    // The style uses calc() format
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 calc(40%'
    )

    await wrapper.setProps({ size: 0.6 })
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 calc(60%'
    )
    wrapper.unmount()
  })

  it('should work with `min` and `max` props', async () => {
    const onUpdateSize = vi.fn()
    const wrapper = mount(NSplit, {
      props: {
        min: 0.2,
        max: 0.8,
        onUpdateSize
      }
    })

    expect(wrapper.find('.n-split').exists()).toBe(true)
    wrapper.unmount()
  })

  it('should work with `disabled` prop', async () => {
    const wrapper = mount(NSplit, {
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })
    // When not disabled, resize trigger should exist
    expect(wrapper.find('.n-split__resize-trigger-wrapper').exists()).toBe(true)

    await wrapper.setProps({ disabled: true })
    // When disabled, resize trigger should not exist
    expect(wrapper.find('.n-split__resize-trigger-wrapper').exists()).toBe(
      false
    )
    wrapper.unmount()
  })

  it('should work with `resizeTriggerSize` prop', async () => {
    const wrapper = mount(NSplit, {
      props: { resizeTriggerSize: 5 },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })
    expect(wrapper.find('.n-split__resize-trigger-wrapper').exists()).toBe(true)
    wrapper.unmount()
  })

  it('should work with slot 1 and slot 2', () => {
    const wrapper = mount(NSplit, {
      slots: {
        1: () => h('div', { class: 'pane-1-content' }, 'Pane 1'),
        2: () => h('div', { class: 'pane-2-content' }, 'Pane 2')
      }
    })
    expect(wrapper.find('.pane-1-content').exists()).toBe(true)
    expect(wrapper.find('.pane-2-content').exists()).toBe(true)
    expect(wrapper.find('.pane-1-content').text()).toBe('Pane 1')
    expect(wrapper.find('.pane-2-content').text()).toBe('Pane 2')
    wrapper.unmount()
  })

  it('should work with `resize-trigger` slot', () => {
    const wrapper = mount(NSplit, {
      slots: {
        'resize-trigger': () =>
          h('div', { class: 'custom-trigger' }, 'Trigger'),
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })
    expect(wrapper.find('.custom-trigger').exists()).toBe(true)
    expect(wrapper.find('.custom-trigger').text()).toBe('Trigger')
    wrapper.unmount()
  })

  it('should work with `pane1Class` and `pane2Class` props', () => {
    const wrapper = mount(NSplit, {
      props: {
        pane1Class: 'custom-pane-1',
        pane2Class: 'custom-pane-2'
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })
    expect(wrapper.find('.n-split-pane-1').classes()).toContain('custom-pane-1')
    expect(wrapper.find('.n-split-pane-2').classes()).toContain('custom-pane-2')
    wrapper.unmount()
  })

  it('should work with `pane1Style` and `pane2Style` props', () => {
    const wrapper = mount(NSplit, {
      props: {
        pane1Style: { backgroundColor: 'red' },
        pane2Style: { backgroundColor: 'blue' }
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'background-color: red'
    )
    expect(wrapper.find('.n-split-pane-2').attributes('style')).toContain(
      'background-color: blue'
    )
    wrapper.unmount()
  })

  it('should call onUpdateSize when size changes', async () => {
    const onUpdateSize = vi.fn()
    const wrapper = mount(NSplit, {
      props: {
        onUpdateSize,
        defaultSize: 0.5
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })

    // Trigger resize by simulating drag
    const trigger = wrapper.find('.n-split__resize-trigger-wrapper')
    expect(trigger.exists()).toBe(true)

    wrapper.unmount()
  })

  it('should work with `watchProps` including defaultSize', async () => {
    const wrapper = mount(NSplit, {
      props: {
        defaultSize: 0.3,
        watchProps: ['defaultSize']
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })

    await wrapper.setProps({ defaultSize: 0.7 })
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 calc(70%'
    )
    wrapper.unmount()
  })

  it('should work with string size (pixel mode)', async () => {
    const wrapper = mount(NSplit, {
      props: {
        size: '200px'
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })

    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 200px'
    )
    wrapper.unmount()
  })

  it('should work with `onDragStart`, `onDragMove`, `onDragEnd` callbacks', async () => {
    const onDragStart = vi.fn()
    const onDragMove = vi.fn()
    const onDragEnd = vi.fn()

    const wrapper = mount(NSplit, {
      props: {
        onDragStart,
        onDragMove,
        onDragEnd
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })

    const trigger = wrapper.find('.n-split__resize-trigger-wrapper')
    expect(trigger.exists()).toBe(true)
    wrapper.unmount()
  })

  it('should defer size updates until mouseup when `lazy` is true (horizontal ratio mode)', async () => {
    const onUpdateSize = vi.fn()
    const onDragStart = vi.fn()
    const onDragMove = vi.fn()
    const onDragEnd = vi.fn()
    const wrapper = mount(NSplit, {
      props: {
        defaultSize: 0.5,
        lazy: true,
        onUpdateSize,
        onDragStart,
        onDragMove,
        onDragEnd
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })

    const splitEl = wrapper.find('.n-split').element
    const trigger = wrapper.find('.n-split__resize-trigger-wrapper')
    mockElementRect(splitEl, { left: 0, top: 0, width: 203, height: 100 })
    mockElementRect(trigger.element, {
      left: 100,
      top: 0,
      width: 3,
      height: 100
    })

    expect(wrapper.find('.n-split__resize-indicator').exists()).toBe(false)

    await trigger.trigger('mousedown', { clientX: 101 })
    expect(onDragStart).toHaveBeenCalledTimes(1)
    expect(onUpdateSize).not.toHaveBeenCalled()
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 calc(50%'
    )
    const indicatorOnDown = wrapper.find('.n-split__resize-indicator')
    expect(indicatorOnDown.exists()).toBe(true)
    expect(indicatorOnDown.attributes('style')).toContain('left: 100px')
    expect(indicatorOnDown.attributes('style')).toContain('width: 3px')

    document.body.dispatchEvent(
      new MouseEvent('mousemove', { bubbles: true, clientX: 141 })
    )
    await nextTick()
    expect(onDragMove).toHaveBeenCalledTimes(1)
    expect(onUpdateSize).not.toHaveBeenCalled()
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 calc(50%'
    )
    expect(
      wrapper.find('.n-split__resize-indicator').attributes('style')
    ).toContain('left: 140px')

    document.body.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }))
    await nextTick()
    expect(onDragEnd).toHaveBeenCalledTimes(1)
    expect(onUpdateSize).toHaveBeenCalledTimes(1)
    expect(onUpdateSize).toHaveBeenCalledWith(0.7)
    expect(wrapper.find('.n-split__resize-indicator').exists()).toBe(false)
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 calc(70%'
    )
    wrapper.unmount()
  })

  it('should clamp indicator and deferred size to min/max in vertical `lazy` mode', async () => {
    const onUpdateSize = vi.fn()
    const wrapper = mount(NSplit, {
      props: {
        direction: 'vertical',
        defaultSize: 0.5,
        min: 0.2,
        max: 0.8,
        resizeTriggerSize: 5,
        lazy: true,
        onUpdateSize
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })

    const splitEl = wrapper.find('.n-split').element
    const trigger = wrapper.find('.n-split__resize-trigger-wrapper')
    mockElementRect(splitEl, { left: 0, top: 0, width: 100, height: 205 })
    mockElementRect(trigger.element, {
      left: 0,
      top: 100,
      width: 100,
      height: 5
    })

    await trigger.trigger('mousedown', { clientY: 102 })
    document.body.dispatchEvent(
      new MouseEvent('mousemove', { bubbles: true, clientY: 250 })
    )
    await nextTick()

    expect(onUpdateSize).not.toHaveBeenCalled()
    const indicator = wrapper.find('.n-split__resize-indicator')
    expect(indicator.exists()).toBe(true)
    expect(indicator.attributes('style')).toContain('top: 160px')
    expect(indicator.attributes('style')).toContain('height: 5px')

    document.body.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }))
    await nextTick()
    expect(onUpdateSize).toHaveBeenCalledTimes(1)
    expect(onUpdateSize).toHaveBeenCalledWith(0.8)
    expect(wrapper.find('.n-split__resize-indicator').exists()).toBe(false)
    wrapper.unmount()
  })

  it('should work with pixel mode when `lazy` is true', async () => {
    const onUpdateSize = vi.fn()
    const wrapper = mount(NSplit, {
      props: {
        defaultSize: '100px',
        lazy: true,
        onUpdateSize
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })

    const splitEl = wrapper.find('.n-split').element
    const trigger = wrapper.find('.n-split__resize-trigger-wrapper')
    mockElementRect(splitEl, { left: 0, top: 0, width: 303, height: 100 })
    mockElementRect(trigger.element, {
      left: 100,
      top: 0,
      width: 3,
      height: 100
    })

    await trigger.trigger('mousedown', { clientX: 100 })
    document.body.dispatchEvent(
      new MouseEvent('mousemove', { bubbles: true, clientX: 150 })
    )
    await nextTick()
    expect(onUpdateSize).not.toHaveBeenCalled()
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 100px'
    )

    document.body.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }))
    await nextTick()
    expect(onUpdateSize).toHaveBeenCalledTimes(1)
    expect(onUpdateSize).toHaveBeenCalledWith('150px')
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 150px'
    )
    wrapper.unmount()
  })

  it('should reactively toggle `lazy` prop', async () => {
    const onUpdateSize = vi.fn()
    const wrapper = mount(NSplit, {
      props: {
        defaultSize: 0.5,
        lazy: false,
        onUpdateSize
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })

    const splitEl = wrapper.find('.n-split').element
    const trigger = wrapper.find('.n-split__resize-trigger-wrapper')
    mockElementRect(splitEl, { left: 0, top: 0, width: 203, height: 100 })
    mockElementRect(trigger.element, {
      left: 100,
      top: 0,
      width: 3,
      height: 100
    })

    // Non-lazy: updates immediately and does not render indicator
    await trigger.trigger('mousedown', { clientX: 100 })
    expect(wrapper.find('.n-split__resize-indicator').exists()).toBe(false)
    document.body.dispatchEvent(
      new MouseEvent('mousemove', { bubbles: true, clientX: 120 })
    )
    await nextTick()
    expect(onUpdateSize).toHaveBeenLastCalledWith(0.6)
    document.body.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }))
    await nextTick()

    onUpdateSize.mockClear()

    // Toggle lazy to true dynamically
    await wrapper.setProps({ lazy: true })
    mockElementRect(trigger.element, {
      left: 120,
      top: 0,
      width: 3,
      height: 100
    })

    await trigger.trigger('mousedown', { clientX: 120 })
    expect(wrapper.find('.n-split__resize-indicator').exists()).toBe(true)
    document.body.dispatchEvent(
      new MouseEvent('mousemove', { bubbles: true, clientX: 160 })
    )
    await nextTick()
    expect(onUpdateSize).not.toHaveBeenCalled()

    document.body.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }))
    await nextTick()
    expect(onUpdateSize).toHaveBeenCalledTimes(1)
    expect(onUpdateSize).toHaveBeenCalledWith(0.8)
    expect(wrapper.find('.n-split__resize-indicator').exists()).toBe(false)
    wrapper.unmount()
  })

  it('should not call onUpdateSize on click without drag when `lazy` is true', async () => {
    const onUpdateSize = vi.fn()
    const onDragStart = vi.fn()
    const onDragEnd = vi.fn()
    const wrapper = mount(NSplit, {
      props: {
        defaultSize: 0.5,
        lazy: true,
        onUpdateSize,
        onDragStart,
        onDragEnd
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })

    const splitEl = wrapper.find('.n-split').element
    const trigger = wrapper.find('.n-split__resize-trigger-wrapper')
    mockElementRect(splitEl, { left: 0, top: 0, width: 203, height: 100 })
    mockElementRect(trigger.element, {
      left: 100,
      top: 0,
      width: 3,
      height: 100
    })

    await trigger.trigger('mousedown', { clientX: 101 })
    expect(onDragStart).toHaveBeenCalledTimes(1)
    expect(wrapper.find('.n-split__resize-indicator').exists()).toBe(true)

    document.body.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }))
    await nextTick()

    expect(onDragEnd).toHaveBeenCalledTimes(1)
    expect(onUpdateSize).not.toHaveBeenCalled()
    expect(wrapper.find('.n-split__resize-indicator').exists()).toBe(false)
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 calc(50%'
    )
    wrapper.unmount()
  })

  it('should work with controlled `size` and `onUpdate:size` when `lazy` is true', async () => {
    const onUpdateSize = vi.fn()
    const wrapper = mount(NSplit, {
      props: {
        size: 0.4,
        lazy: true,
        'onUpdate:size': (value: number | string) => {
          onUpdateSize(value)
          void wrapper.setProps({ size: value })
        }
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })

    const splitEl = wrapper.find('.n-split').element
    const trigger = wrapper.find('.n-split__resize-trigger-wrapper')
    mockElementRect(splitEl, { left: 0, top: 0, width: 203, height: 100 })
    mockElementRect(trigger.element, {
      left: 80,
      top: 0,
      width: 3,
      height: 100
    })

    await trigger.trigger('mousedown', { clientX: 81 })
    document.body.dispatchEvent(
      new MouseEvent('mousemove', { bubbles: true, clientX: 121 })
    )
    await nextTick()

    expect(onUpdateSize).not.toHaveBeenCalled()
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 calc(40%'
    )

    document.body.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }))
    await nextTick()

    expect(onUpdateSize).toHaveBeenCalledTimes(1)
    expect(onUpdateSize).toHaveBeenCalledWith(0.6)
    expect(wrapper.find('.n-split-pane-1').attributes('style')).toContain(
      'flex: 0 0 calc(60%'
    )
    wrapper.unmount()
  })

  it('should clean up listeners and cursor without committing size when unmounted mid-drag in `lazy` mode', async () => {
    const onUpdateSize = vi.fn()
    const onDragEnd = vi.fn()
    const wrapper = mount(NSplit, {
      props: {
        defaultSize: 0.5,
        lazy: true,
        onUpdateSize,
        onDragEnd
      },
      slots: {
        1: () => 'Pane 1',
        2: () => 'Pane 2'
      }
    })

    const splitEl = wrapper.find('.n-split').element
    const trigger = wrapper.find('.n-split__resize-trigger-wrapper')
    mockElementRect(splitEl, { left: 0, top: 0, width: 203, height: 100 })
    mockElementRect(trigger.element, {
      left: 100,
      top: 0,
      width: 3,
      height: 100
    })

    await trigger.trigger('mousedown', { clientX: 101 })
    expect(document.body.style.cursor).toBe('col-resize')
    document.body.dispatchEvent(
      new MouseEvent('mousemove', { bubbles: true, clientX: 151 })
    )
    await nextTick()

    wrapper.unmount()
    expect(document.body.style.cursor).toBe('')

    document.body.dispatchEvent(
      new MouseEvent('mousemove', { bubbles: true, clientX: 171 })
    )
    document.body.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }))
    await nextTick()

    expect(onUpdateSize).not.toHaveBeenCalled()
    expect(onDragEnd).not.toHaveBeenCalled()
  })

  it('should not clobber document.body.style.cursor when unmounting or disabling an idle split', async () => {
    document.body.style.cursor = 'wait'
    try {
      const wrapper = mount(NSplit, {
        props: {
          lazy: true
        },
        slots: {
          1: () => 'Pane 1',
          2: () => 'Pane 2'
        }
      })

      await wrapper.setProps({ disabled: true })
      expect(document.body.style.cursor).toBe('wait')

      wrapper.unmount()
      expect(document.body.style.cursor).toBe('wait')
    }
    finally {
      document.body.style.cursor = ''
    }
  })
})
