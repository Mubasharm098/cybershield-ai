import { lazy, Suspense } from 'react'
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Landing from './pages/Landing'

const Login = lazy(() => import('./pages/Login'))

const Dashboard = lazy(() => import('./pages/Dashboard'))

const DashboardLayout = lazy(
  () => import('./layouts/DashboardLayout')
)

const LiveMonitoring = lazy(
  () => import('./pages/LiveMonitoring')
)

const ThreatDetection = lazy(
  () => import('./pages/ThreatDetection')
)

const LogExplorer = lazy(
  () => import('./pages/LogExplorer')
)

const Incidents = lazy(
  () => import('./pages/Incidents')
)

const AIAssistant = lazy(
  () => import('./pages/AIAssistant')
)

const Network = lazy(
  () => import('./pages/Network')
)

const Reports = lazy(
  () => import('./pages/Reports')
)

const Settings = lazy(
  () => import('./pages/Settings')
)

function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col
      items-center justify-center gap-5 bg-[#080d19]">

      <div className="w-12 h-12 rounded-full
        border-4 border-slate-800 border-t-cyan-400
        animate-spin" />

      <h2 className="text-xl font-bold text-white">
        CyberShield
        <span className="text-cyan-400"> AI</span>
      </h2>

      <p className="text-sm text-slate-400">
        Loading security workspace...
      </p>

    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>

      <Suspense fallback={<LoadingScreen />}>

        <Routes>

          <Route path="/" element={<Landing />} />

          <Route path="/login" element={<Login />} />

          <Route path="/dashboard" element={<DashboardLayout />}>

            <Route index element={<Dashboard />} />

            <Route path="monitoring" element={<LiveMonitoring />} />

            <Route path="threats" element={<ThreatDetection />} />

            <Route path="logs" element={<LogExplorer />} />

            <Route path="incidents" element={<Incidents />} />

            <Route path="ai" element={<AIAssistant />} />

            <Route path="network" element={<Network />} />

            <Route path="reports" element={<Reports />} />

            <Route path="settings" element={<Settings />} />

          </Route>

        </Routes>

      </Suspense>

    </BrowserRouter>
  )
}
