import {
  Clock,
  ArrowUpRight,
  FilePlus,
  RefreshCw
} from 'lucide-react'

const actionIcons = {
  'Incident Created': FilePlus,
  'Incident Updated': RefreshCw,
  'Incident Escalated': ArrowUpRight
}

export default function IncidentTimeline({ timeline }) {
  return (
    <section className="bg-[#101827] border
      border-slate-800 rounded-xl p-5">

      <div className="flex items-center gap-2 mb-6">

        <Clock size={20} className="text-cyan-400" />

        <h2 className="text-lg font-semibold text-white">
          Incident Timeline
        </h2>

      </div>

      <div className="border-l border-slate-700 ml-3">

        {timeline.map(entry => {
          const Icon = actionIcons[entry.action] || Clock

          return (
            <div key={entry.id}
              className="relative pl-8 pb-7 last:pb-0">

              <div className="absolute -left-3 top-0
                bg-[#080d19] border border-cyan-500/30
                rounded-full p-1.5">

                <Icon size={12} className="text-cyan-400" />

              </div>

              <h3 className="text-sm font-semibold text-white">
                {entry.action}
              </h3>

              <p className="text-xs text-slate-500 mt-1">
                {new Date(entry.timestamp).toLocaleString()}
              </p>

              <p className="text-sm text-slate-400 mt-2">
                {entry.description}
              </p>

            </div>
          )
        })}

      </div>

    </section>
  )
}
