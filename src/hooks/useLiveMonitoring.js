import { useEffect } from 'react'
import { useSecurityStore } from '../store/securityStore'

export default function useLiveMonitoring() {
  const isMonitoring = useSecurityStore(
    (state) => state.isMonitoring
  )

  const generateEvent = useSecurityStore(
    (state) => state.generateEvent
  )

  useEffect(() => {
    if (!isMonitoring) return

    const interval = setInterval(() => {
      generateEvent()
    }, 3000)

    return () => clearInterval(interval)

  }, [isMonitoring, generateEvent])
}
