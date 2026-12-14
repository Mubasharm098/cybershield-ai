const categoryColors = {
  Authentication: '#ef4444',
  Execution: '#f59e0b',
  Malware: '#a855f7',
  Network: '#06b6d4',
  'Access Control': '#3b82f6'
}

export function getThreatActivity(events) {
  const buckets = new Map()

  events.forEach(event => {
    const minute = event.timestamp.slice(0, 16)

    if (!buckets.has(minute)) {
      buckets.set(minute, {
        time: minute,
        events: 0,
        threats: 0
      })
    }

    const bucket = buckets.get(minute)

    bucket.events += 1

    if (event.suspicious) {
      bucket.threats += 1
    }
  })

  return [...buckets.values()]
    .sort((a, b) => a.time.localeCompare(b.time))
    .slice(-15)
    .map(bucket => ({
      ...bucket,
      time: bucket.time.slice(11, 16)
    }))
}

export function getThreatDistribution(alerts) {
  const categories = {}

  alerts.forEach(alert => {
    const category = alert.category || 'Other'

    categories[category] = (categories[category] || 0) + 1
  })

  return Object.entries(categories).map(([name, value]) => ({
    name,
    value,
    percentage: Math.round((value / alerts.length) * 100),
    color: categoryColors[name] || '#64748b'
  }))
}
