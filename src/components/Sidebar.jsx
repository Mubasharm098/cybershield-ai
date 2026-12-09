import { NavLink } from 'react-router-dom'
import {
  ShieldCheck,
  LayoutDashboard,
  Activity,
  ShieldAlert,
  FileSearch,
  TriangleAlert,
  BrainCircuit,
  Network,
  FileChartColumn,
  Settings,
  ChevronLeft,
  ChevronRight,
  House
} from 'lucide-react'

const menuItems = [
  { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Live Monitoring', path: '/dashboard/monitoring', icon: Activity },
  { name: 'Threat Detection', path: '/dashboard/threats', icon: ShieldAlert },
  { name: 'Log Explorer', path: '/dashboard/logs', icon: FileSearch },
  { name: 'Incidents', path: '/dashboard/incidents', icon: TriangleAlert },
  { name: 'AI Assistant', path: '/dashboard/ai', icon: BrainCircuit },
  { name: 'Network', path: '/dashboard/network', icon: Network },
  { name: 'Reports', path: '/dashboard/reports', icon: FileChartColumn },
  { name: 'Settings', path: '/dashboard/settings', icon: Settings }
]

export default function Sidebar({ collapsed, setCollapsed }) {
  return (
    <aside
      className={`sticky top-0 h-screen shrink-0
        bg-[#0d1424] border-r border-slate-800
        flex flex-col transition-all duration-300
        ${collapsed ? 'w-18' : 'w-64'}`}
    >

      <div className="h-20 flex items-center gap-3
        px-5 border-b border-slate-800">

        <ShieldCheck size={30}
          className="text-cyan-400 shrink-0" />

        {!collapsed && (
          <h1 className="font-bold text-lg text-white">
            CyberShield
            <span className="text-cyan-400"> AI</span>
          </h1>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-6">

        {!collapsed && (
          <p className="text-xs text-slate-500
            tracking-widest px-3 mb-4">
            WORKSPACE
          </p>
        )}

        <nav className="space-y-2">

          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/dashboard'}
                title={item.name}
                aria-label={item.name}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3
                  rounded-lg text-sm transition
                  ${isActive
                    ? 'bg-cyan-500/10 text-cyan-400'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <Icon size={20} className="shrink-0" />
                {!collapsed && <span>{item.name}</span>}
              </NavLink>
            )
          })}

        </nav>
      </div>

      <div className="p-3 border-t border-slate-800">

        <NavLink to="/" title="Return Home"
          aria-label="Return Home"
          className="flex items-center gap-3 p-3
          text-slate-400 hover:text-white">

          <House size={20} className="shrink-0" />
          {!collapsed && <span>Return Home</span>}
        </NavLink>

        <button
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="w-full flex justify-center p-3
            rounded-lg bg-slate-800 text-slate-400"
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>

      </div>
    </aside>
  )
}
