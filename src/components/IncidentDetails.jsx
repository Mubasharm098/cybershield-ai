import { useState } from 'react'
import {
  Save,
  X,
  ArrowUpRight,
  ShieldAlert
} from 'lucide-react'

import { useIncidentStore } from '../store/incidentStore'

import {
  incidentStatuses,
  incidentPriorities,
  analystTeams,
  getIncidentDuration
} from '../utils/incidentUtils'

import PriorityBadge from './PriorityBadge'
import SeverityBadge from './SeverityBadge'
import IncidentTimeline from './IncidentTimeline'

export default function IncidentDetails({ incident, onClose }) {
  const [status, setStatus] = useState(incident.status)
  const [priority, setPriority] = useState(incident.priority)
  const [assignedTo, setAssignedTo] = useState(incident.assignedTo)
  const [notes, setNotes] = useState(incident.notes)
  const [resolution, setResolution] = useState(incident.resolution)
  const [message, setMessage] = useState('')

  const updateIncident = useIncidentStore(
    state => state.updateIncident
  )

  const escalateIncident = useIncidentStore(
    state => state.escalateIncident
  )

  const isClosed = incident.status === 'Closed'

  const details = [
    ['Incident ID', incident.id],
    ['Source IP', incident.sourceIP],
    ['Username', incident.username],
    ['Log Source', incident.source],
    ['Category', incident.category],
    ['Risk Score', `${incident.riskScore}/100`],
    ['Created At', new Date(incident.createdAt).toLocaleString()],
    ['Resolution Time', getIncidentDuration(incident)]
  ]

  const availableStatuses = incidentStatuses.filter(
    item => item !== 'Closed' ||
      incident.status === 'Resolved' ||
      incident.status === 'Closed'
  )

  const inputStyle = `w-full bg-[#080d19] border
    border-slate-700 rounded-lg p-3 text-sm
    outline-none focus:border-cyan-400
    disabled:opacity-50`

  function handleSave(event) {
    event.preventDefault()

    const success = updateIncident(incident.id, {
      status,
      priority,
      assignedTo,
      notes: notes.trim(),
      resolution: resolution.trim()
    })

    setMessage(
      success
        ? 'Incident updated successfully.'
        : 'Unable to update. Check incident status and resolution.'
    )
  }

  function handleEscalation() {
    const success = escalateIncident(incident.id)

    if (success) {
      const updated = useIncidentStore.getState()
        .incidents.find(item => item.id === incident.id)

      setAssignedTo(updated.assignedTo)
      setStatus(updated.status)

      setMessage('Incident escalated successfully.')
    } else {
      setMessage('This incident cannot be escalated further.')
    }
  }

  return (
    <div className="space-y-5">

      <section className="bg-[#101827] border
        border-slate-700 rounded-xl p-5 space-y-6">

        <div className="flex items-start
          justify-between gap-4">

          <div className="flex items-center gap-3">

            <ShieldAlert size={30} className="text-cyan-400" />

            <div>
              <p className="text-xs text-cyan-400">
                {incident.id}
              </p>

              <h2 className="text-xl font-bold text-white mt-1">
                {incident.title}
              </h2>
            </div>

          </div>

          <button
            onClick={onClose}
            aria-label="Close incident details"
            className="text-slate-400 hover:text-white"
          >
            <X size={22} />
          </button>

        </div>

        <div className="flex flex-wrap gap-3">

          <PriorityBadge priority={incident.priority} />

          <SeverityBadge severity={incident.severity} />

          <span className="text-xs text-cyan-400
            bg-cyan-500/10 rounded-full px-3 py-1">
            {incident.status}
          </span>

        </div>

        <div className="grid sm:grid-cols-2 gap-3">

          {details.map(([label, value]) => (
            <div key={label}
              className="bg-[#080d19] rounded-lg p-4">

              <p className="text-xs text-slate-500">
                {label}
              </p>

              <p className="text-sm text-white mt-2 break-all">
                {value}
              </p>

            </div>
          ))}

        </div>

        <div className="bg-cyan-500/5 border
          border-cyan-500/20 rounded-lg p-4">

          <h3 className="font-semibold text-cyan-400">
            Incident Description
          </h3>

          <p className="text-sm text-slate-300 mt-2">
            {incident.description}
          </p>

        </div>

        <form onSubmit={handleSave} className="space-y-5">

          <div className="grid md:grid-cols-3 gap-4">

            <label className="text-sm text-slate-400">

              Status

              <select
                value={status}
                disabled={isClosed}
                onChange={e => setStatus(e.target.value)}
                className={`${inputStyle} mt-2`}
              >
                {availableStatuses.map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>

            </label>

            <label className="text-sm text-slate-400">

              Priority

              <select
                value={priority}
                disabled={isClosed}
                onChange={e => setPriority(e.target.value)}
                className={`${inputStyle} mt-2`}
              >
                {incidentPriorities.map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>

            </label>

            <label className="text-sm text-slate-400">

              Assigned Team

              <select
                value={assignedTo}
                disabled={isClosed}
                onChange={e => setAssignedTo(e.target.value)}
                className={`${inputStyle} mt-2`}
              >
                {analystTeams.map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>

            </label>

          </div>

          <label className="block text-sm text-slate-400">

            Investigation Notes

            <textarea
              rows={5}
              maxLength={3000}
              value={notes}
              disabled={isClosed}
              onChange={e => setNotes(e.target.value)}
              placeholder="Document evidence and investigation findings..."
              className={`${inputStyle} mt-2`}
            />

          </label>

          <label className="block text-sm text-slate-400">

            Resolution Details

            <textarea
              rows={4}
              maxLength={3000}
              value={resolution}
              disabled={isClosed}
              required={['Resolved', 'Closed'].includes(status)}
              onChange={e => setResolution(e.target.value)}
              placeholder="Document containment and remediation actions..."
              className={`${inputStyle} mt-2`}
            />

          </label>

          <div className="flex flex-wrap gap-3">

            <button
              type="submit"
              disabled={isClosed}
              className="flex items-center gap-2
                bg-cyan-400 text-slate-950
                rounded-lg px-5 py-3 font-semibold
                disabled:opacity-40"
            >
              <Save size={18} />
              Save Incident
            </button>

            <button
              type="button"
              onClick={handleEscalation}
              disabled={
                ['Resolved', 'Closed'].includes(incident.status) ||
                incident.assignedTo === 'Incident Response Team'
              }
              className="flex items-center gap-2
                bg-orange-500/10 text-orange-400
                border border-orange-500/20
                rounded-lg px-5 py-3
                disabled:opacity-40"
            >
              <ArrowUpRight size={18} />
              Escalate Incident
            </button>

          </div>

          {message && (
            <p role="status" className="text-sm text-cyan-400">
              {message}
            </p>
          )}

        </form>

      </section>

      <IncidentTimeline timeline={incident.timeline} />

    </div>
  )
}
