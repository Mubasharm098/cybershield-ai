import SeverityBadge from './SeverityBadge'

export default function EventTable({ events }) {
  return (
    <div className="overflow-x-auto">

      <table className="w-full text-left text-sm whitespace-nowrap">

        <thead className="border-b border-slate-800
          text-slate-500">

          <tr>
            {[
              'Timestamp',
              'Event',
              'Source',
              'Source IP',
              'Username',
              'Severity',
              'Risk Score'
            ].map((heading) => (
              <th key={heading} className="px-4 py-4 font-medium">
                {heading}
              </th>
            ))}
          </tr>

        </thead>

        <tbody>

          {events.map((event) => (
            <tr
              key={event.id}
              className="border-b border-slate-800
                hover:bg-slate-800/40 transition"
            >

              <td className="px-4 py-4 text-slate-400">
                {new Date(event.timestamp).toLocaleTimeString()}
              </td>

              <td className="px-4 py-4 text-white">
                {event.alertTitle || event.type}
              </td>

              <td className="px-4 py-4 text-cyan-400">
                {event.source}
              </td>

              <td className="px-4 py-4 font-mono text-slate-400">
                {event.sourceIP}
              </td>

              <td className="px-4 py-4 text-slate-300">
                {event.username}
              </td>

              <td className="px-4 py-4">
                <SeverityBadge severity={event.severity} />
              </td>

              <td className="px-4 py-4 text-slate-300">
                {event.riskScore}/100
              </td>

            </tr>
          ))}

          {events.length === 0 && (
            <tr>
              <td colSpan={7}
                className="text-center py-12 text-slate-500">

                No security events found.

              </td>
            </tr>
          )}

        </tbody>
      </table>
    </div>
  )
}
