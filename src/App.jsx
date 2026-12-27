import { useState } from 'react'
import { Plus, Sparkles, ListChecks } from 'lucide-react'
import Header from './components/Header'
import HabitCard from './components/HabitCard'
import HabitForm from './components/HabitForm'
import ProgressOverview from './components/ProgressOverview'
import WeeklyOverview from './components/WeeklyOverview'
import { useHabits } from './hooks/useHabits'

export default function App() {
  const { habits, addHabit, updateHabit, toggleHabit, deleteHabit } = useHabits()
  const [showForm, setShowForm] = useState(false)

  const today = new Date()
  const completedCount = habits.filter(habit =>
    habit.completedDates.includes(
      `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    )
  ).length

  const allCompleted = habits.length > 0 && completedCount === habits.length

  return (
    <main className="min-h-screen bg-[#f7f8f5] px-4 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Header />

        <div className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-8">
            <ProgressOverview habits={habits} />

            <section>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-[#252820]">
                    Your habits
                  </h2>
                  <p className="mt-1 text-sm text-[#858a80]">
                    {habits.length} {habits.length === 1 ? 'habit' : 'habits'} in your routine
                  </p>
                </div>

                <button
                  onClick={() => setShowForm(true)}
                  className="flex items-center gap-2 rounded-xl bg-[#718b68] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#607b58]"
                >
                  <Plus size={17} />
                  Add habit
                </button>
              </div>

              {showForm && (
                <div className="mb-5">
                  <HabitForm
                    onAdd={addHabit}
                    onClose={() => setShowForm(false)}
                  />
                </div>
              )}

              {habits.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#d9ded3] bg-white px-6 py-14 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eff4eb] text-[#718b68]">
                    <ListChecks size={26} />
                  </div>
                  <h3 className="mt-5 font-semibold text-[#252820]">
                    Start with one small habit
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#858a80]">
                    Build a routine that supports the person you want to become. Add your first habit to get started.
                  </p>
                  <button
                    onClick={() => setShowForm(true)}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#718b68] px-5 py-3 text-sm font-semibold text-white hover:bg-[#607b58]"
                  >
                    <Plus size={17} />
                    Create your first habit
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {habits.map(habit => (
                    <HabitCard
                      key={habit.id}
                      habit={habit}
                      onToggle={toggleHabit}
                      onDelete={deleteHabit}
                      onUpdate={updateHabit}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-5">
            <WeeklyOverview habits={habits} />

            <div className="rounded-2xl bg-[#263327] p-6 text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#c6d7bd]">
                <Sparkles size={20} />
              </div>
              <h3 className="mt-5 text-lg font-semibold">
                Consistency over intensity.
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#c0c9bc]">
                Progress isn't about doing everything perfectly. It's about showing up, one day at a time.
              </p>
            </div>

            {allCompleted && (
              <div className="rounded-2xl border border-[#dce7d7] bg-[#eff4eb] p-5">
                <p className="text-sm font-semibold text-[#536b4d]">
                  Daily goal achieved
                </p>
                <p className="mt-1 text-sm text-[#71816c]">
                  You've completed every habit today. Excellent work.
                </p>
              </div>
            )}
          </aside>
        </div>

        <footer className="border-t border-[#e8eae3] py-6 text-center text-xs text-[#9a9e95]">
          DAYMARK � Make every day count.
        </footer>
      </div>
    </main>
  )
}
