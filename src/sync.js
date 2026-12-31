// The original 12 numbers stay at the front for the movement interpolator.
import {receive} from './rules.js'
const int = (v, max) => Number.isSafeInteger(v) && v >= 0 && v <= max
const pet = v => int(v, 29) && v !== 0 && (v <= 13 || v >= 17)
const phase = v => Number.isFinite(v) ? Math.round(Math.max(0, Math.min(1, v)) * 1000) : 0

export function pack(p, base) {
  const pets = Array.isArray(p.orbit) ? p.orbit.filter(pet).slice(0, 3) : []
  return base.concat([int(p.skin, 8) ? p.skin : 0, int(p.stage, 8) ? p.stage : 0,
    phase(p.jump), phase(p.ascend), phase(p.cast), ...pets])
}

export function unpack(a, p) {
  if (!Array.isArray(a) || (a.length !== 12 && (a.length < 17 || a.length > 20))) return null
  for (const n of a) if (!Number.isSafeInteger(n)) return null
  const base = a.slice(0, 12)
  // Use exactly the same coordinate/action bounds as the game, without
  // touching the real player until the entire message passes validation.
  if (!receive({}, base)) return null
  const [skin = 0, stage = 0, jump = 0, ascend = 0, cast = 0, ...orbit] = a.slice(12)
  if (!int(skin, 8) || !int(stage, 8) || !int(jump, 1000) ||
      !int(ascend, 1000) || !int(cast, 1000) || !orbit.every(pet)) return null
  if (p) Object.assign(p, {skin, stage, jump: jump / 1000, ascend: ascend / 1000, cast: cast / 1000, orbit})
  return base
}

export const titanEvent = n => int(n, 999999) ? {t: 'titan', v: n} : null
export const titanValue = m => m?.t === 'titan' && int(m.v, 999999) ? m.v : null
