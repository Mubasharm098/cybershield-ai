import {
  Radar,
  BrainCircuit,
  FileSearch,
  ShieldAlert,
  Network,
  ChartNoAxesCombined
} from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: Radar,
    title: 'Live Security Monitoring',
    description: 'Monitor simulated security events and identify suspicious activities.'
  },
  {
    icon: BrainCircuit,
    title: 'AI Security Assistant',
    description: 'Analyze security alerts and receive investigation recommendations.'
  },
  {
    icon: FileSearch,
    title: 'Advanced Log Explorer',
    description: 'Search, filter and investigate security logs from multiple sources.'
  },
  {
    icon: ShieldAlert,
    title: 'Incident Management',
    description: 'Track, investigate, document and resolve security incidents.'
  },
  {
    icon: Network,
    title: 'Network Analytics',
    description: 'Visualize network activity and suspicious traffic patterns.'
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Security Reporting',
    description: 'Generate security reports and visualize operational metrics.'
  }
]

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 border-t
      border-slate-800">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">

          <p className="text-cyan-400 text-sm font-semibold
            tracking-widest uppercase">
            Platform Capabilities
          </p>

          <h2 className="text-4xl font-bold text-white mt-4">
            Everything You Need for Security Operations
          </h2>

          <p className="text-slate-400 mt-4">
            A unified platform for modern security analysts.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group bg-slate-900/50 border
                  border-slate-800 rounded-2xl p-7
                  hover:border-cyan-500/50 transition"
              >

                <div className="inline-flex p-3 rounded-xl
                  bg-cyan-500/10 text-cyan-400 mb-5">

                  <Icon size={28} />

                </div>

                <h3 className="text-xl font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="text-slate-400 mt-3 leading-relaxed">
                  {feature.description}
                </p>

              </motion.article>
            )
          })}

        </div>
      </div>
    </section>
  )
}
