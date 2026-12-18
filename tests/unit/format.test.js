import { describe, it, expect } from 'vitest'
import { since, bengaluruTime, attr } from '../../src/format.js'

describe('since', () => {
  it('says "Since" before the job starts', () => {
    expect(since(2026, 7, new Date(2026, 5, 15))).toBe('Since Jul 2026')
  })
  it('counts the first month', () => {
    expect(since(2026, 7, new Date(2026, 6, 1))).toBe('1 mo so far')
  })
  it('uses plurals and years', () => {
    expect(since(2026, 7, new Date(2026, 11, 18))).toBe('6 mos so far')
    expect(since(2026, 7, new Date(2027, 5, 1))).toBe('1 yr so far')
    expect(since(2026, 7, new Date(2028, 8, 1))).toBe('2 yrs 3 mos so far')
  })
})

describe('bengaluruTime', () => {
  it('formats the time in India, lower case', () => {
    // 06:30 UTC is 12:00 pm in Bengaluru
    expect(bengaluruTime(new Date(Date.UTC(2026, 0, 1, 6, 30)))).toBe('12:00 pm')
  })
})

describe('attr', () => {
  it('escapes characters that would break an attribute', () => {
    expect(attr('a "b" & <c>')).toBe('a &quot;b&quot; &amp; &lt;c>')
  })
})
