import { useState } from 'react'
import { Plus, X } from 'lucide-react'

export default function HabitForm({ onAdd, onClose }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim()) return

    onAdd(name, description)
    setName('')
    setDescription('')
    onClose()
  }

  return (
    <div className="rounded-2xl border border-[#e4e8df] bg-white p-5">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-semibold text-[#252820]">Create a habit</h3>
        <button type="button" onClick={onClose} aria-label="Close form" className="rounded-lg p-2 text-[#858a80] hover:bg-[#f3f5f0]">
          <X size={18} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="habit-name" className="mb-2 block text-sm font-medium text-[#454a41]">
            Habit name
          </label>
          <input
            id="habit-name"
            autoFocus
            maxLength={60}
            required
            value={name}
            onChange={event => setName(event.target.value)}
            placeholder="e.g. Read for 20 minutes"
            className="w-full rounded-xl border border-[#e3e6de] bg-[#fdfdfb] px-4 py-3 text-sm outline-none transition placeholder:text-[#a3a79f] focus:border-[#879c7e] focus:ring-2 focus:ring-[#879c7e]/15"
          />
        </div>

        <div>
          <label htmlFor="habit-description" className="mb-2 block text-sm font-medium text-[#454a41]">
            Description <span className="font-normal text-[#a3a79f]">(optional)</span>
          </label>
          <input
            id="habit-description"
            maxLength={120}
            value={description}
            onChange={event => setDescription(event.target.value)}
            placeholder="Add a little detail..."
            className="w-full rounded-xl border border-[#e3e6de] bg-[#fdfdfb] px-4 py-3 text-sm outline-none transition placeholder:text-[#a3a79f] focus:border-[#879c7e] focus:ring-2 focus:ring-[#879c7e]/15"
          />
        </div>

        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#718b68] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#607b58]">
          <Plus size={17} />
          Add habit
        </button>
      </form>
    </div>
  )
}
