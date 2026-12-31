import { createApp } from 'vue'
import { NCheckbox, NCheckboxGroup } from '../../checkbox'
import { NForm, NFormItem } from '../index'

function centerY(rect: DOMRect): number {
  return rect.top + rect.height / 2
}

function textCenter(element: Element): number {
  const range = document.createRange()
  range.selectNodeContents(element)
  return centerY(range.getBoundingClientRect())
}

describe('n-form-item', () => {
  it.each([
    { fontSize: '14px', width: '500px' },
    { fontSize: '20px', width: '500px' },
    { fontSize: '14px', width: '220px' }
  ])(
    'aligns a left label with the first checkbox at $fontSize in $width',
    ({ fontSize, width }) => {
      const host = document.createElement('div')
      host.style.fontSize = fontSize
      host.style.width = width
      document.body.append(host)
      const app = createApp(() => (
        <NForm labelPlacement="left" labelWidth={100}>
          <NFormItem label="Login">
            <NCheckboxGroup>
              <NCheckbox value="password" label="Password" />
              <NCheckbox value="email" label="Email" />
            </NCheckboxGroup>
          </NFormItem>
        </NForm>
      ))
      try {
        app.mount(host)
        const label = host.querySelector('.n-form-item-label__text')!
        const [first, second] = host.querySelectorAll('.n-checkbox-box')
        const text = host.querySelector('.n-checkbox__label')!
        const box = first.getBoundingClientRect()
        if (width === '220px') {
          expect(second.getBoundingClientRect().top).toBeGreaterThan(box.bottom)
        }
        expect(centerY(box)).toBeCloseTo(
          centerY(label.getBoundingClientRect()),
          1
        )
        expect(textCenter(text)).toBeCloseTo(textCenter(label), 1)
      }
      finally {
        app.unmount()
        host.remove()
      }
    }
  )
})
