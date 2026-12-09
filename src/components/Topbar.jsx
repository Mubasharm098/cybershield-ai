import { useState } from 'react'
import {
  Bell,
  CircleUserRound,
  Activity
} from 'lucide-react'

export default function Topbar() {
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <header className="sticky top-0 z-30 h-20
      bg-[#0d1424]/95 backdrop-blur-xl
      border-b border-slate-800
      flex items-center justify-between px-4 md:px-6">

      <div>
        <h2 className="text-sm md:text-lg font-semibold text-white">
          Security Operations Center
        </h2>

        <p className="hidden sm:block text-xs text-slate-500">
          Security monitoring workspace
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="hidden lg:flex items-center gap-2
          text-green-400 text-xs bg-green-500/10
          rounded-full px-3 py-2">

          <Activity size={15} />
          Demo System Online
        </div>

        <div className="relative">

          <button
            aria-label="Notifications"
            aria-expanded={showNotifications}
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative text-slate-400 hover:text-white"
          >
            <Bell size={22} />

            <span className="absolute -top-1 -right-1
              w-2 h-2 rounded-full bg-red-500" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-10
              w-64 bg-[#101827] border border-slate-700
              rounded-xl p-4 shadow-xl">

              <h3 className="font-semibold text-white mb-4">
                Notifications
              </h3>

              <p className="text-sm text-red-400">
                Critical demo alert detected
              </p>

              <p className="text-xs text-slate-500 mt-2">
                Multiple failed login attempts
              </p>
            </div>
          )}

        </div>

        <div className="flex items-center gap-2">

          <CircleUserRound size={30} className="text-cyan-400" />

          <div className="hidden md:block">
            <p className="text-sm text-white font-medium">
              SOC Analyst
            </p>
            <p className="text-xs text-slate-500">
              Level 1 · Demo
            </p>
          </div>

        </div>
      </div>
    </header>
  )
}
