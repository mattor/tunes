export interface TuneSource {
  tempo: number
  notation: string
  artist: string
  title: string
}

export interface Tone {
  duration: number
  dot: number
  sharp: number
  note: string
  octave: number
  n: number
  d: number
  t: number
  m: string
}

export interface Tune {
  tones: Tone[]
  tempo: number
  artist: string
  title: string
  notation: string
}
