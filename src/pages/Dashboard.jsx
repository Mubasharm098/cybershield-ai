import StatCard from '../components/StatCard'
import ThreatChart from '../components/ThreatChart'
import ThreatDistribution from '../components/ThreatDistribution'
import AlertTable from '../components/AlertTable'

import { securityStats } from '../data/securityData'

export default function Dashboard() {
  return (
    <div className="space-y-6">

      <div className="flex flex-wrap items-center
        justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold text-white">
            Security Overview
          </h1>

          <p className="text-slate-400 mt-2 text-sm">
            Monitor threats, analyze events and manage incidents.
          </p>

        </div>

        <span className="text-xs text-cyan-400
          border border-cyan-500/20 bg-cyan-500/10
          px-4 py-2 rounded-lg">

          Simulation Environment

        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2
        xl:grid-cols-4 gap-5">

        {securityStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}

      </div>

      <div className="grid grid-cols-1
        xl:grid-cols-3 gap-5">

        <div className="xl:col-span-2 min-w-0">
          <ThreatChart />
        </div>

        <ThreatDistribution />

      </div>

      <AlertTable />

    </div>
  )
}
