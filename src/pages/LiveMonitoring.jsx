import { useState } from 'react'
import {
  Activity,
  Play,
  Pause,
  Trash2,
  Search,
  ShieldAlert,
  TriangleAlert,
  Plus
} from 'lucide-react'

import { useSecurityStore } from '../store/securityStore'
import EventTable from '../components/EventTable'

export default function LiveMonitoring() {
  const [search, setSearch] = useState('')
  const [severity, setSeverity] = useState('All')

  const events = useSecurityStore((state) => state.events)
  const isMonitoring = useSecurityStore((state) => state.isMonitoring)

  const totalEvents = useSecurityStore((state) => state.totalEvents)
  const totalThreats = useSecurityStore((state) => state.totalThreats)
  const criticalAlerts = useSecurityStore((state) => state.criticalAlerts)

  const startMonitoring = useSecurityStore((state) => state.startMonitoring)
  const pauseMonitoring = useSecurityStore((state) => state.pauseMonitoring)
  const clearEvents = useSecurityStore((state) => state.clearEvents)
  const generateEvent = useSecurityStore((state) => state.generateEvent)

  const stats = [
    {
      title: 'Total Events',
      value: totalEvents,
      icon: Activity,
      color: 'text-cyan-400'
    },
    {
      title: 'Suspicious Events',
      value: totalThreats,
      icon: TriangleAlert,
      color: 'text-yellow-400'
    },
    {
      title: 'Critical Alerts',
      value: criticalAlerts,
      icon: ShieldAlert,
      color: 'text-red-400'
    }
  ]

  const filteredEvents = events.filter((event) => {
    const query = search.toLowerCase()

    const matchesSearch = [
      event.type,
      event.alertTitle,
      event.sourceIP,
      event.username,
      event.source
    ].some((value) => value?.toLowerCase().includes(query))

    const matchesSeverity =
      severity === 'All' || event.severity === severity

    return matchesSearch && matchesSeverity
  })

  return (
    <div className="space-y-6">

      <div className="flex flex-wrap items-center
        justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold text-white">
            Live Security Monitoring
          </h1>

          <p className="text-sm text-slate-400 mt-2">
            Monitor simulated security events in real time.
          </p>
        </div>

        <div className={`flex items-center gap-2 text-sm
          ${isMonitoring ? 'text-green-400' : 'text-yellow-400'}`}>

          <span className={`w-2.5 h-2.5 rounded-full
            ${isMonitoring
              ? 'bg-green-400 animate-pulse'
              : 'bg-yellow-400'}`}
          />

          {isMonitoring ? 'Monitoring Active' : 'Monitoring Paused'}

        </div>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <article key={stat.title}
              className="bg-[#101827] border border-slate-800
                rounded-xl p-5">

              <div className="flex justify-between items-center">

                <p className="text-sm text-slate-400">
                  {stat.title}
                </p>

                <Icon className={stat.color} size={24} />

              </div>

              <h2 className={`text-3xl font-bold mt-4 ${stat.color}`}>
                {stat.value}
              </h2>

            </article>
          )
        })}

      </div>

      <section className="bg-[#101827] border border-slate-800
        rounded-xl p-5 space-y-5">

        <div className="flex flex-wrap items-center
          justify-between gap-4">

          <h2 className="text-lg font-semibold text-white">
            Monitoring Controls
          </h2>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={isMonitoring ? pauseMonitoring : startMonitoring}
              className="flex items-center gap-2 px-4 py-2.5
                rounded-lg bg-cyan-400 text-slate-950
                font-semibold hover:bg-cyan-300 transition"
            >

              {isMonitoring ? <Pause size={17} /> : <Play size={17} />}

              {isMonitoring ? 'Pause' : 'Start'}

            </button>

            <button
              onClick={generateEvent}
              disabled={!isMonitoring}
              className="flex items-center gap-2 px-4 py-2.5
                rounded-lg border border-slate-700 text-slate-300
                disabled:opacity-40 disabled:cursor-not-allowed"
            >

              <Plus size={17} />
              Generate Event

            </button>

            <button
              onClick={() => {
                if (window.confirm('Clear all simulated events and alerts?')) {
                  clearEvents()
                }
              }}
              className="flex items-center gap-2 px-4 py-2.5
                rounded-lg bg-red-500/10 text-red-400
                border border-red-500/20"
            >

              <Trash2 size={17} />
              Clear

            </button>

          </div>

        </div>

        <div className="flex flex-wrap gap-3">

          <div className="relative flex-1 min-w-40">

            <Search size={17}
              className="absolute left-3 top-3 text-slate-500" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events, IPs or users..."
              aria-label="Search security events"
              className="w-full bg-[#080d19] border border-slate-700
                rounded-lg pl-10 pr-4 py-2.5 text-sm
                outline-none focus:border-cyan-400"
            />

          </div>

          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
            aria-label="Filter by severity"
            className="bg-[#080d19] border border-slate-700
              rounded-lg px-4 py-2.5 text-sm"
          >

            {['All', 'Critical', 'High', 'Medium', 'Low', 'Info']
              .map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}

          </select>

        </div>

        <p className="text-xs text-slate-500">
          Showing {filteredEvents.length} of {events.length} retained events
          · Simulation mode
        </p>

        <EventTable events={filteredEvents} />

      </section>
    </div>
  )
}
