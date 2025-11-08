import React, { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import Calendar from './components/Calendar'
import eventsData from './events.json'

export default function App() {
  const [current, setCurrent] = useState(dayjs())
  const [events, setEvents] = useState([])

  useEffect(() => {
    // load static events; copy to state (could be fetched)
    setEvents(eventsData.map((e) => ({ ...e })))
  }, [])

  const prev = () => setCurrent((d) => d.subtract(1, 'month'))
  const next = () => setCurrent((d) => d.add(1, 'month'))
  const today = () => setCurrent(dayjs())

  return (
    <div className="min-h-screen p-6 sm:p-12 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">SurveySparrow — Calendar</h1>
            <div className="text-sm text-gray-500">{current.format('MMMM YYYY')}</div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={prev} className="px-3 py-2 rounded-md border bg-white">
              Prev
            </button>
            <button onClick={today} className="px-3 py-2 rounded-md border bg-white">
              Today
            </button>
            <button onClick={next} className="px-3 py-2 rounded-md border bg-white">
              Next
            </button>
          </div>
        </header>

        <Calendar events={events} current={current} />

        <section className="mt-6 bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Notes</h3>
          <ul className="text-sm text-gray-600 mt-2 space-y-1">
            <li>• Events loaded from a static `events.json` file in <code>src/</code>.</li>
            <li>• Today is highlighted with a small marker.</li>
            <li>• Overlapping events are shown by color and multiple entries on the same date.</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
