import type { DataTableColumns } from '../index'
import { locators, page } from 'vitest/browser'
import { createApp, defineComponent, h, nextTick } from 'vue'
import { NDataTable } from '../index'

declare module 'vitest/browser' {
  interface LocatorSelectors {
    getByClass: (className: string) => import('vitest/browser').Locator
  }
}

locators.extend({
  getByClass(className: string) {
    return `.${className}`
  }
})

interface RowData {
  key: number
  name: string
  city: string
  address: string
}

const columns: DataTableColumns<RowData> = [
  {
    title: 'Name',
    key: 'name',
    width: 200
  },
  {
    title: 'City',
    key: 'city',
    width: 120
  },
  {
    title: 'Email',
    key: 'email',
    width: 160
  },
  {
    title: 'Address',
    key: 'address',
    width: 200,
    fixed: 'right'
  }
]

const rows: RowData[] = Array.from({ length: 20 }, (_, index) => ({
  key: index,
  name: `Edward King ${index}`,
  city: 'London',
  address: `Park Lane no. ${index}`
}))

const hostWidth = 400

async function mountTable() {
  await page.viewport(800, 600)

  const host = document.createElement('div')
  host.style.width = `${hostWidth}px`
  document.body.append(host)

  const App = defineComponent({
    setup() {
      return () => <NDataTable columns={columns} data={rows} />
    }
  })

  const app = createApp(App)
  app.mount(host)

  await nextTick()
  await expect.element(page.getByText('Edward King 0')).toBeVisible()

  return {
    async getBody(): Promise<HTMLElement> {
      return (await page
        .getByClass('n-scrollbar-container')
        .findElement()) as HTMLElement
    },
    getAddressCell(): HTMLElement {
      const cell = host.querySelector<HTMLElement>(
        '.n-data-table-td[data-col-key="address"]'
      )
      if (!cell)
        throw new Error('address cell not found')
      return cell
    },
    unmount() {
      app.unmount()
      host.remove()
    }
  }
}

function getRightShadow(cell: HTMLElement): string {
  return getComputedStyle(cell, '::before').boxShadow
}

describe('n-data-table fixed column shadow (browser)', () => {
  it('shadows the right fixed column when scroll-x is not set', async () => {
    const table = await mountTable()
    try {
      const body = await table.getBody()
      await expect
        .poll(() => body.scrollWidth - body.clientWidth)
        .toBeGreaterThan(100)

      const cell = table.getAddressCell()
      await expect.element(page.getByText('Edward King 0')).toBeVisible()

      await expect.poll(() => getRightShadow(cell)).not.toBe('none')
    }
    finally {
      table.unmount()
    }
  })

  it('drops the shadow once the right fixed column is reached', async () => {
    const table = await mountTable()
    try {
      const body = await table.getBody()
      const cell = table.getAddressCell()
      await expect.poll(() => getRightShadow(cell)).not.toBe('none')

      body.scrollLeft = body.scrollWidth - body.clientWidth
      await expect
        .poll(() => body.scrollLeft)
        .toBe(body.scrollWidth - body.clientWidth)

      await expect.poll(() => getRightShadow(cell)).toBe('none')
    }
    finally {
      table.unmount()
    }
  })
})
