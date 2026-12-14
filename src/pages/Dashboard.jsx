import StatCard from '../components/StatCard'
import ThreatChart from '../components/ThreatChart'
import ThreatDistribution from '../components/ThreatDistribution'
import EventTable from '../components/EventTable'
import { useSecurityStore } from '../store/securityStore'

export default function Dashboard() {
  const totalEvents = useSecurityStore((state) => state.totalEvents)
  const totalThreats = useSecurityStore((state) => state.totalThreats)
  const criticalAlerts = useSecurityStore((state) => state.criticalAlerts)
  const alerts = useSecurityStore((state) => state.alerts)

  const resolved = alerts.filter(
    (alert) => alert.status === 'Resolved'
  ).length

  const securityStats = [
    {
      title: 'Total Events',
      value: totalEvents.toLocaleString(),
      change: 'Generated security events',
      color: 'cyan',
      icon: 'activity'
    },
    {
      title: 'Critical Alerts',
      value: criticalAlerts.toLocaleString(),
      change: 'Critical events detected',
      color: 'red',
      icon: 'shield'
    },
    {
      title: 'Suspicious Events',
      value: totalThreats.toLocaleString(),
      change: 'Detected by security rules',
      color: 'amber',
      icon: 'alert'
    },
    {
      title: 'Resolved Alerts',
      value: resolved.toLocaleString(),
      change: 'Resolved retained alerts',
      color: 'green',
      icon: 'check'
    }
  ]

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

        <span className="text-xs text-cyan-400 border
          border-cyan-500/20 bg-cyan-500/10 px-4 py-2 rounded-lg">

          Simulation Environment

        </span>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2
        xl:grid-cols-4 gap-5">

        {securityStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}

      </div>

      <div className="text-xs text-slate-500">
        Historical charts below use illustrative sample data.
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        <div className="xl:col-span-2 min-w-0">
          <ThreatChart />
        </div>

        <ThreatDistribution />

      </div>

      <section className="bg-[#101827] border
        border-slate-800 rounded-xl p-5">

        <h2 className="text-lg font-semibold text-white mb-5">
          Latest Detected Threats
        </h2>

        <EventTable events={alerts.slice(0, 10)} />

      </section>

    </div>
  )
}
