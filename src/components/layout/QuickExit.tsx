import { useEffect } from 'react'
import { LogOut } from 'lucide-react'
import { listenForQuickExitShortcut, quickExit } from '../../lib/quickExit'

/**
 * A "Leave this site" button that is always on screen.
 * Important for anyone who may be at risk if someone sees what they are looking at.
 */
export function QuickExit() {
  useEffect(() => listenForQuickExitShortcut(), [])

  return (
    <div className="group fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={quickExit}
        className="flex items-center gap-2 rounded-full bg-clay-700 py-3 pl-4 pr-5 font-extrabold text-white shadow-lift ring-4 ring-white/70 transition hover:bg-clay-800"
        aria-describedby="quick-exit-hint"
      >
        <LogOut aria-hidden className="h-5 w-5" />
        <span>Leave this site</span>
      </button>
      <p
        id="quick-exit-hint"
        className="pointer-events-none absolute bottom-full right-0 mb-2 hidden w-56 rounded-xl bg-ink px-3 py-2 text-xs text-white opacity-0 shadow-lift transition group-focus-within:opacity-100 group-hover:opacity-100 sm:block"
      >
        Opens the BBC Weather page. Shortcut: press <kbd className="font-bold">Shift</kbd> 3 times.
      </p>
    </div>
  )
}
