import { useState } from 'react'
import { ShieldCheck, Menu, X, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800
      bg-[#080d19]/90 backdrop-blur-xl">

      <div className="max-w-7xl mx-auto px-6 h-20 flex
        items-center justify-between">

        <Link to="/" className="flex items-center gap-3">
          <ShieldCheck size={34} className="text-cyan-400" />

          <span className="text-xl font-bold text-white">
            CyberShield<span className="text-cyan-400"> AI</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8
          text-sm text-slate-400">

          <Link to="/" className="hover:text-cyan-400">
            Home
          </Link>

          <a href="#features" className="hover:text-cyan-400">
            Features
          </a>

          <a href="#about" className="hover:text-cyan-400">
            About
          </a>
        </div>

        <div className="hidden md:flex items-center gap-5">
          <Link to="/login" className="text-slate-300">
            Sign In
          </Link>

          <Link to="/dashboard"
            className="flex items-center gap-2 bg-cyan-400
            text-slate-950 px-5 py-3 rounded-lg font-semibold
            hover:bg-cyan-300 transition">

            Launch Dashboard
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <button
          className="md:hidden text-white"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-5
          px-6 py-6 border-t border-slate-800">

          <Link to="/" onClick={() => setOpen(false)}>
            Home
          </Link>

          <a href="#features" onClick={() => setOpen(false)}>
            Features
          </a>

          <a href="#about" onClick={() => setOpen(false)}>
            About
          </a>

          <Link to="/login" onClick={() => setOpen(false)}>
            Sign In
          </Link>

          <Link to="/dashboard" onClick={() => setOpen(false)}
            className="text-cyan-400">
            Launch Dashboard
          </Link>
        </div>
      )}
    </nav>
  )
}
