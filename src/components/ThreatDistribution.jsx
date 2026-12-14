import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

import { useSecurityStore } from '../store/securityStore'
import { getThreatDistribution } from '../utils/securityAnalytics'

export default function ThreatDistribution() {
  const alerts = useSecurityStore(state => state.alerts)

  const distribution = getThreatDistribution(alerts)

  return (
    <section className="bg-[#101827] border border-slate-800
      rounded-xl p-5 min-w-0">

      <h2 className="text-lg font-semibold text-white">
        Threat Distribution
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        Retained alerts by category
      </p>

      <div className="h-52">

        {distribution.length === 0 ? (
          <div className="h-full flex items-center
            justify-center text-slate-500">
            No threats detected yet.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">

            <PieChart>

              <Pie
                data={distribution}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                stroke="none"
                isAnimationActive={false}
              >
                {distribution.map(item => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>

              <Tooltip
                contentStyle={{
                  backgroundColor: '#0d1424',
                  border: '1px solid #334155',
                  borderRadius: '8px'
                }}
                itemStyle={{ color: '#e2e8f0' }}
              />

            </PieChart>

          </ResponsiveContainer>
        )}

      </div>

      <div className="space-y-3">

        {distribution.map(item => (
          <div key={item.name}
            className="flex items-center justify-between
              gap-3 text-sm">

            <div className="flex items-center gap-2">

              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />

              <span className="text-slate-400">
                {item.name}
              </span>

            </div>

            <span className="text-white">
              {item.value} ({item.percentage}%)
            </span>

          </div>
        ))}

      </div>

    </section>
  )
}
