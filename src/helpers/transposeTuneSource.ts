import type { TuneSource } from '../types'
import { parseTune } from './parseTune'
import { transposeTone } from './transposeTone'

export function transposeTuneSource(tuneSource: TuneSource, delta: number): TuneSource {
  const parsedTune = parseTune(tuneSource)

  const transposedTones = parsedTune.tones.map(tone => transposeTone(tone, delta))

  return {
    ...tuneSource,
    notation: transposedTones.join(' '),
  }
}
