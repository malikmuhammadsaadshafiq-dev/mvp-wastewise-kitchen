'use client'

import { useEffect } from 'react'
import { CheckCircle } from 'lucide-react'

export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-4 right-4 z-50 toast-enter">
      <div className="glass-card px-6 py-4 flex items-center gap-3 border-emerald-500/40 bg-emerald-950/80">
        <CheckCircle className="w-5 h-5 text-emerald-400" />
        <p className="text-white font-medium">{message}</p>
      </div>
    </div>
  )
}