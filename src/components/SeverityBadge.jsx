const severityStyles = {
  Critical: 'bg-red-500/10 text-red-400 border-red-500/20',
  High: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Low: 'bg-green-500/10 text-green-400 border-green-500/20',
  Info: 'bg-blue-500/10 text-blue-400 border-blue-500/20'
}

export default function SeverityBadge({ severity }) {
  return (
    <span className={`inline-flex px-3 py-1 rounded-full
      border text-xs font-medium
      ${severityStyles[severity] || severityStyles.Info}`}>

      {severity}

    </span>
  )
}
