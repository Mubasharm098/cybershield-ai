import { useEffect, useState } from 'react'

const services = [
  { protocol: 'HTTPS', port: 443 },
  { protocol: 'HTTP', port: 80 },
  { protocol: 'DNS', port: 53 },
  { protocol: 'SSH', port: 22 },
  { protocol: 'FTP', port: 21 },
  { protocol: 'SMTP', port: 25 }
]

function generateTraffic(timestamp = Date.now()) {
  const service =
    services[Math.floor(Math.random() * services.length)]

  const blocked = Math.random() < 0.2

  return {
    id: crypto.randomUUID(),
    timestamp: new Date(timestamp).toISOString(),
    sourceIp: `192.168.1.${Math.floor(Math.random() * 100) + 1}`,
    destinationIp: `192.0.2.${Math.floor(Math.random() * 100) + 1}`,
    protocol: service.protocol,
    port: service.port,
    status: blocked ? 'Blocked' : 'Allowed',
    bytes: blocked
      ? 0
      : Math.floor(Math.random() * 900000) + 1000
  }
}

function generateInitialTraffic() {
  const now = Date.now()

  return Array.from({ length: 20 }, (_, index) =>
    generateTraffic(now - index * 2000)
  )
}

export default function Network() {
  const [traffic, setTraffic] = useState(generateInitialTraffic)
  const [search, setSearch] = useState('')
  const [protocol, setProtocol] = useState('All')
  const [status, setStatus] = useState('All')
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return

    const interval = setInterval(() => {
      const newTraffic = generateTraffic()

      setTraffic(previous =>
        [newTraffic, ...previous].slice(0, 100)
      )
    }, 2000)

    return () => clearInterval(interval)
  }, [paused])

  const filteredTraffic = traffic.filter(item => {
    const query = search.trim().toLowerCase()

    const matchesSearch =
      item.sourceIp.includes(query) ||
      item.destinationIp.includes(query) ||
      item.protocol.toLowerCase().includes(query) ||
      String(item.port).includes(query)

    const matchesProtocol =
      protocol === 'All' || item.protocol === protocol

    const matchesStatus =
      status === 'All' || item.status === status

    return matchesSearch && matchesProtocol && matchesStatus
  })

  const totalConnections = filteredTraffic.length

  const allowedConnections = filteredTraffic.filter(
    item => item.status === 'Allowed'
  ).length

  const blockedConnections = filteredTraffic.filter(
    item => item.status === 'Blocked'
  ).length

  const totalData = (
    filteredTraffic.reduce(
      (total, item) => total + item.bytes,
      0
    ) / 1000000
  ).toFixed(2)

  const protocolStats = services.map(service => {
    const count = filteredTraffic.filter(
      item => item.protocol === service.protocol
    ).length

    return {
      protocol: service.protocol,
      count,
      percentage: totalConnections
        ? ((count / totalConnections) * 100).toFixed(1)
        : 0
    }
  })

  function resetFilters() {
    setSearch('')
    setProtocol('All')
    setStatus('All')
  }

  function exportCSV() {
    const headers = [
      'Timestamp',
      'Source IP',
      'Destination IP',
      'Protocol',
      'Port',
      'Status',
      'Bytes'
    ]

    const rows = filteredTraffic.map(item => [
      item.timestamp,
      item.sourceIp,
      item.destinationIp,
      item.protocol,
      item.port,
      item.status,
      item.bytes
    ])

    const csv = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\r\n')

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;'
    })

    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = 'CyberShield-Network-Traffic.csv'
    link.click()

    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="space-y-6 text-white">

      {/* Page Header */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            Network Monitoring
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Monitor simulated network traffic and connections.
          </p>
        </div>

        <div className="flex items-center gap-3">

          <div className="flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                paused
                  ? 'bg-yellow-500'
                  : 'animate-pulse bg-emerald-500'
              }`}
            />

            <span className="text-sm text-slate-300">
              {paused ? 'Paused' : 'Live Simulation'}
            </span>
          </div>

          <button
            onClick={() => setPaused(!paused)}
            className="rounded-lg border border-slate-700
            bg-slate-800 px-4 py-2 text-sm
            transition hover:bg-slate-700"
          >
            {paused ? 'Resume' : 'Pause'}
          </button>

          <button
            onClick={exportCSV}
            disabled={!filteredTraffic.length}
            className="rounded-lg bg-blue-600 px-4 py-2
            text-sm font-medium transition hover:bg-blue-700
            disabled:cursor-not-allowed disabled:opacity-50"
          >
            Export CSV
          </button>

        </div>
      </div>

      {/* Statistics Cards */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">
            Total Connections
          </p>

          <h2 className="mt-3 text-3xl font-bold text-blue-400">
            {totalConnections}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">
            Allowed Connections
          </p>

          <h2 className="mt-3 text-3xl font-bold text-emerald-400">
            {allowedConnections}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">
            Blocked Connections
          </p>

          <h2 className="mt-3 text-3xl font-bold text-red-400">
            {blockedConnections}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">
            Data Transferred
          </p>

          <h2 className="mt-3 text-3xl font-bold text-purple-400">
            {totalData} MB
          </h2>
        </div>

      </div>

      {/* Protocol Distribution */}

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

        <h2 className="mb-5 text-lg font-semibold">
          Protocol Distribution
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {protocolStats.map(item => (
            <div key={item.protocol}>

              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-300">
                  {item.protocol}
                </span>

                <span className="text-slate-400">
                  {item.count} ({item.percentage}%)
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">

                <div
                  className="h-full rounded-full bg-blue-500
                  transition-all duration-500"
                  style={{
                    width: `${item.percentage}%`
                  }}
                />

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Search and Filters */}

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">

        <div className="flex flex-wrap gap-4">

          <input
            type="text"
            placeholder="Search IP address, protocol or port..."
            aria-label="Search network traffic"
            value={search}
            onChange={event => setSearch(event.target.value)}
            className="min-w-0 flex-1 rounded-lg border
            border-slate-700 bg-slate-950 px-4 py-3
            text-sm text-white outline-none
            focus:border-blue-500"
          />

          <select
            aria-label="Filter by protocol"
            value={protocol}
            onChange={event => setProtocol(event.target.value)}
            className="rounded-lg border border-slate-700
            bg-slate-950 px-4 py-3 text-sm text-white"
          >
            <option value="All">All Protocols</option>

            {services.map(service => (
              <option
                key={service.protocol}
                value={service.protocol}
              >
                {service.protocol}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by status"
            value={status}
            onChange={event => setStatus(event.target.value)}
            className="rounded-lg border border-slate-700
            bg-slate-950 px-4 py-3 text-sm text-white"
          >
            <option value="All">All Status</option>
            <option value="Allowed">Allowed</option>
            <option value="Blocked">Blocked</option>
          </select>

          <button
            onClick={resetFilters}
            className="rounded-lg bg-slate-800 px-5 py-3
            text-sm transition hover:bg-slate-700"
          >
            Reset Filters
          </button>

        </div>
      </div>

      {/* Network Traffic Table */}

      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">

        <div className="flex items-center justify-between border-b border-slate-800 p-5">

          <h2 className="text-lg font-semibold">
            Network Traffic
          </h2>

          <span className="text-sm text-slate-400">
            {filteredTraffic.length} Records
          </span>

        </div>

        <div className="max-h-[500px] overflow-auto">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="sticky top-0 bg-slate-950 text-slate-400">
              <tr>
                <th className="p-4">Time</th>
                <th className="p-4">Source IP</th>
                <th className="p-4">Destination IP</th>
                <th className="p-4">Protocol</th>
                <th className="p-4">Port</th>
                <th className="p-4">Data Size</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>

              {filteredTraffic.map(item => (
                <tr
                  key={item.id}
                  className="border-b border-slate-800
                  transition hover:bg-slate-800"
                >

                  <td className="p-4 text-slate-400">
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </td>

                  <td className="p-4 font-mono text-blue-400">
                    {item.sourceIp}
                  </td>

                  <td className="p-4 font-mono text-slate-300">
                    {item.destinationIp}
                  </td>

                  <td className="p-4">
                    <span className="rounded-md bg-blue-500/10
                    px-3 py-1 text-xs font-medium text-blue-400">
                      {item.protocol}
                    </span>
                  </td>

                  <td className="p-4 text-slate-300">
                    {item.port}
                  </td>

                  <td className="p-4 text-slate-300">
                    {(item.bytes / 1000).toFixed(2)} KB
                  </td>

                  <td className="p-4">

                    <span
                      className={`rounded-full px-3 py-1
                      text-xs font-medium ${
                        item.status === 'Allowed'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-red-500/10 text-red-400'
                      }`}
                    >
                      {item.status}
                    </span>

                  </td>

                </tr>
              ))}

              {filteredTraffic.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="p-10 text-center text-slate-400"
                  >
                    No matching network traffic found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>
        </div>

        <div className="border-t border-slate-800 p-4 text-sm text-slate-400">
          Latest 100 simulated connections • Updates every 2 seconds
        </div>

      </div>
    </div>
  )
}