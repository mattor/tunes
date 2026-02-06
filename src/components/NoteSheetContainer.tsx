import type { Tune, TuneSource } from '../types'
import { useEffect, useState } from 'react'
import { emptyTune } from '../constants/emptyTune'
import { NoteSheet } from './NoteSheet'

interface NoteSheetContainerProps {
  className?: string
  onPlay?: (tuneSource: TuneSource) => void
  tune?: Tune
}

export function NoteSheetContainer({
  className,
  onPlay = () => { },
  tune = emptyTune,
}: NoteSheetContainerProps) {
  const [isMounted, setIsMounted] = useState<boolean>(false)

  useEffect(() => {
    setIsMounted(false)
    window.setTimeout(() => {
      setIsMounted(true)
    }, 50)
  }, [tune])

  if (!isMounted) {
    return <div className="h-[288px]" />
  }

  return (
    <NoteSheet className={className} tune={tune} onPlay={onPlay} />
  )
}
