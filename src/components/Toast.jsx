import { useEffect } from 'react'
import { useTeam } from '../context/TeamContext.jsx'

// Notification affichée quelques secondes après un ajout ou un retrait
function Toast() {
  const { toast, closeToast } = useTeam()

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(closeToast, 2500)
    return () => clearTimeout(timer)
  }, [toast, closeToast])

  if (!toast) return null

  return (
    <div className={`toast ${toast.type}`} role="status">
      {toast.text}
    </div>
  )
}

export default Toast
