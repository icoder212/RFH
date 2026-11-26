import { site } from '../config/site'

/**
 * Leave the site quickly and safely.
 * Uses location.replace so pressing "Back" won't return to this site.
 */
export function quickExit() {
  try {
    document.title = 'BBC Weather'
    document.body.style.visibility = 'hidden'
  } catch {
    /* ignore */
  }
  window.location.replace(site.quickExitUrl)
}

/** Press Shift three times within 2 seconds to leave (the same pattern GOV.UK uses). */
export function listenForQuickExitShortcut(): () => void {
  let presses: number[] = []
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Shift' || e.repeat) return
    const now = Date.now()
    presses = [...presses.filter((t) => now - t < 2000), now]
    if (presses.length >= 3) quickExit()
  }
  window.addEventListener('keydown', onKeyDown)
  return () => window.removeEventListener('keydown', onKeyDown)
}
