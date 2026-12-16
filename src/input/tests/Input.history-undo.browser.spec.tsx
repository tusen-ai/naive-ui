import { page, userEvent } from 'vitest/browser'
import { createApp, defineComponent, h, nextTick, ref } from 'vue'
import { NInputNumber } from '../../input-number'
import { NInput } from '../index'

type InputComponent = typeof NInput | typeof NInputNumber

async function mountInputs(component: InputComponent) {
  const host = document.createElement('div')
  document.body.append(host)

  const values = ref([2033, 364, 346])
  const app = createApp(
    defineComponent({
      setup() {
        return () =>
          h(
            'div',
            values.value.map((value, index) =>
              component === NInput
                ? h(NInput, {
                    value: String(value),
                    onUpdateValue: (nextValue) => {
                      values.value[index] = Number(nextValue)
                    }
                  })
                : h(NInputNumber, {
                    value,
                    onUpdateValue: (nextValue) => {
                      values.value[index] = nextValue ?? 0
                    }
                  })
            )
          )
      }
    })
  )
  app.mount(host)
  await nextTick()

  return {
    values,
    inputs: Array.from(host.querySelectorAll('input')),
    unmount() {
      app.unmount()
      host.remove()
    }
  }
}

async function typeAtEnd(input: HTMLInputElement, text: string): Promise<void> {
  input.focus()
  input.setSelectionRange(input.value.length, input.value.length)
  await userEvent.type(input, text, { skipClick: true })
  await nextTick()
}

async function undo(): Promise<void> {
  const chord = navigator.platform.includes('Mac')
    ? '{Meta>}z{/Meta}'
    : '{Control>}z{/Control}'
  await userEvent.keyboard(chord)
  await nextTick()
}

describe('input history undo (browser)', () => {
  it('undoes native input edits in reverse order', async () => {
    await page.viewport(800, 600)
    const host = document.createElement('div')
    host.innerHTML
      = '<input value="2033"><input value="364"><input value="346">'
    document.body.append(host)
    const inputs = Array.from(host.querySelectorAll('input'))
    const [first, second, third] = inputs

    try {
      await typeAtEnd(first, '1')
      await typeAtEnd(second, '11')
      await typeAtEnd(third, '11')

      await undo()
      expect(third.value).toBe('346')
      expect(document.activeElement).toBe(third)
      await undo()
      expect(second.value).toBe('364')
      expect(document.activeElement).toBe(second)
      await undo()
      expect(first.value).toBe('2033')
      expect(document.activeElement).toBe(first)
    }
    finally {
      host.remove()
    }
  })

  it.each([
    ['n-input', NInput],
    ['n-input-number', NInputNumber]
  ] as const)(
    'undoes across %s inputs in reverse order',
    async (_name, component) => {
      await page.viewport(800, 600)
      const fixture = await mountInputs(component)
      const [first, second, third] = fixture.inputs as [
        HTMLInputElement,
        HTMLInputElement,
        HTMLInputElement
      ]

      try {
        await typeAtEnd(first, '1')
        await typeAtEnd(second, '11')
        await typeAtEnd(third, '11')

        await undo()
        expect(third.value).toBe('346')
        expect(fixture.values.value).toEqual([20331, 36411, 346])
        expect(document.activeElement).toBe(third)

        await undo()
        expect(second.value).toBe('364')
        expect(fixture.values.value).toEqual([20331, 364, 346])
        expect(document.activeElement).toBe(second)

        await undo()
        expect(first.value).toBe('2033')
        expect(fixture.values.value).toEqual([2033, 364, 346])
        expect(document.activeElement).toBe(first)
      }
      finally {
        fixture.unmount()
      }
    }
  )
})
