export const incidentStatuses = [
  'Open',
  'Investigating',
  'Contained',
  'Resolved',
  'Closed'
]

export const incidentPriorities = [
  'P1', 'P2', 'P3', 'P4'
]

export const analystTeams = [
  'SOC L1',
  'SOC L2',
  'SOC L3',
  'Incident Response Team'
]

export function getPriority(severity) {
  const priorities = {
    Critical: 'P1',
    High: 'P2',
    Medium: 'P3',
    Low: 'P4',
    Info: 'P4'
  }

  return priorities[severity] || 'P4'
}

export function createTimelineEntry(action, description) {
  return {
    id: crypto.randomUUID(),
    action,
    description,
    timestamp: new Date().toISOString()
  }
}

export function getIncidentDuration(incident) {
  if (!incident.resolvedAt) return 'Not resolved'

  const start = Date.parse(incident.createdAt)
  const end = Date.parse(incident.resolvedAt)

  const minutes = Math.max(
    0,
    Math.floor((end - start) / 60000)
  )

  const hours = Math.floor(minutes / 60)

  return `${hours}h ${minutes % 60}m`
}