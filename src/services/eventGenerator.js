const eventTemplates = [
  {
    type: 'Successful Login',
    category: 'Authentication',
    source: 'Windows',
    eventCode: 4624,
    severity: 'Info',
    message: 'User authenticated successfully.'
  },
  {
    type: 'Failed Login',
    category: 'Authentication',
    source: 'Windows',
    eventCode: 4625,
    severity: 'Low',
    message: 'Invalid authentication credentials.'
  },
  {
    type: 'Suspicious PowerShell',
    category: 'Execution',
    source: 'Windows',
    eventCode: 4104,
    severity: 'Medium',
    message: 'Potentially suspicious script activity.'
  },
  {
    type: 'SSH Authentication Failure',
    category: 'Authentication',
    source: 'Linux',
    eventCode: null,
    severity: 'Low',
    message: 'SSH authentication attempt failed.'
  },
  {
    type: 'Malware Detected',
    category: 'Malware',
    source: 'Endpoint',
    eventCode: null,
    severity: 'Critical',
    message: 'Endpoint protection detected a suspicious file.'
  },
  {
    type: 'Firewall Connection Blocked',
    category: 'Network',
    source: 'Firewall',
    eventCode: null,
    severity: 'Low',
    message: 'Connection blocked by firewall policy.'
  },
  {
    type: 'Unusual Network Traffic',
    category: 'Network',
    source: 'Firewall',
    eventCode: null,
    severity: 'Medium',
    message: 'Unusual network traffic pattern detected.'
  },
  {
    type: 'Privilege Escalation',
    category: 'Access Control',
    source: 'Endpoint',
    eventCode: null,
    severity: 'High',
    message: 'Potential unauthorized privilege change.'
  }
]

const sourceIPs = [
  '192.0.2.15',
  '192.0.2.20',
  '198.51.100.22',
  '198.51.100.80',
  '203.0.113.10'
]

const users = [
  'admin',
  'analyst',
  'employee01',
  'employee02',
  'guest'
]

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)]
}

export function generateSecurityEvent() {
  const template = randomItem(eventTemplates)

  return {
    ...template,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    sourceIP: randomItem(sourceIPs),
    username: randomItem(users),
    destination: 'WORKSTATION-01',
    simulated: true
  }
}
