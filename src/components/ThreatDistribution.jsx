import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

import { threatDistribution } from '../data/securityData'

export default function ThreatDistribution() {
  return (
    <section className="bg-[#101827] border border-slate-800
      rounded-xl p-5 min-w-0">

      <h2 className="text-lg font-semibold text-white">
        Threat Distribution
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        Security alerts by category
      </p>

      <div className="h-52">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={threatDistribution}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={4}
              stroke="none"
            >
              {threatDistribution.map((item) => (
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

      </div>

      <div className="space-y-3">

        {threatDistribution.map((item) => (
          <div key={item.name}
            className="flex items-center justify-between text-sm">

            <div className="flex items-center gap-2">

              <span className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }} />

              <span className="text-slate-400">
                {item.name}
              </span>

            </div>

            <span className="text-white">
              {item.value}%
            </span>

          </div>
        ))}

      </div>
    </section>
  )
}
