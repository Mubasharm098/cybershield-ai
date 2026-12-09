export const securityStats = [
  {
    title: 'Total Events',
    value: '24,582',
    change: '+12.5%',
    color: 'cyan',
    icon: 'activity'
  },
  {
    title: 'Critical Alerts',
    value: '12',
    change: 'Requires attention',
    color: 'red',
    icon: 'shield'
  },
  {
    title: 'Active Incidents',
    value: '8',
    change: 'Under investigation',
    color: 'amber',
    icon: 'alert'
  },
  {
    title: 'Resolved Incidents',
    value: '156',
    change: '+8.2%',
    color: 'green',
    icon: 'check'
  }
]

export const threatActivity = [
  { time: '00:00', events: 120, threats: 20 },
  { time: '03:00', events: 180, threats: 35 },
  { time: '06:00', events: 150, threats: 25 },
  { time: '09:00', events: 280, threats: 65 },
  { time: '12:00', events: 220, threats: 40 },
  { time: '15:00', events: 350, threats: 85 },
  { time: '18:00', events: 290, threats: 55 },
  { time: '21:00', events: 380, threats: 90 }
]

export const threatDistribution = [
  { name: 'Brute Force', value: 35, color: '#ef4444' },
  { name: 'Malware', value: 25, color: '#f59e0b' },
  { name: 'Phishing', value: 20, color: '#06b6d4' },
  { name: 'Anomaly', value: 12, color: '#8b5cf6' },
  { name: 'Others', value: 8, color: '#22c55e' }
]

export const securityAlerts = [
  {
    id: 'ALT-001',
    title: 'Multiple failed login attempts',
    source: '192.0.2.15',
    severity: 'Critical',
    status: 'Open',
    time: '10:45 AM'
  },
  {
    id: 'ALT-002',
    title: 'Suspicious authentication',
    source: '198.51.100.22',
    severity: 'High',
    status: 'Investigating',
    time: '10:32 AM'
  },
  {
    id: 'ALT-003',
    title: 'Unusual network traffic',
    source: '203.0.113.10',
    severity: 'Medium',
    status: 'Open',
    time: '10:18 AM'
  },
  {
    id: 'ALT-004',
    title: 'File integrity change',
    source: '192.0.2.40',
    severity: 'Low',
    status: 'Resolved',
    time: '09:56 AM'
  },
  {
    id: 'ALT-005',
    title: 'Potential malware detection',
    source: '198.51.100.80',
    severity: 'Critical',
    status: 'Investigating',
    time: '09:42 AM'
  }
]
