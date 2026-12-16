import { useState } from 'react'

import {
  TriangleAlert,
  Search,
  Eye,
  Download,
  Plus
} from 'lucide-react'

import { useIncidentStore } from '../store/incidentStore'
import { useSecurityStore } from '../store/securityStore'

import PriorityBadge from '../components/PriorityBadge'
import IncidentDetails from '../components/IncidentDetails'

import { exportCSV } from '../utils/exportCSV'
import { getIncidentDuration } from '../utils/incidentUtils'

export default function Incidents() {
  const incidents = useIncidentStore(state => state.incidents)
  const createIncident = useIncidentStore(state => state.createIncident)

  const alerts = useSecurityStore(state => state.alerts)

  const [search, setSearch] = useState('')
  const [priority, setPriority] = useState('All')
  const [status, setStatus] = useState('All')
  const [selectedId, setSelectedId] = useState(null)
  const [selectedAlertId, setSelectedAlertId] = useState('')

  const selectedIncident = incidents.find(
    incident => incident.id === selectedId
  )

  const availableAlerts = alerts.filter(alert =>
    !incidents.some(incident => incident.alertId === alert.id) &&
    alert.classification !== 'False Positive' &&
    alert.status !== 'Resolved'
  )

  const stats = [
    {
      title: 'Total Incidents',
      value: incidents.length,
      color: 'text-cyan-400'
    },
    {
      title: 'Active P1 Incidents',
      value: incidents.filter(item =>
        item.priority === 'P1' &&
        !['Resolved', 'Closed'].includes(item.status)
      ).length,
      color: 'text-red-400'
    },
    {
      title: 'Investigating',
      value: incidents.filter(item =>
        item.status === 'Investigating'
      ).length,
      color: 'text-yellow-400'
    },
    {
      title: 'Resolved / Closed',
      value: incidents.filter(item =>
        ['Resolved', 'Closed'].includes(item.status)
      ).length,
      color: 'text-green-400'
    }
  ]

  const filteredIncidents = incidents.filter(incident => {
    const query = search.toLowerCase()

    const matchesSearch = [
      incident.id,
      incident.title,
      incident.sourceIP,
      incident.username,
      incident.assignedTo
    ].some(value =>
      String(value ?? '').toLowerCase().includes(query)
    )

    return (
      matchesSearch &&
      (priority === 'All' || incident.priority === priority) &&
      (status === 'All' || incident.status === status)
    )
  })

  function handleCreate() {
    const alert = availableAlerts.find(
      item => item.id === selectedAlertId
    )

    if (!alert) return

    const id = createIncident(alert)

    setSelectedId(id)
    setSelectedAlertId('')
  }

  function downloadIncidents() {
    const rows = filteredIncidents.map(incident => ({
      IncidentID: incident.id,
      AlertID: incident.alertId,
      Title: incident.title,
      Priority: incident.priority,
      Severity: incident.severity,
      Status: incident.status,
      SourceIP: incident.sourceIP,
      AssignedTeam: incident.assignedTo,
      CreatedAt: incident.createdAt,
      ResolvedAt: incident.resolvedAt,
      ResolutionTime: getIncidentDuration(incident),
      Notes: incident.notes,
      Resolution: incident.resolution,
      Simulated: true
    }))

    exportCSV(rows, 'cybershield-incidents.csv')
  }

  const selectStyle = `bg-[#080d19] border
    border-slate-700 rounded-lg px-4 py-3 text-sm`

  return (
    <div className="space-y-6">

      <div className="flex flex-wrap items-center
        justify-between gap-4">

        <div className="flex items-center gap-3">

          <TriangleAlert size={32} className="text-cyan-400" />

          <div>

            <h1 className="text-3xl font-bold text-white">
              Incident Management
            </h1>

            <p className="text-sm text-slate-400 mt-2">
              Investigate, escalate and resolve simulated incidents.
            </p>

          </div>

        </div>

        <button
          onClick={downloadIncidents}
          disabled={!filteredIncidents.length}
          className="flex items-center gap-2
            bg-cyan-400 text-slate-950
            rounded-lg px-5 py-3 font-semibold
            disabled:opacity-40"
        >
          <Download size={18} />
          Export Incidents
        </button>

      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">

        {stats.map(stat => (
          <article key={stat.title}
            className="bg-[#101827] border
              border-slate-800 rounded-xl p-5">

            <p className="text-sm text-slate-400">
              {stat.title}
            </p>

            <h2 className={`text-3xl font-bold mt-3 ${stat.color}`}>
              {stat.value}
            </h2>

          </article>
        ))}

      </div>

      <section className="bg-[#101827] border
        border-slate-800 rounded-xl p-5 space-y-4">

        <h2 className="text-lg font-semibold text-white">
          Create New Incident
        </h2>

        <p className="text-sm text-slate-400">
          Convert a detected security alert into an incident.
        </p>

        <div className="flex flex-wrap gap-3">

          <select
            aria-label="Select security alert"
            value={selectedAlertId}
            onChange={e => setSelectedAlertId(e.target.value)}
            className={`${selectStyle} flex-1 min-w-0`}
          >

            <option value="">
              Select a security alert
            </option>

            {availableAlerts.map(alert => (
              <option key={alert.id} value={alert.id}>
                {alert.alertTitle} — {alert.severity} — {alert.sourceIP}
              </option>
            ))}

          </select>

          <button
            onClick={handleCreate}
            disabled={!selectedAlertId}
            className="flex items-center gap-2
              bg-cyan-400 text-slate-950
              rounded-lg px-5 py-3 font-semibold
              disabled:opacity-40"
          >
            <Plus size={18} />
            Create Incident
          </button>

        </div>

        {!availableAlerts.length && (
          <p className="text-xs text-slate-500">
            No eligible alerts. Generate more security events
            in Live Monitoring.
          </p>
        )}

      </section>

      {selectedIncident && (
        <IncidentDetails
          key={selectedIncident.id}
          incident={selectedIncident}
          onClose={() => setSelectedId(null)}
        />
      )}

      <section className="bg-[#101827] border
        border-slate-800 rounded-xl p-5 space-y-5">

        <h2 className="text-lg font-semibold text-white">
          Security Incidents
        </h2>

        <div className="flex flex-wrap gap-3">

          <div className="relative flex-1 min-w-40">

            <Search size={18}
              className="absolute left-3 top-3 text-slate-500" />

            <input
              aria-label="Search incidents"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search incident ID, title or IP..."
              className="w-full bg-[#080d19] border
                border-slate-700 rounded-lg
                pl-10 pr-4 py-3"
            />

          </div>

          <select
            aria-label="Filter priority"
            value={priority}
            onChange={e => setPriority(e.target.value)}
            className={selectStyle}
          >
            {['All', 'P1', 'P2', 'P3', 'P4'].map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            aria-label="Filter incident status"
            value={status}
            onChange={e => setStatus(e.target.value)}
            className={selectStyle}
          >
            {[
              'All',
              'Open',
              'Investigating',
              'Contained',
              'Resolved',
              'Closed'
            ].map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>

        </div>

        <p className="text-xs text-slate-500">
          {filteredIncidents.length} matching incidents
        </p>

        <div className="overflow-x-auto">

          <table className="w-full text-sm text-left whitespace-nowrap">

            <thead className="text-slate-500 border-b border-slate-800">

              <tr>
                {[
                  'Incident ID',
                  'Title',
                  'Priority',
                  'Status',
                  'Assigned Team',
                  'Created',
                  'Action'
                ].map(heading => (
                  <th key={heading} className="p-4">
                    {heading}
                  </th>
                ))}
              </tr>

            </thead>

            <tbody>

              {filteredIncidents.map(incident => (
                <tr key={incident.id}
                  className="border-b border-slate-800
                    hover:bg-slate-800/40">

                  <td className="p-4 text-cyan-400">
                    {incident.id}
                  </td>

                  <td className="p-4 text-white">
                    {incident.title}
                  </td>

                  <td className="p-4">
                    <PriorityBadge priority={incident.priority} />
                  </td>

                  <td className="p-4">
                    {incident.status}
                  </td>

                  <td className="p-4 text-slate-400">
                    {incident.assignedTo}
                  </td>

                  <td className="p-4 text-slate-500">
                    {new Date(incident.createdAt).toLocaleString()}
                  </td>

                  <td className="p-4">

                    <button
                      onClick={() => setSelectedId(incident.id)}
                      className="flex items-center gap-2 text-cyan-400"
                    >
                      <Eye size={17} />
                      View
                    </button>

                  </td>

                </tr>
              ))}

              {!filteredIncidents.length && (
                <tr>
                  <td colSpan={7}
                    className="text-center py-12 text-slate-500">

                    No matching incidents found.

                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  )
}
