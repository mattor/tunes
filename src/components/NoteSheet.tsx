import type { Tone, Tune, TuneSource } from '../types'
import { useRef, useState } from 'react'
import { emptyTune } from '../constants/emptyTune'
import { DELAY } from '../constants/globals'
import { parseTune } from '../helpers/parseTune'
import { transposeTone } from '../helpers/transposeTone'

const keyHeight = 8
const nMin = 12
const nMax = 47
const blackKeys = [1, 3, 5, 8, 10]

const isBlackKey = (n: number) => blackKeys.includes((n + 12) % 12)

interface NoteSheetProps {
  className?: string
  onPlay?: (tuneSource: TuneSource) => void
  tune?: Tune
}

export function NoteSheet({
  className,
  onPlay = () => { },
  tune = emptyTune,
}: NoteSheetProps) {
  const [selectedTone, setSelectedTone] = useState<Tone | null>(null)
  const [mouseStartPosition, setMouseStartPosition] = useState<number | null>(null)
  const [editedTune, setEditedTune] = useState<Tune>(tune)
  const ref = useRef<SVGSVGElement>(null)

  const dSong = editedTune.tones.reduce((acc, tone) => acc + tone.d, 0)

  const nRange = nMax - nMin
  const height = (nRange + 1) * keyHeight

  const bgLines = Array.from({ length: nRange + 2 }, (_, i) => i)

  const getMousePositionInSvg = (e: React.MouseEvent<SVGSVGElement> | React.MouseEvent<SVGRectElement>) => {
    return e.nativeEvent.clientY - (ref.current?.getBoundingClientRect().top ?? 0)
  }

  const handleMouseDown = (e: React.MouseEvent<SVGRectElement>, tone: Tone) => {
    setSelectedTone(tone)
    setMouseStartPosition(getMousePositionInSvg(e))
  }

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (selectedTone && mouseStartPosition) {
      const newMousePosition = getMousePositionInSvg(e)

      const diffY = mouseStartPosition - newMousePosition
      const diffKey = Math.round(diffY / keyHeight)

      const toneIndex = tune.tones.findIndex(t => t.t === selectedTone.t)

      const newTone = transposeTone(tune.tones[toneIndex], diffKey)

      const newNotation = editedTune.notation.split(' ')
      newNotation[toneIndex] = newTone
      const newNotationString = newNotation.join(' ')

      setEditedTune(parseTune({ ...editedTune, notation: newNotationString }))
    }
  }

  const handleMouseUp = () => {
    setSelectedTone(null)
    setMouseStartPosition(null)
    onPlay(editedTune)
  }

  return (
    <svg
      width="100%"
      height={height}
      className={`block ${className}`}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      ref={ref}
    >
      {bgLines.map(line => (
        <rect
          x={0}
          y={line * keyHeight}
          width="100%"
          height={keyHeight}
          fill={isBlackKey(line) ? 'black' : 'white'}
          opacity={0.075}
          key={line}
        />
      ))}
      {bgLines.map(line => (
        <line
          x1={0}
          y1={line * keyHeight}
          x2="100%"
          y2={line * keyHeight}
          stroke="black"
          strokeWidth={1}
          opacity={0.1}
          vectorEffect="non-scaling-stroke"
          key={line}
        />
      ))}
      {editedTune.tones.map(tone => (
        <rect
          x={`${(tone.t / dSong) * 100}%`}
          y={height - ((tone.n - nMin + 1) * keyHeight)}
          width={`${(tone.d / dSong) * 100}%`}
          height={keyHeight}
          fill="black"
          rx={keyHeight / 2}
          ry={keyHeight / 2}
          opacity={tone.note === '-' ? 0 : 1}
          key={tone.t}
          className={selectedTone ? 'cursor-grabbing' : 'cursor-grab'}
          onMouseDown={e => handleMouseDown(e, tone)}
        >
          <title>{tone.m}</title>
          <animate
            attributeName="fill"
            from="black"
            to="oklch(76.9% 0.188 70.08)"
            begin={`${(tone.t + DELAY) * 10}s`}
            dur="0.0001s"
            fill="freeze"
          />
        </rect>
      ))}
    </svg>
  )
}
