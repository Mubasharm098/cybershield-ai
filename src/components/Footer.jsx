import { ShieldCheck } from 'lucide-react'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer id="about" className="border-t border-slate-800
      px-6 py-12">

      <div className="max-w-7xl mx-auto flex flex-col
        md:flex-row justify-between gap-8">

        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-cyan-400" />

            <h2 className="text-xl font-bold text-white">
              CyberShield AI
            </h2>
          </div>

          <p className="text-slate-400 mt-4 max-w-md">
            An educational AI-assisted security monitoring
            platform built using React and modern DevSecOps
            practices.
          </p>
        </div>

        <div className="text-sm text-slate-500">
          <p>Advanced Front-End Development Project</p>

          <p className="mt-2">
            © {currentYear} CyberShield AI
          </p>
        </div>

      </div>
    </footer>
  )
}