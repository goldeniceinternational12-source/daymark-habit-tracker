export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function addDays(dateKey, amount) {
  const [year, month, day] = dateKey.split('-').map(Number)
  const date = new Date(year, month - 1, day)

  date.setDate(date.getDate() + amount)

  return getLocalDateKey(date)
}

export function getWeekDates(date = new Date()) {
  const today = getLocalDateKey(date)
  const dayOfWeek = date.getDay()
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
  const monday = addDays(today, mondayOffset)

  return Array.from({ length: 7 }, (_, index) =>
    addDays(monday, index)
  )
}

export function formatDate(dateKey, options = {}) {
  const [year, month, day] = dateKey.split('-').map(Number)

  return new Date(year, month - 1, day).toLocaleDateString(
    undefined,
    options
  )
}
