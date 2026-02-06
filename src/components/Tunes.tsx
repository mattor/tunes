import type { Tune, TuneSource } from '../types'
import { useEffect, useState } from 'react'
import { parseTune } from '../helpers/parseTune'
import { useAudioPlayer } from '../helpers/useAudioPlayer'
import { NoteSheetContainer } from './NoteSheetContainer'
import { TuneItemControls } from './TuneItemControls'
import { TuneList } from './TuneList'

const testTunes: TuneSource[] = [
  {
    tempo: 120,
    notation: '2a 2-',
    artist: 'Unknown',
    title: 'A Major',
  },
  {
    tempo: 120,
    notation: '16e2 16d2 8#f 8#g 16#c2 16b 8d 8e 16b 16a 8#c 8e 2a 2-',
    artist: 'Francisco Tárrega',
    title: 'Nokia Tune',
  },
  {
    tempo: 120,
    notation: 'c d e f g a b c2 d2 e2 f2 g2 a2 b2 c3 d3 e3 f3 g3 a3 b3',
    artist: 'Unknown',
    title: 'Full scale (whole tones)',
  },
  {
    tempo: 120,
    notation: '4c1 4#c1 4d1 4#d1 4e1 4f1 4#f1 4g1 4#g1 4a1 4#a1 4b1 4c2 4#c2 4d2 4#d2 4e2 4f2 4#f2 4g2 4#g2 4a2 4#a2 4b2 4c3 4#c3 4d3 4#d3 4e3 4f3 4#f3 4g3 4#g3 4a3 4#a3 4b3',
    artist: 'Unknown',
    title: 'Full scale (w half tones)',
  },
]

export function Tunes({
  isTest = false,
}: {
  isTest?: boolean
}) {
  const [tuneSources, setTuneSources] = useState<TuneSource[]>([])
  const [tune, setTune] = useState<Tune | undefined>()
  const [tuneSource, setTuneSource] = useState<TuneSource | undefined>(undefined)
  const { play, stop } = useAudioPlayer()

  useEffect(() => {
    if (isTest) {
      setTuneSources(testTunes)
    }
    else {
      fetch('/tunes.json')
        .then(response => response.json())
        .then((data: TuneSource[]) => setTuneSources(data))
    }
  }, [])

  const handlePlay = (newTuneSource: TuneSource) => {
    setTune(undefined)
    window.setTimeout(() => {
      const parsedTune = parseTune(newTuneSource)
      play(parsedTune.tones)
      setTune(parsedTune)
    }, 100)
  }

  const handleStop = () => {
    stop()
    setTune(undefined)
    setTuneSource(undefined)
  }

  const handleSetTuneSource = (newTuneSource: TuneSource) => {
    setTuneSource(newTuneSource)
    handlePlay(newTuneSource)
  }

  return (
    <>
      <div className="fixed top-0 left-0 w-full  z-10">
        <div className="p-2 bg-white">
          <NoteSheetContainer tune={tune} onPlay={handlePlay} />
        </div>
        <TuneItemControls
          tuneSource={tuneSource}
          onPlay={handlePlay}
          onStop={handleStop}
        />
      </div>
      <div className="h-[345px]" />
      <TuneList
        tuneSources={tuneSources}
        onPlay={handleSetTuneSource}
      />
    </>
  )
}
