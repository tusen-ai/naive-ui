import type { TooltipProps } from '../index'
import { mount } from '@vue/test-utils'
import { h, nextTick, ref } from 'vue'
import { NConfigProvider } from '../../config-provider'
import { NPopover } from '../../popover'
import { darkTheme } from '../../themes'
import { NTooltip } from '../index'

describe('n-tooltip', () => {
  it('should work with import on demand', () => {
    mount(NTooltip, {
      slots: {
        trigger: () => '07akioni'
      }
    })
  })

  it('should work with `show` props', async () => {
    const wrapper = mount(NTooltip, {
      slots: {
        default: () => 'test-default',
        trigger: () => 'test-trigger'
      },
      attachTo: document.body
    })
    expect(document.querySelector('.n-tooltip')).toEqual(null)

    await wrapper.setProps({ show: true })
    expect(document.querySelector('.n-tooltip')).not.toEqual(null)
    wrapper.unmount()
  })

  describe.each([
    { mode: 'inline styles', inlineThemeDisabled: false },
    { mode: 'theme classes', inlineThemeDisabled: true }
  ])('theme overrides with $mode', ({ inlineThemeDisabled }) => {
    it.each([
      { name: 'light', theme: undefined },
      { name: 'dark', theme: darkTheme }
    ])(
      'should isolate $name Tooltip colors from global Popover overrides',
      async ({ theme }) => {
        const wrapper = mount(NConfigProvider, {
          props: { theme, inlineThemeDisabled },
          slots: {
            default: () => [
              h(
                NTooltip,
                { show: true, animated: false },
                {
                  trigger: () => h('button', 'Tooltip'),
                  default: () => 'Tooltip content'
                }
              ),
              h(
                NPopover,
                { show: true, animated: false },
                {
                  trigger: () => h('button', 'Popover'),
                  default: () => 'Popover content'
                }
              )
            ]
          },
          attachTo: document.body
        })
        try {
          const tooltip = document.querySelector<HTMLElement>('.n-tooltip')!
          const popover = document.querySelector<HTMLElement>(
            '.n-popover:not(.n-tooltip)'
          )!
          const originalColor
            = getComputedStyle(tooltip).getPropertyValue('--n-color')
          expect(originalColor).not.toBe('')

          for (const color of ['red', 'blue']) {
            await wrapper.setProps({
              themeOverrides: { Popover: { color } }
            })
            expect(
              getComputedStyle(popover).getPropertyValue('--n-color')
            ).toBe(color)
            expect(
              getComputedStyle(tooltip).getPropertyValue('--n-color')
            ).toBe(originalColor)
          }
        }
        finally {
          wrapper.unmount()
        }
      }
    )

    it('should preserve Tooltip color override precedence', async () => {
      const themeOverrides = ref<TooltipProps['themeOverrides']>()
      const wrapper = mount(NConfigProvider, {
        props: {
          inlineThemeDisabled,
          themeOverrides: {
            Popover: { color: 'red' }
          }
        },
        slots: {
          default: () =>
            h(
              NTooltip,
              {
                show: true,
                animated: false,
                builtinThemeOverrides: { color: 'yellow' },
                themeOverrides: themeOverrides.value
              },
              {
                trigger: () => h('button', 'Tooltip'),
                default: () => 'Tooltip content'
              }
            )
        },
        attachTo: document.body
      })
      try {
        const tooltip = document.querySelector<HTMLElement>('.n-tooltip')!
        expect(getComputedStyle(tooltip).getPropertyValue('--n-color')).toBe(
          'yellow'
        )

        await wrapper.setProps({
          themeOverrides: {
            Popover: { color: 'red' },
            Tooltip: { color: 'blue' }
          }
        })
        expect(getComputedStyle(tooltip).getPropertyValue('--n-color')).toBe(
          'blue'
        )

        themeOverrides.value = { color: 'green' }
        await nextTick()
        expect(getComputedStyle(tooltip).getPropertyValue('--n-color')).toBe(
          'green'
        )

        await wrapper.setProps({
          themeOverrides: {
            Popover: { color: 'orange' },
            Tooltip: { color: 'purple' }
          }
        })
        expect(getComputedStyle(tooltip).getPropertyValue('--n-color')).toBe(
          'green'
        )
      }
      finally {
        wrapper.unmount()
      }
    })

    it('should preserve explicit Popover peer color overrides', async () => {
      const themeOverrides = ref<TooltipProps['themeOverrides']>({
        color: 'green'
      })
      const wrapper = mount(NConfigProvider, {
        props: {
          inlineThemeDisabled,
          themeOverrides: {
            Popover: { color: 'red' },
            Tooltip: {
              color: 'blue',
              peers: { Popover: { color: 'purple' } }
            }
          }
        },
        slots: {
          default: () =>
            h(
              NTooltip,
              {
                show: true,
                animated: false,
                themeOverrides: themeOverrides.value
              },
              {
                trigger: () => h('button', 'Tooltip'),
                default: () => 'Tooltip content'
              }
            )
        },
        attachTo: document.body
      })
      try {
        const tooltip = document.querySelector<HTMLElement>('.n-tooltip')!
        expect(getComputedStyle(tooltip).getPropertyValue('--n-color')).toBe(
          'purple'
        )

        themeOverrides.value = {
          color: 'green',
          peers: { Popover: { color: 'orange' } }
        }
        await nextTick()
        expect(getComputedStyle(tooltip).getPropertyValue('--n-color')).toBe(
          'orange'
        )
      }
      finally {
        wrapper.unmount()
      }
    })

    it.each(['themeOverrides', 'builtinThemeOverrides'] as const)(
      'should keep Tooltip %s common variables separate from Popover',
      async (overrideProp) => {
        const wrapper = mount(NConfigProvider, {
          props: {
            inlineThemeDisabled,
            themeOverrides: {
              Popover: {
                common: { fontSize: '20px', cubicBezierEaseInOut: 'ease-in' }
              }
            }
          },
          slots: {
            default: () =>
              h(
                NTooltip,
                {
                  show: true,
                  animated: false,
                  [overrideProp]: {
                    common: { fontSize: '30px', cubicBezierEaseInOut: 'linear' }
                  }
                },
                {
                  trigger: () => h('button', 'Tooltip'),
                  default: () => 'Tooltip content'
                }
              )
          },
          attachTo: document.body
        })
        try {
          const tooltip = document.querySelector<HTMLElement>('.n-tooltip')!
          expect(
            getComputedStyle(tooltip).getPropertyValue('--n-font-size')
          ).toBe('20px')
          expect(getComputedStyle(tooltip).getPropertyValue('--n-bezier')).toBe(
            'ease-in'
          )

          await wrapper.setProps({
            themeOverrides: {
              Popover: {
                common: { fontSize: '22px', cubicBezierEaseInOut: 'ease-out' }
              }
            }
          })
          expect(
            getComputedStyle(tooltip).getPropertyValue('--n-font-size')
          ).toBe('22px')
          expect(getComputedStyle(tooltip).getPropertyValue('--n-bezier')).toBe(
            'ease-out'
          )
        }
        finally {
          wrapper.unmount()
        }
      }
    )

    it('should preserve explicit Popover common and nested peer overrides', async () => {
      const themeOverrides = ref<TooltipProps['themeOverrides']>()
      const wrapper = mount(NConfigProvider, {
        props: {
          inlineThemeDisabled,
          themeOverrides: {
            Popover: {
              common: { fontSize: '20px', cubicBezierEaseInOut: 'ease-in' },
              peers: { Scrollbar: { color: 'red', width: '12px' } }
            },
            Tooltip: {
              common: { fontSize: '30px' },
              peers: {
                Popover: {
                  common: { fontSize: '24px' },
                  peers: { Scrollbar: { color: 'blue' } }
                }
              }
            }
          }
        },
        slots: {
          default: () =>
            h(
              NTooltip,
              {
                show: true,
                animated: false,
                scrollable: true,
                builtinThemeOverrides: {
                  peers: {
                    Popover: {
                      common: { cubicBezierEaseInOut: 'linear' },
                      peers: { Scrollbar: { colorHover: 'purple' } }
                    }
                  }
                },
                themeOverrides: themeOverrides.value
              },
              {
                trigger: () => h('button', 'Tooltip'),
                default: () => 'Tooltip content'
              }
            )
        },
        attachTo: document.body
      })
      try {
        const tooltip = document.querySelector<HTMLElement>('.n-tooltip')!
        const scrollbar = tooltip.querySelector<HTMLElement>('.n-scrollbar')!
        expect(
          getComputedStyle(tooltip).getPropertyValue('--n-font-size')
        ).toBe('24px')
        expect(getComputedStyle(tooltip).getPropertyValue('--n-bezier')).toBe(
          'linear'
        )
        expect(
          getComputedStyle(scrollbar).getPropertyValue('--n-scrollbar-color')
        ).toBe('blue')

        themeOverrides.value = {
          common: { fontSize: '32px' },
          peers: {
            Popover: {
              common: { fontSize: '26px' },
              peers: { Scrollbar: { color: 'green' } }
            }
          }
        }
        await nextTick()
        expect(
          getComputedStyle(tooltip).getPropertyValue('--n-font-size')
        ).toBe('26px')
        expect(getComputedStyle(tooltip).getPropertyValue('--n-bezier')).toBe(
          'linear'
        )
        expect(
          getComputedStyle(scrollbar).getPropertyValue('--n-scrollbar-color')
        ).toBe('green')
        expect(
          getComputedStyle(scrollbar).getPropertyValue(
            '--n-scrollbar-color-hover'
          )
        ).toBe('purple')
        expect(
          getComputedStyle(scrollbar).getPropertyValue('--n-scrollbar-width')
        ).toBe('12px')
      }
      finally {
        wrapper.unmount()
      }
    })

    it('should ignore undefined Popover peer colors', () => {
      const wrapper = mount(NConfigProvider, {
        props: {
          inlineThemeDisabled,
          themeOverrides: { Popover: { color: 'red' } }
        },
        slots: {
          default: () =>
            h(
              NTooltip,
              {
                show: true,
                animated: false,
                themeOverrides: {
                  color: 'green',
                  peers: { Popover: { color: undefined } }
                }
              },
              {
                trigger: () => h('button', 'Tooltip'),
                default: () => 'Tooltip content'
              }
            )
        },
        attachTo: document.body
      })
      try {
        const tooltip = document.querySelector<HTMLElement>('.n-tooltip')!
        expect(getComputedStyle(tooltip).getPropertyValue('--n-color')).toBe(
          'green'
        )
      }
      finally {
        wrapper.unmount()
      }
    })
  })
})
