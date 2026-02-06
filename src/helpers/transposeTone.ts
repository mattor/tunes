import type { Tone } from '../types'
import { allTones } from '../constants/allTones'

export function transposeTone(tone: Tone, delta: number): string {
  const { note, octave, sharp } = tone

  const noteString = `${sharp ? '#' : ''}${note}${octave}`
  const currentIndex = allTones.indexOf(noteString)
  const newNoteString = currentIndex !== -1 ? allTones[currentIndex + delta] : undefined

  return `${tone.duration}${tone.dot ? '.' : ''}${newNoteString ?? '-'}`
}
