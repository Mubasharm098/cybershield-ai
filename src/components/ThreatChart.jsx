import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'

import { useSecurityStore } from '../store/securityStore'
import { getThreatActivity } from '../utils/securityAnalytics'

export default function ThreatChart() {
  const events = useSecurityStore(state => state.events)

  const activity = getThreatActivity(events)

  return (
    <section className="bg-[#101827] border border-slate-800
      rounded-xl p-5 min-w-0">

      <h2 className="text-lg font-semibold text-white">
        Live Threat Activity
      </h2>

      <p className="text-sm text-slate-500 mt-1 mb-6">
        Retained simulated events grouped by UTC minute
      </p>

      <div className="h-72">

        {activity.length === 0 ? (
          <div className="h-full flex items-center
            justify-center text-slate-500">
            Waiting for security events...
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">

            <AreaChart data={activity}>

              <CartesianGrid
                stroke="#263244"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="time"
                stroke="#64748b"
                fontSize={12}
              />

              <YAxis
                stroke="#64748b"
                fontSize={12}
                allowDecimals={false}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: '#0d1424',
                  border: '1px solid #334155',
                  borderRadius: '8px'
                }}
                labelStyle={{ color: '#e2e8f0' }}
              />

              <Legend />

              <Area
                type="monotone"
                dataKey="events"
                name="Security Events"
                stroke="#22d3ee"
                fill="#22d3ee"
                fillOpacity={0.1}
                strokeWidth={2}
                isAnimationActive={false}
              />

              <Area
                type="monotone"
                dataKey="threats"
                name="Detected Threats"
                stroke="#ef4444"
                fill="#ef4444"
                fillOpacity={0.08}
                strokeWidth={2}
                isAnimationActive={false}
              />

            </AreaChart>

          </ResponsiveContainer>
        )}

      </div>
    </section>
  )
}
