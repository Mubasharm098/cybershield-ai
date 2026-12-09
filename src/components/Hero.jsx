import { motion } from 'framer-motion'
import {
  ShieldCheck,
  ArrowRight,
  Activity,
  Radar,
  LockKeyhole
} from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="cyber-grid relative overflow-hidden">

      <div className="absolute top-20 right-0 w-96 h-96
        bg-cyan-500/10 blur-[120px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 py-28
        grid lg:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >

          <div className="inline-flex items-center gap-2
            border border-cyan-500/30 bg-cyan-500/10
            rounded-full px-4 py-2 text-sm text-cyan-400 mb-7">

            <Activity size={16} />
            Next Generation Security Monitoring
          </div>

          <h1 className="text-5xl md:text-7xl font-bold
            leading-tight tracking-tight text-white">

            Intelligent Security.
           <span className="block text-transparent bg-clip-text
            bg-linear-to-r from-cyan-400 to-blue-500">
                  Smarter Defense.
                </span>
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed
            mt-6 max-w-xl">

            Monitor security events, investigate suspicious
            activities, and manage incidents with an intelligent
            AI-assisted security operations platform.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">

            <Link to="/dashboard"
              className="flex items-center gap-3 bg-cyan-400
              text-slate-950 font-bold px-6 py-4 rounded-xl
              hover:bg-cyan-300 transition">

              Launch Dashboard
              <ArrowRight size={20} />
            </Link>

            <a href="#features"
              className="border border-slate-700 px-6 py-4
              rounded-xl hover:border-cyan-400 transition">

              Explore Features
            </a>
          </div>

          <div className="flex flex-wrap gap-6 mt-10
            text-sm text-slate-400">

            <span className="flex items-center gap-2">
              <Radar size={18} className="text-cyan-400" />
              Threat Monitoring
            </span>

            <span className="flex items-center gap-2">
              <LockKeyhole size={18} className="text-cyan-400" />
              AI-Assisted Analysis
            </span>
          </div>
        </motion.div>

       <motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8 }}
  className="relative flex justify-center items-center min-h-95"

  >

          <div className="absolute w-72 h-72 border
            border-cyan-500/20 rounded-full" />

          <div className="absolute w-80 h-80 border
            border-dashed border-cyan-500/20 rounded-full" />

          <div className="absolute w-60 h-60 bg-cyan-500/10
            blur-3xl rounded-full" />

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative"
          >
            <ShieldCheck
              size={180}
              strokeWidth={0.8}
              className="text-cyan-400 drop-shadow-[0_0_30px_rgba(34,211,238,0.5)]"
            />
          </motion.div>

          <div className="absolute top-4 right-0
            bg-slate-900/90 border border-slate-700
            rounded-xl p-4">

            <p className="text-xs text-slate-400">
              Demo Environment
            </p>

            <p className="text-green-400 font-semibold mt-1">
              ● System Ready
            </p>
          </div>

          <div className="absolute bottom-4 left-0
            bg-slate-900/90 border border-slate-700
            rounded-xl p-4">

            <p className="text-xs text-slate-400">
              Analysis Engine
            </p>

            <p className="text-cyan-400 font-semibold mt-1">
              SOC Prototype
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  )
}
