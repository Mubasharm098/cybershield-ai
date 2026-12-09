import { useState } from 'react'
import { Search } from 'lucide-react'
import { securityAlerts } from '../data/securityData'

const severityColors = {
  Critical: 'text-red-400 bg-red-500/10',
  High: 'text-orange-400 bg-orange-500/10',
  Medium: 'text-yellow-400 bg-yellow-500/10',
  Low: 'text-green-400 bg-green-500/10'
}

export default function AlertTable() {
  const [search, setSearch] = useState('')
  const [severity, setSeverity] = useState('All')

  const filteredAlerts = securityAlerts.filter((alert) => {
    const query = search.toLowerCase()

    const matchesSearch =
      alert.title.toLowerCase().includes(query) ||
      alert.source.includes(query) ||
      alert.id.toLowerCase().includes(query)

    const matchesSeverity =
      severity === 'All' || alert.severity === severity

    return matchesSearch && matchesSeverity
  })

  return (
    <section className="bg-[#101827] border border-slate-800
      rounded-xl p-5">

      <div className="flex flex-col lg:flex-row
        justify-between gap-4 mb-6">

        <div>
          <h2 className="text-lg font-semibold text-white">
            Recent Security Alerts
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            {filteredAlerts.length} alerts found
          </p>
        </div>

        <div className="flex flex-wrap gap-3">

          <div className="relative">

            <Search size={17}
              className="absolute left-3 top-3 text-slate-500" />

            <input
              type="text"
              aria-label="Search alerts"
              placeholder="Search alerts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-[#080d19] border border-slate-700
                rounded-lg py-2.5 pl-10 pr-3 text-sm
                outline-none focus:border-cyan-400"
            />

          </div>

          <select
            aria-label="Filter by severity"
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
            className="bg-[#080d19] border border-slate-700
              rounded-lg px-3 text-sm text-slate-300"
          >
            <option value="All">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

        </div>
      </div>

      <div className="overflow-x-auto">

        <table className="w-full text-sm text-left whitespace-nowrap">

          <thead className="text-slate-500 border-b border-slate-800">
            <tr>
              {['Alert ID', 'Description', 'Source IP',
                'Severity', 'Status', 'Time'].map((heading) => (
                <th key={heading} className="px-4 py-3 font-medium">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>

            {filteredAlerts.map((alert) => (
              <tr key={alert.id}
                className="border-b border-slate-800
                  hover:bg-slate-800/40 transition">

                <td className="px-4 py-4 text-cyan-400">
                  {alert.id}
                </td>

                <td className="px-4 py-4 text-white">
                  {alert.title}
                </td>

                <td className="px-4 py-4 font-mono text-slate-400">
                  {alert.source}
                </td>

                <td className="px-4 py-4">
                  <span className={`px-3 py-1 rounded-full
                    text-xs ${severityColors[alert.severity]}`}>
                    {alert.severity}
                  </span>
                </td>

                <td className="px-4 py-4 text-slate-300">
                  {alert.status}
                </td>

                <td className="px-4 py-4 text-slate-500">
                  {alert.time}
                </td>

              </tr>
            ))}

            {filteredAlerts.length === 0 && (
              <tr>
                <td colSpan={6}
                  className="text-center py-10 text-slate-500">
                  No matching alerts found.
                </td>
              </tr>
            )}

          </tbody>
        </table>

      </div>
    </section>
  )
}
