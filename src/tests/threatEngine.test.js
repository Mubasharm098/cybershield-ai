import { describe, it, expect } from 'vitest'
import { analyzeEvent } from '../services/threatEngine'

describe('Threat Detection Engine', () => {

  const createEvent = (overrides = {}) => ({
    id: 'EVENT-001',
    type: 'Failed Login',
    eventCode: 4625,
    severity: 'Low',
    sourceIp: '192.168.1.100',
    username: 'admin',
    timestamp: new Date().toISOString(),
    ...overrides
  })

  it('should detect repeated failed login attempts', () => {

    const now = Date.now()

    const event = createEvent({
      id: 'CURRENT-EVENT',
      timestamp: new Date(now).toISOString()
    })

    const previousEvents = Array.from(
      { length: 4 },
      (_, index) => createEvent({
        id: `FAILED-${index}`,
        timestamp: new Date(
          now - (index + 1) * 1000
        ).toISOString()
      })
    )

    const result = analyzeEvent(event, previousEvents)

    expect(result.severity).toBe('High')
    expect(result.suspicious).toBe(true)
    expect(result.riskScore).toBe(75)
  })

})