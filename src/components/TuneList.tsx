import type { TuneSource } from '../types'

interface TuneListProps {
  onPlay: (tuneSource: TuneSource) => void
  tuneSources: TuneSource[]
}

export function TuneList({
  onPlay,
  tuneSources,
}: TuneListProps) {
  return (
    <div className="max-w-2xl mx-auto p-4 grid grid-cols-2">
      <div className="text-right p-2 font-bold">
        Artist
      </div>
      <div className="text-left p-2 font-bold">
        Title
      </div>
      {tuneSources.map((tuneSource, index) => (
        <button
          className="col-span-2 grid grid-cols-subgrid gap-4 cursor-pointer hover:bg-amber-100 items-center justify-center p-2"
          onClick={() => onPlay(tuneSource)}
          key={index}
        >
          <div className="text-right">
            {tuneSource.artist}
          </div>
          <div className="text-left">
            {tuneSource.title}
          </div>
        </button>
      ))}
    </div>
  )
}
