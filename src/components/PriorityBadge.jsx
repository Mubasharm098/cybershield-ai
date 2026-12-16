const priorityStyles = {
  P1: 'text-red-400 bg-red-500/10 border-red-500/20',
  P2: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  P3: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  P4: 'text-green-400 bg-green-500/10 border-green-500/20'
}

export default function PriorityBadge({ priority }) {
  return (
    <span className={`inline-flex rounded-full
      border px-3 py-1 text-xs font-semibold
      ${priorityStyles[priority] || priorityStyles.P4}`}>

      {priority}

    </span>
  )
}