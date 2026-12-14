import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import useLiveMonitoring from '../hooks/useLiveMonitoring'

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(
    () => window.innerWidth < 768
  )

  useLiveMonitoring()

  return (
    <div className="min-h-screen flex bg-[#080d19]">

      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      <div className="flex-1 min-w-0">

        <Topbar />

        <main className="p-4 md:p-6">
          <Outlet />
        </main>

      </div>

    </div>
  )
}
