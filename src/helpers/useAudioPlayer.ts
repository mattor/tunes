import type { Tone } from '../types'
import { useRef } from 'react'
import { DELAY } from '../constants/globals'

const toneGap = 1
const middleC = 261.63

export function useAudioPlayer() {
  const audioContextRef = useRef<AudioContext | null>(null)

  const stop = () => {
    if (audioContextRef.current) {
      audioContextRef.current.close()
      audioContextRef.current = null
    }
  }

  const play = (tones: Tone[]) => {
    stop()

    audioContextRef.current = new AudioContext()

    const oscillatorNode = audioContextRef.current.createOscillator()
    const gainNode = audioContextRef.current.createGain()

    oscillatorNode.type = 'square'
    oscillatorNode.connect(gainNode)
    gainNode.connect(audioContextRef.current.destination)
    oscillatorNode.start()

    let t = DELAY

    for (const tone of tones) {
      oscillatorNode.frequency.setValueAtTime(middleC * 2 ** (tone.n / 12), t)
      const gain = tone.note === '-' ? 0 : 1
      gainNode.gain.setValueAtTime(gain, t)
      t = t + tone.d * (10 - toneGap)
      gainNode.gain.setValueAtTime(0, t)
      t = t + tone.d * toneGap
    }
  }

  return { play, stop }
}
