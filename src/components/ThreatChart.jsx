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

import { threatActivity } from '../data/securityData'

export default function ThreatChart() {
  return (
    <section className="bg-[#101827] border border-slate-800
      rounded-xl p-5 min-w-0">

      <h2 className="text-lg font-semibold text-white">
        Threat Activity
      </h2>

      <p className="text-sm text-slate-500 mt-1 mb-6">
        Security events over the last 24 hours
      </p>

      <div className="h-72">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={threatActivity}>

            <defs>
              <linearGradient id="eventsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#263244"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} width={40} />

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
              strokeWidth={2}
              fill="url(#eventsGradient)"
            />

            <Area
              type="monotone"
              dataKey="threats"
              name="Threats"
              stroke="#ef4444"
              strokeWidth={2}
              fill="#ef4444"
              fillOpacity={0.06}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>
    </section>
  )
}
