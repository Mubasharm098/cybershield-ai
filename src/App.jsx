import { ShieldCheck, Activity } from 'lucide-react'

function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#080d19]">
      <div className="text-center px-6">

        <ShieldCheck
          size={80}
          className="mx-auto mb-6 text-cyan-400"
        />

        <h1 className="text-5xl font-bold text-white">
          CyberShield
          <span className="text-cyan-400"> AI</span>
        </h1>

        <p className="mt-4 text-slate-400">
          AI-Powered Security Monitoring System
        </p>

        <div className="mt-8 inline-flex items-center gap-2
          rounded-full border border-green-500/30
          bg-green-500/10 px-5 py-2 text-green-400">

          <Activity size={18} />
          Development Environment Ready

        </div>

      </div>
    </main>
  )
}

export default App
