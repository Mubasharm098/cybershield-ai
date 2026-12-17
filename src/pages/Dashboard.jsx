import StatCard from '../components/StatCard'
import ThreatChart from '../components/ThreatChart'
import ThreatDistribution from '../components/ThreatDistribution'
import EventTable from '../components/EventTable'
import { useSecurityStore } from '../store/securityStore'

export default function Dashboard() {

  // Global security state
  const totalEvents = useSecurityStore(
    (state) => state.totalEvents
  )

  const totalThreats = useSecurityStore(
    (state) => state.totalThreats
  )

  const criticalAlerts = useSecurityStore(
    (state) => state.criticalAlerts
  )

  const alerts = useSecurityStore(
    (state) => state.alerts
  )

  const events = useSecurityStore(
    (state) => state.events
  )

  const isMonitoring = useSecurityStore(
    (state) => state.isMonitoring
  )

  // Calculate alert statistics
  const resolved = alerts.filter(
    (alert) => alert.status === 'Resolved'
  ).length

  const openAlerts = alerts.filter(
    (alert) => alert.status === 'Open'
  ).length

  const investigatingAlerts = alerts.filter(
    (alert) => alert.status === 'Investigating'
  ).length

  const truePositives = alerts.filter(
    (alert) => alert.classification === 'True Positive'
  ).length

  const falsePositives = alerts.filter(
    (alert) => alert.classification === 'False Positive'
  ).length

  const resolutionRate = alerts.length > 0
    ? Math.round((resolved / alerts.length) * 100)
    : 0

  // Dashboard statistics cards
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
      change: 'Completed retained investigations',
      color: 'green',
      icon: 'check'
    }
  ]

  // Investigation statistics
  const investigationStats = [
    {
      title: 'Open Alerts',
      value: openAlerts,
      color: 'text-red-400'
    },
    {
      title: 'Investigating',
      value: investigatingAlerts,
      color: 'text-yellow-400'
    },
    {
      title: 'True Positives',
      value: truePositives,
      color: 'text-orange-400'
    },
    {
      title: 'False Positives',
      value: falsePositives,
      color: 'text-blue-400'
    },
    {
      title: 'Resolution Rate',
      value: `${resolutionRate}%`,
      color: 'text-green-400'
    }
  ]

  return (
    <div className="space-y-6">

      {/* Dashboard Header */}

      <div className="flex flex-wrap items-center
        justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold text-white">
             Security Operations Overview
          </h1>

          <p className="text-slate-400 mt-2 text-sm">
            Monitor security events, investigate threats
            and manage security incidents.
          </p>

        </div>

        <div className="flex flex-wrap items-center gap-3">

          <span className={`flex items-center gap-2
            text-sm px-4 py-2 rounded-lg border
            ${isMonitoring
              ? 'text-green-400 bg-green-500/10 border-green-500/20'
              : 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
            }`}>

            <span className={`w-2 h-2 rounded-full
              ${isMonitoring
                ? 'bg-green-400 animate-pulse'
                : 'bg-yellow-400'
              }`}
            />

            {isMonitoring
              ? 'Monitoring Active'
              : 'Monitoring Paused'}

          </span>

          <span className="text-xs text-cyan-400
            border border-cyan-500/20 bg-cyan-500/10
            px-4 py-2 rounded-lg">

            Simulation Environment

          </span>

        </div>

      </div>

      {/* Main Statistics Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2
        xl:grid-cols-4 gap-5">

        {securityStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}

      </div>

      {/* Investigation Statistics */}

      <section className="bg-[#101827] border
        border-slate-800 rounded-xl p-5">

        <h2 className="text-lg font-semibold text-white">
          Investigation Overview
        </h2>

        <p className="text-sm text-slate-500 mt-1 mb-5">
          Current status of retained security investigations.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3
          xl:grid-cols-5 gap-4">

          {investigationStats.map((stat) => (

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

      {/* Dynamic Security Analytics Information */}

      <div className="bg-cyan-500/5 border
        border-cyan-500/20 rounded-xl p-4">

        <h3 className="text-sm font-semibold text-cyan-400">
          Live Security Analytics
        </h3>

        <p className="text-xs text-slate-400 mt-2">

          Charts update automatically using retained
          simulated security events and alerts.
          The activity chart displays security event
          frequency, while the distribution chart
          shows detected threats by category.

        </p>

        <p className="text-xs text-slate-500 mt-2">

          Retained events: {events.length}/500
          {' | '}
          Retained alerts: {alerts.length}/200

        </p>

      </div>

      {/* Dynamic Security Charts */}

      <div className="grid grid-cols-1
        xl:grid-cols-3 gap-5">

        <div className="xl:col-span-2 min-w-0">

          <ThreatChart />

        </div>

        <div className="min-w-0">

          <ThreatDistribution />

        </div>

      </div>

      {/* Latest Detected Threats */}

      <section className="bg-[#101827] border
        border-slate-800 rounded-xl p-5">

        <div className="flex flex-wrap items-center
          justify-between gap-3 mb-5">

          <div>

            <h2 className="text-lg font-semibold text-white">
              Latest Detected Threats
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Most recently detected suspicious events.
            </p>

          </div>

          <span className="text-xs text-cyan-400">
            Showing {Math.min(alerts.length, 10)} alerts
          </span>

        </div>

        <EventTable events={alerts.slice(0, 10)} />

      </section>

      {/* Dashboard Footer */}

     <div className="text-center text-xs text-slate-500 py-4">

  <p>
    CyberShield AI — Security Operations Center
  </p>

  <p className="mt-2 text-cyan-400">
    Simulation Platform | Version 1.1.0
  </p>

</div>

    </div>
  )
}
