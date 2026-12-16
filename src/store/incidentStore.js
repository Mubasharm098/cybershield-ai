import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import {
  getPriority,
  createTimelineEntry,
  incidentStatuses,
  incidentPriorities,
  analystTeams
} from '../utils/incidentUtils'

export const useIncidentStore = create(
  persist(
    (set, get) => ({
      incidents: [],
      nextIncidentNumber: 1,

      createIncident: (alert) => {
        const state = get()

        const existing = state.incidents.find(
          incident => incident.alertId === alert.id
        )

        if (existing) return existing.id

        const id = `INC-${String(
          state.nextIncidentNumber
        ).padStart(4, '0')}`

        const timestamp = new Date().toISOString()

        const incident = {
          id,
          alertId: alert.id,

          title: alert.alertTitle || alert.type,
          description: alert.analysis || alert.message,

          sourceIP: alert.sourceIP,
          username: alert.username,
          source: alert.source,
          category: alert.category,
          severity: alert.severity,
          riskScore: alert.riskScore,

          priority: getPriority(alert.severity),
          status: 'Open',
          assignedTo: 'SOC L1',

          notes: alert.notes || '',
          resolution: '',

          createdAt: timestamp,
          updatedAt: timestamp,
          resolvedAt: null,
          closedAt: null,

          timeline: [
            createTimelineEntry(
              'Incident Created',
              'Incident created from a detected security alert.'
            )
          ],

          simulated: true
        }

        set({
          incidents: [incident, ...state.incidents],

          nextIncidentNumber:
            state.nextIncidentNumber + 1
        })

        return id
      },

      updateIncident: (id, updates) => {
        const incident = get().incidents.find(
          item => item.id === id
        )

        if (!incident) return false

        const status = updates.status ?? incident.status
        const priority = updates.priority ?? incident.priority
        const assignedTo =
          updates.assignedTo ?? incident.assignedTo

        const notes = updates.notes ?? incident.notes
        const resolution =
          updates.resolution ?? incident.resolution

        if (
          !incidentStatuses.includes(status) ||
          !incidentPriorities.includes(priority) ||
          !analystTeams.includes(assignedTo)
        ) return false

        if (incident.status === 'Closed') return false

        if (
          ['Resolved', 'Closed'].includes(status) &&
          !resolution.trim()
        ) return false

        if (
          status === 'Closed' &&
          incident.status !== 'Resolved'
        ) return false

        const timestamp = new Date().toISOString()

        const changes = []

        if (status !== incident.status) {
          changes.push(
            `Status: ${incident.status} → ${status}`
          )
        }

        if (priority !== incident.priority) {
          changes.push(
            `Priority: ${incident.priority} → ${priority}`
          )
        }

        if (assignedTo !== incident.assignedTo) {
          changes.push(
            `Assigned to: ${assignedTo}`
          )
        }

        if (notes !== incident.notes) {
          changes.push('Investigation notes updated')
        }

        if (resolution !== incident.resolution) {
          changes.push('Resolution details updated')
        }

        if (!changes.length) return true

        set(state => ({
          incidents: state.incidents.map(item =>
            item.id === id
              ? {
                  ...item,
                  status,
                  priority,
                  assignedTo,
                  notes,
                  resolution,

                  updatedAt: timestamp,

                  resolvedAt:
                    ['Resolved', 'Closed'].includes(status)
                      ? item.resolvedAt || timestamp
                      : null,

                  closedAt:
                    status === 'Closed' ? timestamp : null,

                  timeline: [
                    ...item.timeline,

                    createTimelineEntry(
                      'Incident Updated',
                      changes.join(' | ')
                    )
                  ]
                }
              : item
          )
        }))

        return true
      },

      escalateIncident: (id) => {
        const incident = get().incidents.find(
          item => item.id === id
        )

        if (
          !incident ||
          ['Resolved', 'Closed'].includes(incident.status)
        ) return false

        const escalationMap = {
          'SOC L1': 'SOC L2',
          'SOC L2': 'SOC L3',
          'SOC L3': 'Incident Response Team'
        }

        const nextTeam = escalationMap[incident.assignedTo]

        if (!nextTeam) return false

        const timestamp = new Date().toISOString()

        set(state => ({
          incidents: state.incidents.map(item =>
            item.id === id
              ? {
                  ...item,
                  assignedTo: nextTeam,
                  status: 'Investigating',
                  updatedAt: timestamp,

                  timeline: [
                    ...item.timeline,

                    createTimelineEntry(
                      'Incident Escalated',
                      `Escalated from ${item.assignedTo} to ${nextTeam}`
                    )
                  ]
                }
              : item
          )
        }))

        return true
      }
    }),

    {
      name: 'cybershield-incident-storage',

      partialize: state => ({
        incidents: state.incidents,
        nextIncidentNumber: state.nextIncidentNumber
      })
    }
  )
)
