/* eslint-disable unused-imports/no-unused-vars */
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { NSlider } from '../index'

describe('n-slider', () => {
  it('should work with import on demand', () => {
    mount(NSlider)
  })

  it('should work with `defaultValue`', async () => {
    const wrapper = mount(NSlider, {
      props: {
        defaultValue: 23
      }
    })

    const sliderRailFill = wrapper.find('.n-slider-rail__fill')
    expect((sliderRailFill.element as HTMLElement).style.width).toEqual('23%')
    wrapper.unmount()
  })

  it('should work with `marks`', async () => {
    const wrapper = mount(NSlider, {
      props: {
        marks: {
          34: '太棒了',
          75: '不错'
        }
      }
    })

    const sliderDots = wrapper.findAll('.n-slider-dot')
    expect(sliderDots.length).toBe(2)
    expect((sliderDots[0].element as HTMLElement).style.left).toEqual('34%')
    expect((sliderDots[1].element as HTMLElement).style.left).toEqual('75%')

    const sliderMarks = wrapper.findAll('.n-slider-mark')
    expect(sliderMarks.length).toBe(2)

    expect((sliderMarks[0].element as HTMLElement).style.left).toEqual('34%')
    expect(sliderMarks[0].text()).toEqual('太棒了')

    expect((sliderMarks[1].element as HTMLElement).style.left).toEqual('75%')
    expect(sliderMarks[1].text()).toEqual('不错')
    wrapper.unmount()
  })

  it('accept correct callback types', () => {
    function onUpdateValue1(value: number): void {}
    function onUpdateValue2(value: number[]): void {}
    mount(NSlider, {
      props: {
        onUpdateValue: onUpdateValue1
      }
    })
    mount(NSlider, {
      props: {
        onUpdateValue: onUpdateValue2
      }
    })
  })

  it('should work with `disabled` prop', async () => {
    const wrapper = mount(NSlider)

    await wrapper.setProps({ disabled: true })
    expect(wrapper.find('.n-slider').classes()).toContain('n-slider--disabled')
    wrapper.unmount()
  })

  it('should work with `marks` prop', async () => {
    const wrapper = mount(NSlider, {
      props: {
        marks: {
          30: 'test1',
          70: 'test2'
        }
      }
    })

    expect(wrapper.findAll('.n-slider-mark').length).toBe(2)
    expect(wrapper.findAll('.n-slider-mark')[0].attributes('style')).toContain(
      'left: 30%'
    )
    expect(wrapper.findAll('.n-slider-mark')[0].text()).toContain('test1')
    expect(wrapper.findAll('.n-slider-mark')[1].attributes('style')).toContain(
      'left: 70%'
    )
    expect(wrapper.findAll('.n-slider-mark')[1].text()).toContain('test2')
    wrapper.unmount()
  })

  it('should work with `min` & `max` prop', async () => {
    const wrapper = mount(NSlider, {
      props: {
        min: 1,
        max: 101,
        defaultValue: 24
      }
    })

    const sliderRailFill = wrapper.find('.n-slider-rail__fill')
    const element = sliderRailFill.element as HTMLElement
    expect(element.style.left).toEqual('0%')
    expect(element.style.width).toEqual('23%')
    wrapper.unmount()
  })

  it('should work with `range` & `defaultValue` prop', async () => {
    const wrapper = mount(NSlider, {
      props: {
        range: true,
        defaultValue: [24, 49]
      }
    })

    expect(wrapper.findAll('.n-slider-handle-wrapper').length).toBe(2)

    const sliderRailFill = wrapper.find('.n-slider-rail__fill')
    const element = sliderRailFill.element as HTMLElement
    expect(element.style.left).toEqual('24%')
    expect(element.style.width).toEqual('25%')
    wrapper.unmount()
  })

  it('should work with `range` & `min` & `max` prop', async () => {
    const wrapper = mount(NSlider, {
      props: {
        range: true,
        min: 1,
        max: 101,
        defaultValue: [25, 65]
      }
    })

    const sliderRailFill = wrapper.find('.n-slider-rail__fill')
    const element = sliderRailFill.element as HTMLElement
    expect(element.style.left).toEqual('24%')
    expect(element.style.width).toEqual('40%')
    wrapper.unmount()
  })

  it('should work with `vertical` prop', async () => {
    const wrapper = mount(NSlider, {
      props: {
        defaultValue: 77,
        vertical: true
      }
    })

    const sliderRailFill = wrapper.find('.n-slider-rail__fill')
    const firstHandle = wrapper.find('.n-slider-handle-wrapper')
    expect((sliderRailFill.element as HTMLElement).style.height).toEqual('77%')
    expect((firstHandle.element as HTMLElement).style.bottom).toEqual('77%')
    wrapper.unmount()
  })

  it('should work with `range` & `vertical` prop', async () => {
    const wrapper = mount(NSlider, {
      props: {
        range: true,
        defaultValue: [24, 49],
        vertical: true
      }
    })

    const sliderRailFill = wrapper.find('.n-slider-rail__fill')
    const element = sliderRailFill.element as HTMLElement
    expect(element.style.bottom).toEqual('24%')
    expect(element.style.height).toEqual('25%')
    expect(
      wrapper.findAll('.n-slider-handle-wrapper')[0].attributes('style')
    ).toContain('bottom: 24%')
    expect(
      wrapper.findAll('.n-slider-handle-wrapper')[1].attributes('style')
    ).toContain('bottom: 49%')
    wrapper.unmount()
  })

  it('should work with `reverse` prop', async () => {
    const wrapper = mount(NSlider)

    expect(wrapper.find('.n-slider').classes()).not.toContain(
      'n-slider--reverse'
    )

    await wrapper.setProps({ reverse: true })
    expect(wrapper.find('.n-slider').classes()).toContain('n-slider--reverse')
    wrapper.unmount()
  })

  it('should slided to the specific mark when step is `mark`', async () => {
    const wrapper = mount(NSlider, {
      props: {
        defaultValue: 0,
        step: 'mark',
        marks: {
          30: '30',
          70: '70'
        }
      }
    })
    const mouseDown = new MouseEvent('mousedown', {
      clientX: 25
    })
    const slider = wrapper.find('.n-slider')
    const handle = wrapper.find('.n-slider-handle-wrapper')
    ;(slider.element as HTMLElement).style.width = '100px'
    ;(slider.element as HTMLElement).dispatchEvent(mouseDown)
    await nextTick()
    expect((handle.element as HTMLElement).style.left).toEqual('30%')
    wrapper.unmount()
  })

  it('should step from `min` when `min` is not a multiple of `step`', async () => {
    const onUpdateValue = vi.fn()
    const wrapper = mount(NSlider, {
      props: {
        min: 1.5,
        max: 10,
        step: 1,
        defaultValue: 1.5,
        'onUpdate:value': onUpdateValue
      }
    })
    const handle = wrapper.find('.n-slider-handle-wrapper')
    await handle.trigger('focus')
    const rail = wrapper.find('.n-slider')
    await rail.trigger('keydown', { key: 'ArrowRight' })
    expect(onUpdateValue).toHaveBeenLastCalledWith(2.5)
    await rail.trigger('keydown', { key: 'ArrowRight' })
    expect(onUpdateValue).toHaveBeenLastCalledWith(3.5)
    await rail.trigger('keydown', { key: 'ArrowLeft' })
    expect(onUpdateValue).toHaveBeenLastCalledWith(2.5)
    wrapper.unmount()

    const onUpdateValue2 = vi.fn()
    const wrapper2 = mount(NSlider, {
      props: {
        min: 5,
        max: 95,
        step: 10,
        defaultValue: 5,
        'onUpdate:value': onUpdateValue2
      }
    })
    await wrapper2.find('.n-slider-handle-wrapper').trigger('focus')
    await wrapper2.find('.n-slider').trigger('keydown', { key: 'ArrowRight' })
    expect(onUpdateValue2).toHaveBeenLastCalledWith(15)
    wrapper2.unmount()
  })

  it('should round a clicked value to the grid that starts at `min`', async () => {
    const onUpdateValue = vi.fn()
    const wrapper = mount(NSlider, {
      props: {
        min: 1.5,
        max: 11.5,
        step: 1,
        defaultValue: 5.5,
        'onUpdate:value': onUpdateValue
      }
    })
    const rail = wrapper.find('.n-slider-handles')
    ;(rail.element as HTMLElement).getBoundingClientRect = () =>
      ({ left: 0, width: 100, top: 0, height: 10, right: 100, bottom: 10 }) as DOMRect
    // 2% of the way along is 1.7, closest to the start of the slider
    ;(wrapper.find('.n-slider').element as HTMLElement).dispatchEvent(
      new MouseEvent('mousedown', { clientX: 2 })
    )
    await nextTick()
    expect(onUpdateValue).toHaveBeenLastCalledWith(1.5)
    // 31% is 4.6, closest to 4.5
    ;(wrapper.find('.n-slider').element as HTMLElement).dispatchEvent(
      new MouseEvent('mousedown', { clientX: 31 })
    )
    await nextTick()
    expect(onUpdateValue).toHaveBeenLastCalledWith(4.5)
    wrapper.unmount()
  })

  it('should have the aria role of "slider"', () => {
    const wrapper = mount(NSlider)
    expect(wrapper.find('.n-slider-handle-wrapper').attributes('role')).toBe(
      'slider'
    )
    wrapper.unmount()
  })

  it('should be some aria properties for "slider"', () => {
    const wrapper = mount(NSlider, {
      props: {
        defaultValue: 50,
        disabled: true
      }
    })
    const handle = wrapper.find('.n-slider-handle-wrapper')
    expect(handle.attributes('aria-valuenow')).toBe('50')
    expect(handle.attributes('aria-valuemin')).toBe('0')
    expect(handle.attributes('aria-valuemax')).toBe('100')
    expect(handle.attributes('aria-orientation')).toBe('horizontal')
    expect(handle.attributes('aria-disabled')).toBe('true')
    wrapper.unmount()
  })
})
