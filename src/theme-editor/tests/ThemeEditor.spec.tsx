import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import { NConfigProvider } from '../../config-provider'
import { NInputOtp } from '../../input-otp'
import { darkTheme, lightTheme } from '../../themes'
import { NThemeEditor } from '../index'

enableAutoUnmount(afterEach)

function clickButton(label: string): void {
  Array.from(document.querySelectorAll('button'))
    .find(button => button.textContent === label)!
    .click()
}

async function importTheme(json: string): Promise<void> {
  const input = document.querySelector<HTMLInputElement>('input[type="file"]')!
  Object.defineProperty(input, 'files', {
    configurable: true,
    value: [{ text: async () => json }]
  })
  input.dispatchEvent(new Event('change'))
  await flushPromises()
}

describe('n-theme-editor', () => {
  const createObjectURL = vi.fn((_blob: Blob) => 'blob:theme')
  beforeEach(() => {
    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL: vi.fn() })
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    localStorage.removeItem('naive-ui-theme-overrides')
  })

  async function exportTheme(label: string) {
    createObjectURL.mockClear()
    clickButton(label)
    const reader = new FileReader()
    const json = new Promise<string>((resolve, reject) => {
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = () => reject(reader.error)
    })
    reader.readAsText(createObjectURL.mock.lastCall![0])
    return JSON.parse(await json)
  }

  it('exports light defaults separately from the editor overrides', async () => {
    const wrapper = mount(NThemeEditor)
    await wrapper.get('.n-element').trigger('click')
    const full = await exportTheme('Export Full Theme')
    expect(Object.keys(full).sort()).toEqual(
      Object.keys(lightTheme)
        .filter(key => key !== 'name')
        .sort()
    )
    expect(full.common.primaryColor).toBe(lightTheme.common.primaryColor)
    expect(full.Button.colorPrimary).toBe(full.common.primaryColor)
    expect(full).not.toHaveProperty('name')
    expect(full.common).not.toHaveProperty('name')
    expect(full.Result).not.toHaveProperty('iconColor404')
    expect(await exportTheme('Export')).toEqual({})
  })

  it('keeps default colors for undefined overrides', async () => {
    const wrapper = mount(NConfigProvider, {
      props: { themeOverrides: { common: { primaryColor: undefined } } },
      slots: { default: () => <NThemeEditor /> }
    })
    await wrapper.get('.n-element').trigger('click')
    const full = await exportTheme('Export Full Theme')
    expect(full.common.primaryColor).toBe(lightTheme.common.primaryColor)
    expect(full.Anchor.railColorActive).toBe(lightTheme.common.primaryColor)
  })

  it('preserves built-in overrides when importing a full theme', async () => {
    const wrapper = mount(NThemeEditor, {
      slots: { default: () => <NInputOtp /> }
    })
    await wrapper.get('.n-element').trigger('click')
    const input = wrapper.get<HTMLElement>('.n-input-otp .n-input').element
    const padding = () => input.style.getPropertyValue('--n-padding-left')
    expect(padding()).toBe('0')
    const full = await exportTheme('Export Full Theme')
    await importTheme(JSON.stringify(full))
    expect(padding()).toBe('0')
    expect(await exportTheme('Export')).toEqual({})
    await importTheme(
      JSON.stringify({ Input: { paddingMedium: full.Input.paddingMedium } })
    )
    expect(padding()).toBe('12px')
  })

  it('round-trips resolved variables and explicit overrides in dark mode', async () => {
    const peers = { InternalSelection: { textColor: '#123456' } }
    const wrapper = mount(NConfigProvider, {
      props: {
        theme: darkTheme,
        themeOverrides: {
          common: { primaryColor: '#aaaaaa' },
          Button: { colorPrimary: '#bbbbbb', borderRadiusSmall: '8px' },
          Checkbox: { common: { primaryColor: '#abcdef' } },
          Select: { peers }
        }
      },
      slots: { default: () => <NThemeEditor /> }
    })
    await wrapper.get('.n-element').trigger('click')
    const edits = {
      common: { primaryColor: '#112233' },
      Button: { colorPrimary: '#445566' }
    }
    await importTheme(JSON.stringify(edits))
    const full = await exportTheme('Export Full Theme')
    expect(full.common.bodyColor).toBe(darkTheme.common.bodyColor)
    expect(full.Button).toMatchObject({
      colorPrimary: '#445566',
      rippleColorPrimary: '#112233',
      borderRadiusSmall: '8px'
    })
    expect(full.Select.peers).toEqual(peers)
    expect(full.Checkbox.colorChecked).toBe('#abcdef')
    expect(full.Heatmap.activeColors).toEqual(
      darkTheme.Heatmap.self!(darkTheme.common).activeColors
    )
    expect(await exportTheme('Export')).toEqual(edits)

    full.Button.colorPrimary = '#778899'
    await importTheme(JSON.stringify(full))
    expect(await exportTheme('Export')).toEqual({
      common: edits.common,
      Button: { colorPrimary: '#778899' }
    })
    expect(await exportTheme('Export Full Theme')).toEqual(full)

    Array.from(
      document.querySelectorAll<HTMLElement>('.n-collapse-item__header-main')
    )
      .find(header => header.textContent === 'Heatmap')!
      .click()
    await nextTick()
    expect(document.body.textContent).toContain('rectSizeMedium')
    expect(document.body.textContent).not.toContain('activeColors')
  })

  it('keeps the previous edits when the imported file is invalid', async () => {
    const alert = vi.spyOn(window, 'alert').mockImplementation(() => {})
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mount(NThemeEditor)
    await wrapper.get('.n-element').trigger('click')
    const edits = { Button: { color: '#123456' } }
    await importTheme(JSON.stringify(edits))
    await importTheme('{"Button":[]}')
    expect(alert).toHaveBeenCalledOnce()
    expect(await exportTheme('Export')).toEqual(edits)
  })
})
