import type { Tone, Tune, TuneSource } from '../types'

function clamp(x = 0, a: number, b: number): number {
  if (x < a) {
    x = a
  }
  if (x > b) {
    x = b
  }
  return x
}

export function parseTune(tune: TuneSource): Tune {
  let t = 0

  const parsed: Tone[] = []

  for (const m of tune.notation.matchAll(/(\d*)(\.?)(#?)([a-g-])(\d*)/g)) {
    const duration = m[1] ? clamp(Number.parseInt(m[1]), 1, 64) : 4
    const dot = m[2] === '.' ? 1 : 0 //
    const sharp = m[3] === '#' ? 1 : 0
    const note = m[4]
    const octave = m[5] ? clamp(Number.parseInt(m[5]), 1, 3) : 1

    const k = note.charCodeAt(0)
    const n = 0 | ((((k & 7) * 1.6 + 8) % 12) + sharp + 12 * octave)

    const d = (24 / tune.tempo / duration) * (1 + dot / 2)

    parsed.push({
      duration: duration * (1 + dot / 2),
      dot,
      sharp,
      note,
      octave,
      n,
      d,
      t,
      m: m[0],
    })

    t += d
  }

  return {
    tones: parsed,
    tempo: tune.tempo,
    artist: tune.artist,
    title: tune.title,
    notation: tune.notation,
  }
}
