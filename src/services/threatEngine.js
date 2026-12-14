const riskScores = {
  Info: 0,
  Low: 25,
  Medium: 50,
  High: 75,
  Critical: 95
}

export function analyzeEvent(event, previousEvents) {
  let severity = event.severity
  let reason = event.message
  let title = event.type

  const isFailedLogin = (item) =>
    item.type === 'Failed Login' ||
    item.type === 'SSH Authentication Failure'

  if (isFailedLogin(event)) {
    const currentTime = new Date(event.timestamp).getTime()

    const recentFailures = previousEvents.filter((item) => {
      const difference =
        currentTime - new Date(item.timestamp).getTime()

      return (
        item.sourceIP === event.sourceIP &&
        item.username === event.username &&
        isFailedLogin(item) &&
        difference >= 0 &&
        difference <= 60000
      )
    })

    if (recentFailures.length + 1 >= 5) {
      severity = 'High'
      title = 'Potential Brute Force Attempt'
      reason = 'Five or more failed logins detected within 60 seconds.'
    }
  }

  if (event.type === 'Malware Detected') {
    severity = 'Critical'
    reason = 'Endpoint security reported potential malware.'
  }

  if (event.type === 'Privilege Escalation') {
    severity = 'High'
    reason = 'Potential unauthorized privilege escalation detected.'
  }

  return {
    ...event,
    alertTitle: title,
    severity,
    riskScore: riskScores[severity],
    analysis: reason,
    suspicious: ['Medium', 'High', 'Critical'].includes(severity),
    status: 'Open'
  }
}
