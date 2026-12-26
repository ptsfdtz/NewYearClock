import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countdownAt, nextNewYear } from '../src/countdown.ts'

test('target is local midnight, including leap years', () => {
  for (const year of [2026, 2027, 2028, 2099]) {
    const target = nextNewYear(new Date(year, 11, 31, 23, 59, 59, 999))
    assert.equal(target, new Date(year + 1, 0, 1).getTime())
  }
  const start = new Date(2028, 0, 1)
  assert.equal(countdownAt(nextNewYear(start), start.getTime()).day, 366)
})

test('no premature zero and no timer drift', () => {
  for (const gap of [1, 20, 999, 1000, 1001, 59999, 60001, 3599999, 86400000, 86400001]) {
    const tick = countdownAt(gap, 0)
    assert.equal(tick.finished, false)
    assert.equal(tick.day * 86400 + tick.hour * 3600 + tick.minute * 60 + tick.second, Math.ceil(gap / 1000))
    assert.ok(tick.delay > 0 && tick.delay <= 1000)
    assert.equal((gap - tick.delay) % 1000, 0)
  }
})

test('at or past the target, including a suspended tab, the clock is complete', () => {
  for (const now of [1000, 1050, 3601000]) {
    const tick = countdownAt(1000, now)
    assert.equal(tick.finished, true)
    assert.deepEqual([tick.day, tick.hour, tick.minute, tick.second], [0, 0, 0, 0])
  }
})
