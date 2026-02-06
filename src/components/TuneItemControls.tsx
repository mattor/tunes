import type { TuneSource } from '../types'
import { useEffect, useState } from 'react'
import { transposeTuneSource } from '../helpers/transposeTuneSource'
import { Info } from './Info'
import { Accordion } from './ui/Accordion'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'
import { Input } from './ui/Input'

interface TuneItemControlsProps {
  onPlay: (tuneSource: TuneSource) => void
  onStop: () => void
  tuneSource?: TuneSource
}

export function TuneItemControls({
  onPlay,
  onStop,
  tuneSource,
}: TuneItemControlsProps) {
  const [transposedTune, setTransposedTune] = useState<TuneSource | null>(null)
  const [transposedDelta, setTransposedDelta] = useState<number>(0)
  const [tempoDelta, setTempoDelta] = useState<number>(0)
  const tempo = (tuneSource?.tempo ?? 0) + tempoDelta

  useEffect(() => {
    setTransposedTune(null)
    setTransposedDelta(0)
    setTempoDelta(0)
  }, [tuneSource])

  const handleTranspose = (delta: number) => {
    if (!tuneSource) {
      return
    }

    const newTuneSource = transposeTuneSource(tuneSource, delta)

    setTransposedTune(newTuneSource)
    setTransposedDelta(delta)
    onPlay(newTuneSource)
  }

  const handleTempo = (tempo: number) => {
    if (!tuneSource) {
      return
    }

    const delta = tempo - tuneSource.tempo
    const newTuneSource = { ...tuneSource, tempo }

    setTransposedTune(newTuneSource)
    setTempoDelta(delta)
    onPlay(newTuneSource)
  }

  const handleResetTranspose = () => {
    if (!tuneSource) {
      return
    }

    setTransposedTune(null)
    setTransposedDelta(0)
    onPlay(tuneSource)
  }

  const handleResetTempo = () => {
    if (!tuneSource) {
      return
    }

    setTempoDelta(0)
    onPlay(tuneSource)
  }

  const handlePlay = () => {
    if (!tuneSource) {
      return
    }

    onPlay(transposedTune || tuneSource)
  }

  return (
    <div className="bg-amber-500 text-white">
      <div className="max-w-2xl mx-auto px-4 flex items-start justify-between gap-[2px] flex-row-reverse">
        <div className="flex gap-[2px] items-center">
          <Button onClick={handlePlay} ariaLabel="Play" icon={<Icon type="play" />} disabled={!tuneSource} />
          <Button onClick={() => onStop()} ariaLabel="Stop" icon={<Icon type="stop" />} disabled={!tuneSource} />
          <Info />
        </div>
        {tuneSource
          ? (
              <Accordion summary={(
                <div>
                  {tuneSource.artist}
                  :
                  {' '}
                  {tuneSource.title}
                </div>
              )}
              >
                <div className="flex flex-col gap-2">
                  <div>
                    Notation:
                    {' '}
                    {tuneSource.notation}
                  </div>
                  <div className="flex gap-2 items-center">
                    <Input
                      id="tempo"
                      label="Tempo:"
                      value={tempo}
                      onChange={e => handleTempo(Number(e.target.value))}
                      onResetClick={handleResetTempo}
                      isResetDisabled={tempoDelta === 0}
                    />
                    <Input
                      id="transposedDelta"
                      label="Transpose:"
                      value={transposedDelta}
                      onChange={e => handleTranspose(Number(e.target.value))}
                      onResetClick={handleResetTranspose}
                      isResetDisabled={transposedDelta === 0}
                    />
                  </div>
                  {transposedTune && transposedDelta !== 0 && (
                    <div>
                      Transposed:
                      {' '}
                      {transposedTune.notation}
                    </div>
                  )}
                </div>
              </Accordion>
            )
          : (
              <div className="p-2">
                Tunes
              </div>
            )}
      </div>
    </div>
  )
}
