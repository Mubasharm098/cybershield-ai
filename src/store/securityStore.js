import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { generateSecurityEvent } from '../services/eventGenerator'
import { analyzeEvent } from '../services/threatEngine'

export const useSecurityStore = create(
  persist(
    (set) => ({
      events: [],
      alerts: [],
      isMonitoring: true,

      totalEvents: 0,
      totalThreats: 0,
      criticalAlerts: 0,

      startMonitoring: () => set({ isMonitoring: true }),

      pauseMonitoring: () => set({ isMonitoring: false }),

      generateEvent: () => {
        const rawEvent = generateSecurityEvent()

        set((state) => {
          if (!state.isMonitoring) return state

          const event = analyzeEvent(rawEvent, state.events)

          const alert = {
            ...event,
            classification: 'Unclassified',
            notes: '',
            updatedAt: null
          }

          return {
            events: [event, ...state.events].slice(0, 500),

            alerts: event.suspicious
              ? [alert, ...state.alerts].slice(0, 200)
              : state.alerts,

            totalEvents: state.totalEvents + 1,

            totalThreats: state.totalThreats +
              (event.suspicious ? 1 : 0),

            criticalAlerts: state.criticalAlerts +
              (event.severity === 'Critical' ? 1 : 0)
          }
        })
      },

      updateAlertStatus: (id, status) => {
        const updatedAt = new Date().toISOString()

        set((state) => ({
          alerts: state.alerts.map((alert) =>
            alert.id === id
              ? { ...alert, status, updatedAt }
              : alert
          )
        }))
      },

      updateInvestigation: (id, investigation) => {
        const updatedAt = new Date().toISOString()

        set((state) => ({
          alerts: state.alerts.map((alert) =>
            alert.id === id
              ? {
                  ...alert,
                  status: investigation.status,
                  classification: investigation.classification,
                  notes: investigation.notes,
                  updatedAt
                }
              : alert
          )
        }))
      },

      clearEvents: () => set({
        events: [],
        alerts: [],
        totalEvents: 0,
        totalThreats: 0,
        criticalAlerts: 0
      })
    }),

    {
      name: 'cybershield-security-storage',

      partialize: (state) => ({
        events: state.events,
        alerts: state.alerts,
        totalEvents: state.totalEvents,
        totalThreats: state.totalThreats,
        criticalAlerts: state.criticalAlerts,
        isMonitoring: state.isMonitoring
      })
    }
  )
)
