import { Button } from './Button'

interface InputProps {
  id: string
  isResetDisabled?: boolean
  label: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onResetClick: () => void
  value: number
}

export function Input({
  id,
  isResetDisabled,
  label,
  onChange,
  onResetClick,
  value,
}: InputProps) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id}>{label}</label>
      <div className="flex items-stretch">
        <input id={id} type="number" value={value} onChange={onChange} className="px-2 border border-amber-600 bg-white text-black border-r-0 w-20 focus:outline-2 focus:-outline-offset-2 focus:outline-amber-700" />
        <Button onClick={onResetClick} disabled={isResetDisabled}>Reset</Button>
      </div>
    </div>
  )
}
