const STORAGE_KEY = 'habit-tracker:v1'

export function loadHabits() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY)

    if (!savedData) return []

    const habits = JSON.parse(savedData)

    if (!Array.isArray(habits)) return []

    return habits.filter(habit =>
      habit &&
      typeof habit.id === 'string' &&
      typeof habit.name === 'string' &&
      habit.name.trim().length > 0 &&
      Array.isArray(habit.completedDates) &&
      habit.completedDates.every(date =>
        typeof date === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(date)
      )
    )
  } catch (error) {
    console.error('Unable to load saved habits:', error)
    return []
  }
}

export function saveHabits(habits) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
    return true
  } catch (error) {
    console.error('Unable to save habits:', error)
    return false
  }
}
