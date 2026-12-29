import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import { NCarousel } from '../index'

it('follows the drag direction across both ends of a loop', async () => {
  const wrapper = mount(NCarousel, {
    attachTo: document.body,
    props: { draggable: true },
    attrs: { style: 'width: 200px; height: 100px' },
    slots: { default: () => [h('div', 'A'), h('div', 'B')] }
  })
  try {
    const slides = wrapper.get<HTMLElement>('.n-carousel__slides')
    await expect
      .poll(() => slides.element.style.transform)
      .toBe('translateX(-200px)')

    await slides.trigger('mousedown', { clientX: 20 })
    await slides.trigger('mousemove', { clientX: 160 })
    await slides.trigger('mouseup')

    expect(wrapper.vm.getCurrentIndex()).toBe(1)
    expect(slides.element.style.transform).toBe('translateX(0px)')
    await slides.trigger('transitionend')

    await slides.trigger('mousedown', { clientX: 180 })
    await slides.trigger('mousemove', { clientX: -20 })
    await slides.trigger('mouseup')
    await nextTick()

    expect(wrapper.vm.getCurrentIndex()).toBe(0)
    expect(slides.element.style.transform).toBe('translateX(-200px)')
  }
  finally {
    wrapper.unmount()
  }
})
