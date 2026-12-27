import { Check, Circle, Target } from 'lucide-react'
import { getLocalDateKey } from '../utils/dateUtils'

export default function ProgressOverview({ habits }) {
  const today = getLocalDateKey()
  const completed = habits.filter(habit => habit.completedDates.includes(today)).length
  const total = habits.length
  const percentage = total ? Math.round((completed / total) * 100) : 0

  return (
    <section className="rounded-2xl border border-[#e8eae3] bg-white p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[#858a80]">Daily overview</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#252820]">
            {completed} <span className="text-base font-normal text-[#858a80]">of {total} completed</span>
          </h2>
        </div>
        <div className="rounded-xl bg-[#eff4eb] p-3 text-[#718b68]">
          <Target size={22} />
        </div>
      </div>

      <div className="mt-6 h-2 overflow-hidden rounded-full bg-[#edf0e9]">
        <div
          className="h-full rounded-full bg-[#829878] transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-[#858a80]">
        <span>{total ? `${percentage}% of today's habits` : 'Add a habit to begin tracking'}</span>
        <span className="font-semibold text-[#536b4d]">{percentage}%</span>
      </div>
    </section>
  )
}
