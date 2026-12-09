import {
  Activity,
  ShieldAlert,
  TriangleAlert,
  CheckCircle
} from 'lucide-react'

const icons = {
  activity: Activity,
  shield: ShieldAlert,
  alert: TriangleAlert,
  check: CheckCircle
}

const colors = {
  cyan: 'text-cyan-400 bg-cyan-500/10',
  red: 'text-red-400 bg-red-500/10',
  amber: 'text-amber-400 bg-amber-500/10',
  green: 'text-green-400 bg-green-500/10'
}

export default function StatCard({ title, value, change, color, icon }) {
  const Icon = icons[icon]

  return (
    <article className="bg-[#101827] border border-slate-800
      rounded-xl p-5 hover:border-slate-600 transition">

      <div className="flex items-center justify-between gap-2">

        <p className="text-sm text-slate-400">
          {title}
        </p>

        <div className={`p-3 rounded-lg ${colors[color]}`}>
          <Icon size={22} />
        </div>

      </div>

      <h2 className="text-3xl font-bold text-white mt-4">
        {value}
      </h2>

      <p className="text-xs text-slate-400 mt-3">
        {change}
      </p>

    </article>
  )
}
