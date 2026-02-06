import { ChevronIcon } from '../icons/Chevron'
import { CloseIcon } from '../icons/Close'
import { InfoIcon } from '../icons/Info'
import { PlayIcon } from '../icons/Play'
import { StopIcon } from '../icons/Stop'

interface IconProps {
  className?: string
  type: 'play' | 'stop' | 'chevron' | 'info' | 'close'
}

export function Icon({
  className,
  type,
}: IconProps) {
  const baseClassName = 'block h-6 w-6'

  switch (type) {
    case 'play':
      return <PlayIcon className={`${baseClassName} ${className}`} />
    case 'stop':
      return <StopIcon className={`${baseClassName} ${className}`} />
    case 'chevron':
      return <ChevronIcon className={`${baseClassName} ${className}`} />
    case 'info':
      return <InfoIcon className={`${baseClassName} ${className}`} />
    case 'close':
      return <CloseIcon className={`${baseClassName} ${className}`} />
  }
}
