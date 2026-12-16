import { describe, it, expect } from 'vitest'

import {
  getPriority,
  getIncidentDuration,
  createTimelineEntry
} from '../utils/incidentUtils'

describe('Incident Management Utilities', () => {

  it('should assign P1 to critical incidents', () => {
    expect(getPriority('Critical')).toBe('P1')
  })

  it('should assign P2 to high severity incidents', () => {
    expect(getPriority('High')).toBe('P2')
  })

  it('should assign P3 to medium severity incidents', () => {
    expect(getPriority('Medium')).toBe('P3')
  })

  it('should assign P4 to low severity incidents', () => {
    expect(getPriority('Low')).toBe('P4')
  })

  it('should assign P4 to informational incidents', () => {
    expect(getPriority('Info')).toBe('P4')
  })

  it('should identify unresolved incidents', () => {

    const incident = {
      createdAt: new Date().toISOString(),
      resolvedAt: null
    }

    expect(
      getIncidentDuration(incident)
    ).toBe('Not resolved')

  })

  it('should create an incident timeline entry', () => {

    const entry = createTimelineEntry(
      'Incident Created',
      'Simulated security incident'
    )

    expect(entry.id).toBeTruthy()

    expect(entry.timestamp).toBeTruthy()

    expect(entry.action).toBe('Incident Created')

    expect(entry.description).toBe(
      'Simulated security incident'
    )

  })

})