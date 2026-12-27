import { Check, Circle } from 'lucide-react'
import { getWeekDates, getLocalDateKey, formatDate } from '../utils/dateUtils'

export default function WeeklyOverview({ habits }) {
  const dates = getWeekDates()
  const today = getLocalDateKey()
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  return (
    <section className="rounded-2xl border border-[#e8eae3] bg-white p-6">
      <div className="mb-5">
        <h2 className="font-semibold text-[#252820]">This week</h2>
        <p className="mt-1 text-sm text-[#858a80]">Your daily completion history</p>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {dates.map((date, index) => {
          const count = habits.filter(habit => habit.completedDates.includes(date)).length
          const isToday = date === today
          const isFuture = date > today
          const allDone = habits.length > 0 && count === habits.length

          return (
            <div key={date} className="flex flex-col items-center gap-2">
              <span className={`text-xs ${isToday ? 'font-semibold text-[#536b4d]' : 'text-[#858a80]'}`}>
                {days[index]}
              </span>
              <div
                title={`${formatDate(date)}: ${count} of ${habits.length} completed`}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-xs ${
                  isFuture
                    ? 'bg-[#f5f6f3] text-[#c2c6bd]'
                    : allDone
                      ? 'bg-[#718b68] text-white'
                      : count > 0
                        ? 'bg-[#e7efe3] text-[#536b4d]'
                        : 'bg-[#f1f2ee] text-[#a3a79f]'
                } ${isToday ? 'ring-2 ring-[#9aaf91] ring-offset-2' : ''}`}
              >
                {allDone ? <Check size={15} /> : count || '�'}
              </div>
            </div>
          )
        })}
      </div>

      <p className="mt-5 text-xs text-[#858a80]">
        {habits.length ? 'Numbers show habits completed each day.' : 'Your weekly activity will appear here once you add habits.'}
      </p>
    </section>
  )
}
