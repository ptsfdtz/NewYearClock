export function nextNewYear(now: Date) {
  return new Date(now.getFullYear() + 1, 0, 1).getTime()
}

export function countdownAt(target: number, now: number) {
  const remaining = Math.max(0, target - now)
  // At 23:59:59.999 there is still one second on the display.
  const seconds = Math.ceil(remaining / 1000)
  return {
    finished: remaining === 0,
    // Align each update with the next wall-clock boundary, even after throttling.
    delay: remaining % 1000 || 1000,
    day: Math.floor(seconds / 86400),
    hour: Math.floor((seconds / 3600) % 24),
    minute: Math.floor((seconds / 60) % 60),
    second: seconds % 60,
  }
}
