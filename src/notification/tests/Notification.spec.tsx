import type { Ref } from 'vue'
import type { NotificationReactive } from '../index'
import { mount } from '@vue/test-utils'
import { sleep } from 'seemly'
import { defineComponent, h, nextTick, onMounted, ref } from 'vue'
import { NNotificationProvider, useNotification } from '../index'

const Provider = defineComponent({
  render() {
    return <NNotificationProvider>{this.$slots}</NNotificationProvider>
  }
})

describe('n-notification', () => {
  it('should work with import on demand', () => {
    mount(NNotificationProvider)
  })
  it('should have correct type', () => {
    const Test = defineComponent({
      setup() {
        const notification = useNotification()
        notification.info({
          title: 'info'
        })
        const notificationReactive = notification.success({
          title: 'success'
        })
        notificationReactive.title = 'cool'
      },
      render() {
        return null
      }
    })
    const wrapper = mount(() => (
      <Provider>{{ default: () => <Test /> }}</Provider>
    ))
    wrapper.unmount()
  })

  it('can change content', async () => {
    const changeContent = vi.fn((nRef: Ref) => {
      nRef.value.content = 'change info'
    })
    const Test = defineComponent({
      setup() {
        const nRef = ref<NotificationReactive | null>(null)
        const notification = useNotification()
        nRef.value = notification.info({
          title: 'info',
          content: 'info'
        })
        setTimeout(() => {
          if (nRef.value) {
            changeContent(nRef)
          }
        })
      },
      render() {
        return null
      }
    })
    const wrapper = mount(() => (
      <Provider>{{ default: () => <Test /> }}</Provider>
    ))
    await nextTick()
    expect(
      document.querySelector('.n-notification-main__content')?.textContent
    ).toEqual('info')
    await sleep(1000)
    expect(changeContent).toHaveBeenCalled()
    expect(
      document.querySelector('.n-notification-main__content')?.textContent
    ).toEqual('change info')
    wrapper.unmount()
  })

  it('should work with onClose', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const onClose = vi.fn()
    const Test = defineComponent({
      setup() {
        const notification = useNotification()
        notification.info({
          title: 'info',
          content: 'info',
          onClose
        })
      },
      render() {
        return null
      }
    })
    const wrapper = mount(() => (
      <Provider>{{ default: () => <Test /> }}</Provider>
    ))
    await nextTick()
    expect(
      warnSpy.mock.calls.some(args =>
        String(args[0]).includes(
          'Invalid prop: type check failed for prop "onClose". Expected Function, got Array'
        )
      )
    ).toBe(false)
    document
      .querySelector<HTMLElement>('.n-notification .n-base-close')
      ?.click()
    await nextTick()
    expect(onClose).toHaveBeenCalledTimes(1)
    wrapper.unmount()
    warnSpy.mockRestore()
  })

  it('should work with duration', async () => {
    const Test = defineComponent({
      setup() {
        const notification = useNotification()
        notification.info({
          title: 'info',
          content: 'info',
          duration: 1000
        })
      },
      render() {
        return null
      }
    })
    const wrapper = mount(() => (
      <Provider>{{ default: () => <Test /> }}</Provider>
    ))
    await nextTick()
    await sleep(500)
    expect(document.querySelector('.n-notification')).not.toEqual(null)
    await sleep(1200)
    expect(document.querySelector('.n-notification')).toBe(null)
    wrapper.unmount()
  })
})

describe('notification-provider', () => {
  it('props.max', async () => {
    const Test = defineComponent({
      setup() {
        const notification = useNotification()
        onMounted(() => {
          notification.info({
            title: 'info',
            content: 'info'
          })
          notification.info({
            title: 'info',
            content: 'info'
          })
          notification.info({
            title: 'info',
            content: 'info'
          })
        })
      },
      render() {
        return null
      }
    })
    const wrapper = mount(NNotificationProvider, {
      props: {
        max: 2
      },
      slots: {
        default: () => <Test />
      }
    })
    await nextTick()
    expect(document.querySelectorAll('.n-notification').length).toBe(2)
    wrapper.unmount()
  })
  it('props.max ignores destroying an already removed notification', async () => {
    let api!: ReturnType<typeof useNotification>
    const Test = defineComponent({
      setup() {
        api = useNotification()
      },
      render() {
        return null
      }
    })
    const wrapper = mount(NNotificationProvider, {
      props: {
        max: 1
      },
      global: {
        stubs: { transition: false }
      },
      slots: {
        default: () => <Test />
      }
    })
    const closed = api.info({ title: 'closed' })
    await nextTick()
    closed.destroy()
    await sleep(300)
    expect(document.querySelectorAll('.n-notification').length).toBe(0)
    // the notification is already gone, destroying it again is a no-op
    closed.destroy()
    api.info({ title: 'first' })
    api.info({ title: 'second' })
    await nextTick()
    await sleep(300)
    expect(document.querySelectorAll('.n-notification').length).toBe(1)
    wrapper.unmount()
  })
  it('should work with `placement` prop', async () => {
    const Test = defineComponent({
      setup() {
        const notification = useNotification()
        notification.info({
          title: 'info',
          content: 'info'
        })
      },
      render() {
        return null
      }
    })
    const wrapper = mount(NNotificationProvider, {
      slots: {
        default: () => <Test />
      }
    })
    await nextTick()
    const container = document.querySelector('.n-notification-container')!
    expect(container).not.toBeFalsy()
    expect(
      container.classList.contains('n-notification-container--top-right')
    ).toEqual(true)
    await wrapper.setProps({ placement: 'top-left' })
    expect(
      container.classList.contains('n-notification-container--top-left')
    ).toEqual(true)
    await wrapper.setProps({ placement: 'bottom-right' })
    expect(
      container.classList.contains('n-notification-container--bottom-right')
    ).toEqual(true)
    await wrapper.setProps({ placement: 'bottom-left' })
    expect(
      container.classList.contains('n-notification-container--bottom-left')
    ).toEqual(true)
    wrapper.unmount()
  })
  it('should work with `destroyAll` method', async () => {
    const Test = defineComponent({
      setup() {
        const notification = useNotification()
        onMounted(() => {
          notification.info({
            title: 'info',
            content: 'info'
          })
          notification.info({
            title: 'info',
            content: 'info'
          })
          notification.destroyAll()
        })
      },
      render() {
        return null
      }
    })
    const wrapper = mount(NNotificationProvider, {
      slots: {
        default: () => <Test />
      }
    })
    await nextTick()
    expect(wrapper.find('.notification-container').exists()).toBe(false)
    wrapper.unmount()
  })
})
