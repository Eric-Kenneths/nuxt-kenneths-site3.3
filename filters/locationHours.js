// Formats the location hours from Salon-API-10: { dayNumber (1 = Monday), openTime, closeTime }.

const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const SCHEMA_DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

// "19:30:00" -> "7:30pm"
function toDisplayTime(time) {
  const [hour, minute] = time.split(':')
  const value = Number(hour)

  return `${value % 12 || 12}:${minute}${value < 12 ? 'am' : 'pm'}`
}

// [{ dow: 'Monday', hours: '8:00am - 7:30pm' }]
export function filterDisplayHours(hours) {
  return (hours ?? []).map(day => ({
    dow: DAY_NAMES[day.dayNumber - 1],
    hours: day.openTime && day.closeTime
      ? `${toDisplayTime(day.openTime)} - ${toDisplayTime(day.closeTime)}`
      : 'Closed'
  }))
}

// schema.org openingHours, joining consecutive days with the same times: ['Mo-Fr 08:00-19:30', 'Sa 08:00-16:00']
export function filterOpeningHours(hours) {
  const groups = []

  for (const day of hours ?? []) {
    if (!day.openTime || !day.closeTime) continue

    const times = `${day.openTime.slice(0, 5)}-${day.closeTime.slice(0, 5)}`
    const last = groups[groups.length - 1]

    if (last && last.times === times && last.end === day.dayNumber - 1) {
      last.end = day.dayNumber
    } else {
      groups.push({ start: day.dayNumber, end: day.dayNumber, times })
    }
  }

  return groups.map(({ start, end, times }) => {
    const days = start === end ? SCHEMA_DAYS[start - 1] : `${SCHEMA_DAYS[start - 1]}-${SCHEMA_DAYS[end - 1]}`

    return `${days} ${times}`
  })
}
