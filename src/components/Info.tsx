import { Button } from './ui/Button'
import { Dialog } from './ui/Dialog'
import { Icon } from './ui/Icon'

export function Info() {
  const handleInfoClick = () => {
    const dialog = document.getElementById('infoDialog') as HTMLDialogElement | null
    dialog?.showModal()
  }

  return (
    <>
      <Button
        ariaLabel="Info"
        icon={<Icon type="info" />}
        onClick={handleInfoClick}
      />
      <Dialog title="Tunes" id="infoDialog">
        <ul>
          <li>
            <strong>Pick a tune:</strong>
            {' '}
            Tap any row to start it right away
          </li>
          <li>
            <strong>Playback:</strong>
            {' '}
            Play starts, Stop ends and clears the selection
          </li>
          <li>
            <strong>Tune details:</strong>
            {' '}
            Open the “Artist: Title” header for more controls
          </li>
          <li>
            <strong>Tempo:</strong>
            {' '}
            Set the BPM to speed up or slow down
          </li>
          <li>
            <strong>Transpose:</strong>
            {' '}
            Shift by semitones to change the key
          </li>
          <li>
            <strong>Note sheet:</strong>
            {' '}
            Drag notes up or down and hear it live
          </li>
        </ul>
      </Dialog>
    </>
  )
}
