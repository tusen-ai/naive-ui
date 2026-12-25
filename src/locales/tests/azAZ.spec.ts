import { describe, expect, it } from 'vitest'
import azAZ from '../common/azAZ'

describe('azAZ locale', () => {
  it('labels month and range end pickers in Azerbaijani', () => {
    expect(azAZ.DatePicker.monthPlaceholder).toBe('Ayı seçin')
    expect(azAZ.DatePicker.endDatePlaceholder).toBe('Bitmə tarixi')
    expect(azAZ.DatePicker.endDatetimePlaceholder).toBe('Bitmə tarixi və vaxtı')
    expect(azAZ.DatePicker.endMonthPlaceholder).toBe('Bitmə ayı')
  })

  it('translates the theme editor restore and heatmap legend labels', () => {
    expect(azAZ.ThemeEditor.restore).toBe('Standartı bərpa et')
    expect(azAZ.Heatmap.less).toBe('az')
    expect(azAZ.Heatmap.more).toBe('çox')
  })
})
