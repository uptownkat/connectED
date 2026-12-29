import { detectBrowserTimeZone, formatTimeZoneLabel, timeZoneChoices } from '../lib/timezone'

describe('time zone helpers', () => {
  it('detects a browser time zone string', () => {
    expect(detectBrowserTimeZone().length).toBeGreaterThan(0)
  })

  it('formats IANA zones as a city name with an offset', () => {
    const label = formatTimeZoneLabel('America/Sao_Paulo', new Date('2026-12-29T12:00:00.000Z'))
    expect(label).toMatch(/^Sao Paulo \(GMT/)
    expect(label).not.toBe('America/Sao_Paulo')
  })

  it('adds a detected zone that is not in the default list', () => {
    expect(timeZoneChoices('Pacific/Auckland')[0]).toBe('Pacific/Auckland')
  })
})
