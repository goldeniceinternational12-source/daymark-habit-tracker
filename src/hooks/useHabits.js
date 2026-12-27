import { useEffect, useState } from 'react'
import { getLocalDateKey } from '../utils/dateUtils'
import { loadHabits, saveHabits } from '../utils/storage'

export function useHabits() {
  const [habits, setHabits] = useState(loadHabits)

  useEffect(() => {
    saveHabits(habits)
  }, [habits])

  function addHabit(name, description = '') {
    const trimmedName = name.trim()
    if (!trimmedName) return

    const newHabit = {
      id: crypto.randomUUID(),
      name: trimmedName,
      description: description.trim(),
      createdAt: getLocalDateKey(),
      completedDates: [],
    }

    setHabits(current => [...current, newHabit])
  }

  function updateHabit(id, name, description = '') {
    const trimmedName = name.trim()
    if (!trimmedName) return

    setHabits(current =>
      current.map(habit =>
        habit.id === id
          ? { ...habit, name: trimmedName, description: description.trim() }
          : habit
      )
    )
  }

  function toggleHabit(id) {
    const today = getLocalDateKey()

    setHabits(current =>
      current.map(habit => {
        if (habit.id !== id) return habit

        const completed = habit.completedDates.includes(today)

        return {
          ...habit,
          completedDates: completed
            ? habit.completedDates.filter(date => date !== today)
            : [...habit.completedDates, today],
        }
      })
    )
  }

  function deleteHabit(id) {
    setHabits(current => current.filter(habit => habit.id !== id))
  }

  return { habits, addHabit, updateHabit, toggleHabit, deleteHabit }
}