import { useState } from 'react'
import {
  FileSearch,
  Search,
  Download,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

import { useSecurityStore } from '../store/securityStore'
import EventTable from '../components/EventTable'
import { exportCSV } from '../utils/exportCSV'

export default function LogExplorer() {
  const events = useSecurityStore((state) => state.events)

  const [search, setSearch] = useState('')
  const [source, setSource] = useState('All')
  const [severity, setSeverity] = useState('All')
  const [sort, setSort] = useState('Newest')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const filteredEvents = events.filter(event => {
    const query = search.toLowerCase()

    const matchesSearch = [
      event.type,
      event.alertTitle,
      event.sourceIP,
      event.username,
      event.message,
      event.eventCode,
      event.category
    ].some(value =>
      String(value ?? '').toLowerCase().includes(query)
    )

    return (
      matchesSearch &&
      (source === 'All' || event.source === source) &&
      (severity === 'All' || event.severity === severity)
    )
  })

  const sortedEvents = [...filteredEvents].sort((a, b) => {
    if (sort === 'Highest Risk') {
      return b.riskScore - a.riskScore
    }

    if (sort === 'Oldest') {
      return Date.parse(a.timestamp) - Date.parse(b.timestamp)
    }

    return Date.parse(b.timestamp) - Date.parse(a.timestamp)
  })

  const totalPages = Math.max(
    1,
    Math.ceil(sortedEvents.length / pageSize)
  )

  const currentPage = Math.min(page, totalPages)

  const visibleEvents = sortedEvents.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  function downloadLogs() {
    const rows = sortedEvents.map(event => ({
      Timestamp: event.timestamp,
      Event: event.type,
      Source: event.source,
      SourceIP: event.sourceIP,
      Username: event.username,
      Severity: event.severity,
      RiskScore: event.riskScore,
      EventCode: event.eventCode,
      Message: event.message,
      Simulated: true
    }))

    exportCSV(rows, 'cybershield-security-logs.csv')
  }

  const selectStyle = 'bg-[#080d19] border border-slate-700 rounded-lg px-4 py-3 text-sm'

  return (
    <div className="space-y-6">

      <div className="flex flex-wrap justify-between
        items-center gap-4">

        <div className="flex items-center gap-3">

          <FileSearch size={32} className="text-cyan-400" />

          <div>
            <h1 className="text-3xl font-bold text-white">
              Security Log Explorer
            </h1>

            <p className="text-sm text-slate-400 mt-2">
              Search, filter and analyze security event logs.
            </p>
          </div>

        </div>

        <button
          onClick={downloadLogs}
          disabled={!sortedEvents.length}
          className="flex items-center gap-2 bg-cyan-400
            text-slate-950 px-5 py-3 rounded-lg
            font-semibold disabled:opacity-40"
        >
          <Download size={18} />
          Export CSV
        </button>

      </div>

      <section className="bg-[#101827] border border-slate-800
        rounded-xl p-5 space-y-5">

        <div className="relative">

          <Search size={18}
            className="absolute left-3 top-3 text-slate-500" />

          <input
            aria-label="Search logs"
            value={search}
            onChange={e => {
              setSearch(e.target.value)
              setPage(1)
            }}
            placeholder="Search IP, username, event ID or message..."
            className="w-full bg-[#080d19] border border-slate-700
              rounded-lg pl-10 pr-4 py-3 outline-none
              focus:border-cyan-400"
          />

        </div>

        <div className="flex flex-wrap gap-3">

          <select
            aria-label="Log source"
            value={source}
            onChange={e => {
              setSource(e.target.value)
              setPage(1)
            }}
            className={selectStyle}
          >
            {['All', 'Windows', 'Linux', 'Firewall', 'Endpoint']
              .map(item => (
                <option key={item}>{item}</option>
              ))}
          </select>

          <select
            aria-label="Severity"
            value={severity}
            onChange={e => {
              setSeverity(e.target.value)
              setPage(1)
            }}
            className={selectStyle}
          >
            {['All', 'Critical', 'High', 'Medium', 'Low', 'Info']
              .map(item => (
                <option key={item}>{item}</option>
              ))}
          </select>

          <select
            aria-label="Sort logs"
            value={sort}
            onChange={e => {
              setSort(e.target.value)
              setPage(1)
            }}
            className={selectStyle}
          >
            <option>Newest</option>
            <option>Oldest</option>
            <option>Highest Risk</option>
          </select>

          <select
            aria-label="Rows per page"
            value={pageSize}
            onChange={e => {
              setPageSize(Number(e.target.value))
              setPage(1)
            }}
            className={selectStyle}
          >
            <option value={10}>10 rows</option>
            <option value={25}>25 rows</option>
            <option value={50}>50 rows</option>
          </select>

          <button
            onClick={() => {
              setSearch('')
              setSource('All')
              setSeverity('All')
              setSort('Newest')
              setPage(1)
            }}
            className="text-cyan-400 px-3"
          >
            Reset Filters
          </button>

        </div>

        <p className="text-sm text-slate-500">
          {sortedEvents.length} matching logs
          out of {events.length} retained events
        </p>

        <EventTable events={visibleEvents} />

        <div className="flex items-center justify-between
          border-t border-slate-800 pt-4">

          <p className="text-sm text-slate-400">
            Page {currentPage} of {totalPages}
          </p>

          <div className="flex gap-3">

            <button
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              className="p-2 bg-slate-800 rounded-lg
                disabled:opacity-30"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
              className="p-2 bg-slate-800 rounded-lg
                disabled:opacity-30"
            >
              <ChevronRight size={20} />
            </button>

          </div>
        </div>

      </section>
    </div>
  )
}
