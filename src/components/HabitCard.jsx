import { useState } from 'react'
import { Check, Flame, Pencil, Trash2, X } from 'lucide-react'
import { getCurrentStreak, getLongestStreak } from '../utils/streakUtils'
import { getLocalDateKey } from '../utils/dateUtils'

export default function HabitCard({ habit, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(habit.name)
  const [description, setDescription] = useState(habit.description || '')

  const completed = habit.completedDates.includes(getLocalDateKey())
  const currentStreak = getCurrentStreak(habit.completedDates)
  const longestStreak = getLongestStreak(habit.completedDates)

  function handleSave(event) {
    event.preventDefault()
    if (!name.trim()) return

    onUpdate(habit.id, name, description)
    setEditing(false)
  }

  function cancelEditing() {
    setName(habit.name)
    setDescription(habit.description || '')
    setEditing(false)
  }

  return (
    <article className={`rounded-2xl border p-5 transition-colors ${
      completed ? 'border-[#dce7d7] bg-[#fbfdf9]' : 'border-[#e8eae3] bg-white'
    }`}>
      {editing ? (
        <form onSubmit={handleSave} className="space-y-3">
          <input
            autoFocus
            required
            maxLength={60}
            value={name}
            onChange={event => setName(event.target.value)}
            aria-label="Habit name"
            className="w-full rounded-xl border border-[#e3e6de] px-4 py-3 text-sm outline-none focus:border-[#879c7e]"
          />
          <input
            maxLength={120}
            value={description}
            onChange={event => setDescription(event.target.value)}
            aria-label="Habit description"
            placeholder="Description (optional)"
            className="w-full rounded-xl border border-[#e3e6de] px-4 py-3 text-sm outline-none focus:border-[#879c7e]"
          />
          <div className="flex gap-2">
            <button type="submit" className="flex items-center gap-2 rounded-lg bg-[#718b68] px-4 py-2 text-sm font-semibold text-white">
              <Check size={15} /> Save changes
            </button>
            <button type="button" onClick={cancelEditing} className="flex items-center gap-2 rounded-lg bg-[#f1f2ee] px-4 py-2 text-sm text-[#454a41]">
              <X size={15} /> Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="break-words text-base font-semibold text-[#252820]">{habit.name}</h3>
              {habit.description && (
                <p className="mt-1 text-sm text-[#858a80]">{habit.description}</p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button type="button" onClick={() => setEditing(true)} aria-label={`Edit ${habit.name}`} className="rounded-lg p-2 text-[#92978e] transition hover:bg-[#eff4eb] hover:text-[#536b4d]">
                <Pencil size={16} />
              </button>
              <button type="button" onClick={() => onDelete(habit.id)} aria-label={`Delete ${habit.name}`} className="rounded-lg p-2 text-[#92978e] transition hover:bg-red-50 hover:text-red-600">
                <Trash2 size={17} />
              </button>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#858a80]">
              <span className="flex items-center gap-1.5">
                <Flame size={15} className="text-[#c28a4a]" />
                {currentStreak} day streak
              </span>
              <span>{longestStreak} best</span>
            </div>

            <button type="button" onClick={() => onToggle(habit.id)} className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              completed ? 'bg-[#e7efe3] text-[#536b4d] hover:bg-[#dce8d7]' : 'bg-[#718b68] text-white hover:bg-[#607b58]'
            }`}>
              <Check size={16} />
              {completed ? 'Completed' : 'Mark done'}
            </button>
          </div>
        </>
      )}
    </article>
  )
}