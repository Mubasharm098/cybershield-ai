import { create } from 'zustand'
import { generateSecurityEvent } from '../services/eventGenerator'
import { analyzeEvent } from '../services/threatEngine'

export const useSecurityStore = create((set) => ({
  events: [],
  alerts: [],
  isMonitoring: true,

  totalEvents: 0,
  totalThreats: 0,
  criticalAlerts: 0,

  startMonitoring: () => {
    set({ isMonitoring: true })
  },

  pauseMonitoring: () => {
    set({ isMonitoring: false })
  },

  generateEvent: () => {
    const rawEvent = generateSecurityEvent()

    set((state) => {
      const event = analyzeEvent(rawEvent, state.events)

      return {
        events: [event, ...state.events].slice(0, 500),

        alerts: event.suspicious
          ? [event, ...state.alerts].slice(0, 200)
          : state.alerts,

        totalEvents: state.totalEvents + 1,

        totalThreats:
          state.totalThreats + (event.suspicious ? 1 : 0),

        criticalAlerts:
          state.criticalAlerts +
          (event.severity === 'Critical' ? 1 : 0)
      }
    })
  },

  updateAlertStatus: (id, status) => {
    set((state) => ({
      alerts: state.alerts.map((alert) =>
        alert.id === id ? { ...alert, status } : alert
      )
    }))
  },

  clearEvents: () => {
    set({
      events: [],
      alerts: [],
      totalEvents: 0,
      totalThreats: 0,
      criticalAlerts: 0
    })
  }
}))
