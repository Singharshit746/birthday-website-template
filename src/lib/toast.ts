const TOAST_CLASS =
  'fixed left-1/2 top-1/2 z-[90] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white/95 px-6 py-4 text-center font-display text-xl text-pink-600 shadow-2xl'

export function showToast(message: string, durationMs = 2500): void {
  const el = document.createElement('div')
  el.className = TOAST_CLASS
  el.textContent = message
  document.body.appendChild(el)
  window.setTimeout(() => el.remove(), durationMs)
}
