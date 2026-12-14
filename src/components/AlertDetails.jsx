import { useState } from 'react'
import { ShieldAlert, Save, X } from 'lucide-react'
import SeverityBadge from './SeverityBadge'
import { useSecurityStore } from '../store/securityStore'

export default function AlertDetails({ alert, onClose }) {
  const [status, setStatus] = useState(alert.status)

  const [classification, setClassification] = useState(
    alert.classification || 'Unclassified'
  )

  const [notes, setNotes] = useState(alert.notes || '')

  const updateInvestigation = useSecurityStore(
    (state) => state.updateInvestigation
  )

  const details = [
    ['Alert ID', alert.id],
    ['Source IP', alert.sourceIP],
    ['Username', alert.username],
    ['Log Source', alert.source],
    ['Category', alert.category],
    ['Destination', alert.destination],
    ['Event Code', alert.eventCode ?? 'N/A'],
    ['Timestamp', new Date(alert.timestamp).toLocaleString()]
  ]

  function handleSave(event) {
    event.preventDefault()

    updateInvestigation(alert.id, {
      status,
      classification,
      notes: notes.trim()
    })

    onClose()
  }

  return (
    <section className="bg-[#101827] border border-slate-700
      rounded-xl p-5 space-y-6">

      <div className="flex justify-between items-start gap-4">

        <div className="flex items-center gap-3">
          <ShieldAlert className="text-red-400" size={30} />

          <div>
            <h2 className="text-xl font-bold text-white">
              Alert Investigation
            </h2>

            <p className="text-sm text-slate-400">
              {alert.alertTitle}
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          aria-label="Close investigation"
          className="text-slate-400 hover:text-white"
        >
          <X />
        </button>

      </div>

      <div className="grid sm:grid-cols-2 gap-4">

        <div className="bg-[#080d19] rounded-lg p-4">
          <p className="text-sm text-slate-400 mb-3">
            Severity
          </p>

          <SeverityBadge severity={alert.severity} />
        </div>

        <div className="bg-[#080d19] rounded-lg p-4">
          <p className="text-sm text-slate-400">
            Risk Score
          </p>

          <h3 className="text-2xl font-bold text-orange-400 mt-2">
            {alert.riskScore}/100
          </h3>

          <div className="h-2 bg-slate-800 rounded-full mt-3">
            <div
              className="h-full bg-orange-400 rounded-full"
              style={{ width: `${alert.riskScore}%` }}
            />
          </div>
        </div>

      </div>

      <div className="grid sm:grid-cols-2 gap-4">

        {details.map(([label, value]) => (
          <div key={label}
            className="bg-[#080d19] rounded-lg p-3">

            <p className="text-xs text-slate-500">
              {label}
            </p>

            <p className="text-sm text-slate-200 mt-2 break-all">
              {value}
            </p>
          </div>
        ))}

      </div>

      <div className="bg-cyan-500/5 border
        border-cyan-500/20 rounded-lg p-4">

        <h3 className="font-semibold text-cyan-400">
          Detection Reason
        </h3>

        <p className="text-sm text-slate-300 mt-2">
          {alert.analysis}
        </p>

      </div>

      <form onSubmit={handleSave} className="space-y-5">

        <div>
          <label htmlFor="alert-status"
            className="block text-sm text-slate-400 mb-2">
            Investigation Status
          </label>

          <select
            id="alert-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full bg-[#080d19] border
              border-slate-700 rounded-lg p-3"
          >
            <option>Open</option>
            <option>Investigating</option>
            <option>Resolved</option>
          </select>
        </div>

        <div>
          <label htmlFor="alert-classification"
            className="block text-sm text-slate-400 mb-2">
            Alert Classification
          </label>

          <select
            id="alert-classification"
            value={classification}
            onChange={(e) => setClassification(e.target.value)}
            className="w-full bg-[#080d19] border
              border-slate-700 rounded-lg p-3"
          >
            <option>Unclassified</option>
            <option>True Positive</option>
            <option>False Positive</option>
          </select>
        </div>

        <div>
          <label htmlFor="analyst-notes"
            className="block text-sm text-slate-400 mb-2">
            Analyst Investigation Notes
          </label>

          <textarea
            id="analyst-notes"
            rows={5}
            maxLength={3000}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Document findings and recommended actions..."
            required={status === 'Resolved'}
            className="w-full bg-[#080d19] border
              border-slate-700 rounded-lg p-3
              outline-none focus:border-cyan-400"
          />
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-2
            w-full bg-cyan-400 text-slate-950
            font-semibold rounded-lg py-3"
        >
          <Save size={18} />
          Save Investigation
        </button>

      </form>

    </section>
  )
}
