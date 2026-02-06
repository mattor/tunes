import { Button } from './Button'
import { Icon } from './Icon'

interface DialogProps {
  title: string
  children: React.ReactNode
  id: string
}

export function Dialog({
  title,
  children,
  id,
}: DialogProps) {
  return (
    <dialog id={id} className="p-0 backdrop:bg-amber-100/50 backdrop:backdrop-blur-sm max-w-2xl bg-amber-200 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-all transition-discrete duration-500 sm:w-full sm:max-w-96 open:opacity-100 starting:open:opacity-0">
      <div className="flex items-center justify-between pl-4 bg-amber-400 fixed top-0 left-0 right-0">
        <h2>{title}</h2>
        <form method="dialog">
          <Button ariaLabel="Close" icon={<Icon type="close" />} />
        </form>
      </div>
      <div className="h-10" />
      <div className="p-4">
        {children}
      </div>
    </dialog>
  )
}
