const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// How long a job has run, counting its first month: "1 yr 3 mos so far", or "Since Jul 2026" before it starts.
export function since(year, month, now = new Date()) {
  const n = (now.getFullYear() - year) * 12 + now.getMonth() + 1 - month + 1
  if (n < 1) return `Since ${MONTHS[month - 1]} ${year}`
  const y = Math.floor(n / 12), m = n % 12
  const parts = []
  if (y) parts.push(`${y} ${y > 1 ? 'yrs' : 'yr'}`)
  if (m) parts.push(`${m} ${m > 1 ? 'mos' : 'mo'}`)
  return `${parts.join(' ')} so far`
}

// The time in Bengaluru, e.g. "3:24 pm".
export function bengaluruTime(now = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true }).format(now).toLowerCase()
  } catch {
    return 'daytime'
  }
}

// Escape text for an HTML attribute value.
export function attr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}
