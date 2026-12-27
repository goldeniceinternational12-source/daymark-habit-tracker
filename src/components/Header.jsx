import { CalendarDays, Target } from 'lucide-react'

export default function Header() {
  const today = new Date()

  return (
    <header className="flex flex-col gap-4 border-b border-[#e8eae3] pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold tracking-wide text-[#71816c]">
          <Target size={18} />
          <span>DAYMARK</span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#252820] sm:text-4xl">
          Your daily progress
        </h1>
        <p className="mt-2 text-sm text-[#858a80]">
          Small steps. Consistent effort. Meaningful change.
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-[#e8eae3] bg-white px-4 py-3">
        <CalendarDays size={19} className="text-[#71816c]" />
        <div>
          <p className="text-xs text-[#858a80]">Today</p>
          <p className="text-sm font-semibold text-[#252820]">
            {today.toLocaleDateString(undefined, {
              weekday: 'long',
              month: 'short',
              day: 'numeric',
            })}
          </p>
        </div>
      </div>
    </header>
  )
}
