import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { newRace, step } from '../src/physics.js'
import { CARS, COURSES } from '../src/data.js'
import { footprint } from '../src/guardrail.js'

// 每项为 [按键组合, 持续帧数]。空格是漂移，N 是氮气，空串表示自动给油。
const laps = JSON.parse(readFileSync(new URL('./drives.json', import.meta.url), 'utf8'))
function decode(keys) {
  return {
    turn: Number(keys.includes('D')) - Number(keys.includes('A')),
    drift: keys.includes(' '), coast: keys.includes('X'),
    brake: keys.includes('S'), nitro: keys.includes('N'),
    gas: !keys.includes('X') && !keys.includes('S')
  }
}

test('十二卷与九十六辆车', () => {
  assert.equal(CARS.length, 96)
  assert.equal(COURSES.length, 12)
  assert.equal(laps.length, COURSES.length)
})

for (const [track, course] of COURSES.entries()) {
  test(course.name + ' · 无辅助主路整圈', () => {
    const race = newRace({ track, car: 0, mode: 1, assist: 0, art: 0, difficulty: 1, laps: 1 })
    for (let i = 0; race.phase === 'count' && i < 1200; i++) {
      step(race, { turn: 0, gas: true })
      race.events.length = 0
    }
    assert.equal(race.phase, 'run')
    for (const [keys, frames] of laps[track]) {
      const input = decode(keys)
      // 按键记录为 60 Hz，物理步进为 120 Hz。回放过程中不修正位置或车头。
      for (let i = 0; i < frames * 2; i++) {
        step(race, input)
        race.events.length = 0
        const a = race.me
        const p = race.map.sample(a.s, 0, 0, {}, a.route)
        const gap = (a.x >= 0 ? p.rightEdge : p.left) - Math.abs(a.x) - footprint(a)
        assert.ok(gap > 0 && !a.wall && !a.rubbing && !a.route, '偏离主路或碰壁，里程 ' + a.s)
      }
    }
    assert.equal(race.stats.rubs, 0)
    assert.equal(race.phase, 'finish')
  })
}
