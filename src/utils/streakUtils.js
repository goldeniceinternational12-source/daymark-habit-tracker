import { addDays, getLocalDateKey } from './dateUtils'

export function getCurrentStreak(completedDates = [], today = getLocalDateKey()) {
  const completed = new Set(completedDates)

  let streak = 0
  let currentDate = completed.has(today) ? today : addDays(today, -1)

  while (completed.has(currentDate)) {
    streak += 1
    currentDate = addDays(currentDate, -1)
  }

  return streak
}

export function getLongestStreak(completedDates = []) {
  const dates = [...new Set(completedDates)].sort()

  if (dates.length === 0) return 0

  let longest = 1
  let current = 1

  for (let index = 1; index < dates.length; index += 1) {
    if (addDays(dates[index - 1], 1) === dates[index]) {
      current += 1
    } else {
      current = 1
    }

    longest = Math.max(longest, current)
  }

  return longest
}
