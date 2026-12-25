import { Link } from 'react-router-dom'
import { getRoomsForDate } from '../data/rooms'
import { useApp } from '../context/app-context'
import { formatRoomTime } from '../lib/format'

export function TodaysRoomsPanel() {
  const { profile } = useApp()
  const rooms = getRoomsForDate()

  return (
    <section className="rounded-[2rem] border border-lavender-deep bg-warm p-6 shadow-xl">
      <p className="text-sm font-semibold text-magenta">Today’s rooms</p>
      <div className="mt-4 space-y-3">
        {rooms.map((room) => (
          <div key={room.id} className="rounded-2xl bg-lavender px-4 py-3">
            <p className="font-semibold text-purple">{room.title}</p>
            <p className="text-sm text-ink/70">
              {formatRoomTime(room.startsAt, profile?.timeZone)} · {room.level} · {room.participantCount} joined
            </p>
          </div>
        ))}
      </div>
      <Link to="/rooms" className="mt-4 inline-block text-sm font-semibold text-magenta">
        See RSVP and join links →
      </Link>
    </section>
  )
}
