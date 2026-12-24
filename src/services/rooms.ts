import { weekKey } from '../data/rooms'
import type { DropInRoom, PlanId } from '../types'
import { weeklyRoomLimit } from './plan'

export interface RoomFilters {
  level: string
  interest: string
}

export function filterRooms(rooms: DropInRoom[], filters: RoomFilters): DropInRoom[] {
  return rooms.filter((room) => {
    const levelOk =
      filters.level === 'all' || room.level === filters.level || room.level === 'All levels'
    const interestOk = filters.interest === 'all' || room.interests.includes(filters.interest)
    return levelOk && interestOk
  })
}

export function roomsUsedThisWeek(
  weeklyRsvps: Record<string, string[]>,
  date = new Date(),
): number {
  return weeklyRsvps[weekKey(date)]?.length ?? 0
}

export function canRsvpToRoom(options: {
  plan: PlanId
  roomId: string
  weeklyRsvps: Record<string, string[]>
  date?: Date
}): { allowed: boolean; reason?: string } {
  const date = options.date ?? new Date()
  const key = weekKey(date)
  const current = options.weeklyRsvps[key] ?? []
  if (current.includes(options.roomId)) {
    return { allowed: true }
  }
  const limit = weeklyRoomLimit(options.plan)
  if (limit !== null && current.length >= limit) {
    return {
      allowed: false,
      reason: `Free plan includes ${limit} drop-in rooms per week. Upgrade for unlimited rooms.`,
    }
  }
  return { allowed: true }
}

export function toggleWeeklyRsvp(
  weeklyRsvps: Record<string, string[]>,
  roomId: string,
  date = new Date(),
): Record<string, string[]> {
  const key = weekKey(date)
  const current = weeklyRsvps[key] ?? []
  const next = current.includes(roomId)
    ? current.filter((id) => id !== roomId)
    : [...current, roomId]
  return { ...weeklyRsvps, [key]: next }
}
