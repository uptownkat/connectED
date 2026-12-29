import { TIME_ZONE_OPTIONS } from '../data/interests'

export function detectBrowserTimeZone(): string {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    return zone || 'UTC'
  } catch {
    return 'UTC'
  }
}

export function formatTimeZoneLabel(timeZone: string, now = new Date()): string {
  const city = (timeZone.split('/').pop() ?? timeZone).replaceAll('_', ' ')
  try {
    const offset =
      new Intl.DateTimeFormat('en-US', {
        timeZone,
        timeZoneName: 'shortOffset',
      })
        .formatToParts(now)
        .find((part) => part.type === 'timeZoneName')?.value ?? ''
    return offset ? `${city} (${offset})` : city
  } catch {
    return city
  }
}

export function timeZoneChoices(...extra: Array<string | undefined>): string[] {
  const zones: string[] = [...TIME_ZONE_OPTIONS]
  for (const zone of extra) {
    if (zone && !zones.includes(zone)) {
      zones.unshift(zone)
    }
  }
  return zones
}
