import { Link } from 'react-router-dom'

export default function Login() {
  return (
    <div className="min-h-screen flex flex-col
      items-center justify-center gap-5">

      <h1 className="text-4xl font-bold text-white">
        Analyst Login
      </h1>

      <p className="text-slate-400">
        Authentication module coming soon
      </p>

      <Link to="/" className="text-cyan-400">
        Return to Home
      </Link>

    </div>
  )
}
