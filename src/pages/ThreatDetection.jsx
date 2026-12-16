import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  Search,
  Eye,
  ShieldAlert,
  Plus
} from 'lucide-react'

import { useSecurityStore } from '../store/securityStore'
import { useIncidentStore } from '../store/incidentStore'

import SeverityBadge from '../components/SeverityBadge'
import AlertDetails from '../components/AlertDetails'

export default function ThreatDetection() {

  // Navigation
  const navigate = useNavigate()

  // Security store
  const alerts = useSecurityStore(
    state => state.alerts
  )

  // Incident store
  const incidents = useIncidentStore(
    state => state.incidents
  )

  const createIncident = useIncidentStore(
    state => state.createIncident
  )

  // Local states
  const [search, setSearch] = useState('')
  const [severity, setSeverity] = useState('All')
  const [status, setStatus] = useState('All')
  const [classification, setClassification] = useState('All')
  const [selectedId, setSelectedId] = useState(null)

  // Find selected alert
  const selectedAlert = alerts.find(
    alert => alert.id === selectedId
  )

  // Check whether an incident already exists
  const incidentAlertIds = new Set(
    incidents.map(incident => incident.alertId)
  )

  // Create incident from security alert
  function handleCreateIncident(alert) {

    if (
      alert.classification === 'False Positive' ||
      alert.status === 'Resolved' ||
      incidentAlertIds.has(alert.id)
    ) {
      return
    }

    const incidentId = createIncident(alert)

    if (incidentId) {
      navigate('/dashboard/incidents')
    }
  }

  // Filter security alerts
  const filteredAlerts = alerts.filter(alert => {

    const query = search.trim().toLowerCase()

    const matchesSearch = [
      alert.id,
      alert.alertTitle,
      alert.sourceIP,
      alert.username,
      alert.category,
      alert.source,
      alert.eventCode
    ].some(value =>
      String(value ?? '')
        .toLowerCase()
        .includes(query)
    )

    const matchesSeverity =
      severity === 'All' ||
      alert.severity === severity

    const matchesStatus =
      status === 'All' ||
      alert.status === status

    const matchesClassification =
      classification === 'All' ||
      (alert.classification || 'Unclassified') === classification

    return (
      matchesSearch &&
      matchesSeverity &&
      matchesStatus &&
      matchesClassification
    )
  })

  // Threat statistics
  const stats = [
    {
      title: 'Retained Alerts',
      value: alerts.length,
      color: 'text-cyan-400'
    },
    {
      title: 'Open Alerts',
      value: alerts.filter(
        alert => alert.status === 'Open'
      ).length,
      color: 'text-red-400'
    },
    {
      title: 'Investigating',
      value: alerts.filter(
        alert => alert.status === 'Investigating'
      ).length,
      color: 'text-yellow-400'
    },
    {
      title: 'Resolved Alerts',
      value: alerts.filter(
        alert => alert.status === 'Resolved'
      ).length,
      color: 'text-green-400'
    }
  ]

  // Classification statistics
  const classificationStats = [
    {
      title: 'True Positives',
      value: alerts.filter(
        alert => alert.classification === 'True Positive'
      ).length,
      color: 'text-orange-400'
    },
    {
      title: 'False Positives',
      value: alerts.filter(
        alert => alert.classification === 'False Positive'
      ).length,
      color: 'text-blue-400'
    },
    {
      title: 'Unclassified',
      value: alerts.filter(
        alert =>
          !alert.classification ||
          alert.classification === 'Unclassified'
      ).length,
      color: 'text-slate-300'
    },
    {
      title: 'Converted Alerts',
      value: alerts.filter(
        alert => incidentAlertIds.has(alert.id)
      ).length,
      color: 'text-purple-400'
    }
  ]

  // Reset filters
  function resetFilters() {
    setSearch('')
    setSeverity('All')
    setStatus('All')
    setClassification('All')
  }

  // Reusable select styling
  const selectStyle = `
    bg-[#080d19]
    border border-slate-700
    rounded-lg px-4 py-3
    text-sm text-slate-300
    outline-none
    focus:border-cyan-400
  `

  return (
    <div className="space-y-6">

      {/* Page Header */}

      <div className="flex flex-wrap items-center
        justify-between gap-4">

        <div className="flex items-center gap-3">

          <ShieldAlert
            size={32}
            className="text-cyan-400"
          />

          <div>

            <h1 className="text-3xl font-bold text-white">
              Threat Detection
            </h1>

            <p className="text-sm text-slate-400 mt-2">
              Detect, investigate, classify and escalate
              simulated security threats.
            </p>

          </div>

        </div>

        <span className="text-xs text-cyan-400
          bg-cyan-500/10 border border-cyan-500/20
          rounded-lg px-4 py-2">

          Rule-Based Detection Engine

        </span>

      </div>

      {/* Main Threat Statistics */}

      <div className="grid grid-cols-1 sm:grid-cols-2
        xl:grid-cols-4 gap-4">

        {stats.map(stat => (

          <article
            key={stat.title}
            className="bg-[#101827] border
              border-slate-800 rounded-xl p-5"
          >

            <p className="text-sm text-slate-400">
              {stat.title}
            </p>

            <h2 className={`text-3xl font-bold
              mt-3 ${stat.color}`}>

              {stat.value}

            </h2>

          </article>

        ))}

      </div>

      {/* Classification Overview */}

      <section className="bg-[#101827] border
        border-slate-800 rounded-xl p-5">

        <h2 className="text-lg font-semibold text-white">
          Alert Classification Overview
        </h2>

        <p className="text-sm text-slate-500 mt-1 mb-5">
          Analyst classification and incident conversion statistics.
        </p>

        <div className="grid grid-cols-2
          xl:grid-cols-4 gap-4">

          {classificationStats.map(stat => (

            <div
              key={stat.title}
              className="bg-[#080d19] border
                border-slate-800 rounded-lg p-4"
            >

              <p className="text-sm text-slate-400">
                {stat.title}
              </p>

              <h3 className={`text-2xl font-bold
                mt-3 ${stat.color}`}>

                {stat.value}

              </h3>

            </div>

          ))}

        </div>

      </section>

      {/* Selected Alert Investigation */}

      {selectedAlert && (

        <AlertDetails
          key={selectedAlert.id}
          alert={selectedAlert}
          onClose={() => setSelectedId(null)}
        />

      )}

      {/* Threat Detection Table */}

      <section className="bg-[#101827] border
        border-slate-800 rounded-xl p-5 space-y-5">

        <div>

          <h2 className="text-lg font-semibold text-white">
            Detected Security Threats
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Review detected alerts and create security incidents.
          </p>

        </div>

        {/* Search Bar */}

        <div className="relative">

          <Search
            size={18}
            className="absolute left-3 top-3.5
              text-slate-500"
          />

          <input
            type="text"
            aria-label="Search security threats"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search threat, IP, username or event ID..."
            className="w-full bg-[#080d19]
              border border-slate-700 rounded-lg
              pl-10 pr-4 py-3 text-sm
              outline-none focus:border-cyan-400"
          />

        </div>

        {/* Advanced Filters */}

        <div className="flex flex-wrap gap-3">

          {/* Severity Filter */}

          <select
            aria-label="Filter by severity"
            value={severity}
            onChange={e => setSeverity(e.target.value)}
            className={selectStyle}
          >

            {[
              'All',
              'Critical',
              'High',
              'Medium',
              'Low'
            ].map(item => (

              <option key={item} value={item}>

                {item === 'All' ? 'All Severities' : item}

              </option>

            ))}

          </select>

          {/* Status Filter */}

          <select
            aria-label="Filter by status"
            value={status}
            onChange={e => setStatus(e.target.value)}
            className={selectStyle}
          >

            {[
              'All',
              'Open',
              'Investigating',
              'Resolved'
            ].map(item => (

              <option key={item} value={item}>

                {item === 'All' ? 'All Statuses' : item}

              </option>

            ))}

          </select>

          {/* Classification Filter */}

          <select
            aria-label="Filter by classification"
            value={classification}
            onChange={e => setClassification(e.target.value)}
            className={selectStyle}
          >

            {[
              'All',
              'Unclassified',
              'True Positive',
              'False Positive'
            ].map(item => (

              <option key={item} value={item}>

                {item === 'All'
                  ? 'All Classifications'
                  : item}

              </option>

            ))}

          </select>

          {/* Reset Filters Button */}

          <button
            onClick={resetFilters}
            className="text-sm text-cyan-400
              hover:text-cyan-300 px-3 py-2"
          >

            Reset Filters

          </button>

        </div>

        {/* Filter Results */}

        <div className="flex flex-wrap
          justify-between items-center gap-3">

          <p className="text-xs text-slate-500">

            Showing {filteredAlerts.length} of
            {' '}{alerts.length} retained alerts

          </p>

          <span className="text-xs text-cyan-400">

            Simulation Mode

          </span>

        </div>

        {/* Threat Table */}

        <div className="overflow-x-auto">

          <table className="w-full text-sm
            text-left whitespace-nowrap">

            <thead className="text-slate-500
              border-b border-slate-800">

              <tr>

                {[
                  'Threat',
                  'Source IP',
                  'Severity',
                  'Risk Score',
                  'Status',
                  'Classification',
                  'Action'
                ].map(heading => (

                  <th
                    key={heading}
                    className="p-4 font-medium"
                  >

                    {heading}

                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {filteredAlerts.map(alert => (

                <tr
                  key={alert.id}
                  className="border-b border-slate-800
                    hover:bg-slate-800/40 transition"
                >

                  {/* Threat Name */}

                  <td className="p-4">

                    <p className="text-white font-medium">

                      {alert.alertTitle || alert.type}

                    </p>

                    <p className="text-xs text-slate-500 mt-1">

                      {new Date(alert.timestamp)
                        .toLocaleString()}

                    </p>

                  </td>

                  {/* Source IP */}

                  <td className="p-4 font-mono
                    text-slate-400">

                    {alert.sourceIP}

                  </td>

                  {/* Severity */}

                  <td className="p-4">

                    <SeverityBadge
                      severity={alert.severity}
                    />

                  </td>

                  {/* Risk Score */}

                  <td className="p-4">

                    <p className="text-orange-400 font-medium">

                      {alert.riskScore}/100

                    </p>

                    <div className="w-20 h-1.5
                      bg-slate-800 rounded-full mt-2">

                      <div
                        className={`h-full rounded-full
                          ${
                            alert.riskScore >= 90
                              ? 'bg-red-500'
                              : alert.riskScore >= 70
                                ? 'bg-orange-500'
                                : alert.riskScore >= 40
                                  ? 'bg-yellow-500'
                                  : 'bg-green-500'
                          }`}
                        style={{
                          width: `${alert.riskScore}%`
                        }}
                      />

                    </div>

                  </td>

                  {/* Alert Status */}

                  <td className="p-4">

                    <span className={`text-xs px-3 py-1
                      rounded-full border
                      ${
                        alert.status === 'Resolved'
                          ? 'text-green-400 bg-green-500/10 border-green-500/20'
                          : alert.status === 'Investigating'
                            ? 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
                            : 'text-red-400 bg-red-500/10 border-red-500/20'
                      }`}>

                      {alert.status}

                    </span>

                  </td>

                  {/* Alert Classification */}

                  <td className="p-4">

                    <span className={`text-xs font-medium
                      ${
                        alert.classification === 'True Positive'
                          ? 'text-orange-400'
                          : alert.classification === 'False Positive'
                            ? 'text-blue-400'
                            : 'text-slate-500'
                      }`}>

                      {alert.classification || 'Unclassified'}

                    </span>

                  </td>

                  {/* Investigation and Incident Actions */}

                  <td className="p-4">

                    <div className="flex items-center gap-4">

                      {/* Investigate Button */}

                      <button
                        onClick={() => setSelectedId(alert.id)}
                        className="flex items-center gap-2
                          text-cyan-400 hover:text-cyan-300
                          transition"
                      >

                        <Eye size={17} />

                        Investigate

                      </button>

                      {/* Check Existing Incident */}

                      {incidentAlertIds.has(alert.id) ? (

                        <span className="text-xs
                          text-green-400 bg-green-500/10
                          rounded-lg px-3 py-2">

                          Incident Created

                        </span>

                      ) : (

                        <button
                          onClick={() => handleCreateIncident(alert)}
                          disabled={
                            alert.classification === 'False Positive' ||
                            alert.status === 'Resolved'
                          }
                          title={
                            alert.classification === 'False Positive'
                              ? 'False positive alerts cannot create incidents'
                              : alert.status === 'Resolved'
                                ? 'Resolved alerts cannot create incidents'
                                : 'Create a security incident'
                          }
                          className="flex items-center gap-2
                            text-orange-400 hover:text-orange-300
                            disabled:opacity-30
                            disabled:cursor-not-allowed
                            transition"
                        >

                          <Plus size={16} />

                          Create Incident

                        </button>

                      )}

                    </div>

                  </td>

                </tr>

              ))}

              {/* Empty State */}

              {filteredAlerts.length === 0 && (

                <tr>

                  <td
                    colSpan={7}
                    className="text-center py-16"
                  >

                    <ShieldAlert
                      size={40}
                      className="mx-auto text-slate-600 mb-4"
                    />

                    <p className="text-slate-400 font-medium">

                      No matching threats detected.

                    </p>

                    <p className="text-xs text-slate-500 mt-2">

                      Generate security events or change your filters.

                    </p>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </section>

      {/* Page Footer */}

      <div className="text-center text-xs
        text-slate-600 py-3">

        CyberShield AI — Threat Detection
        and Incident Response Module

      </div>

    </div>
  )
}
