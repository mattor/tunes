interface ButtonProps {
  ariaLabel?: string
  children?: React.ReactNode
  disabled?: boolean
  icon?: React.ReactNode
  onClick?: () => void
}

export function Button({
  ariaLabel,
  children,
  disabled,
  icon,
  onClick,
}: ButtonProps) {
  return (
    <button
      aria-label={ariaLabel}
      className="bg-amber-600 text-white p-2 cursor-pointer hover:bg-amber-800 transition-colors duration-200 disabled:opacity-50 disabled:hover:bg-amber-600 disabled:cursor-default focus:outline-2 focus:-outline-offset-2 focus:outline-amber-700"
      disabled={disabled}
      onClick={onClick}
      title={ariaLabel}
    >
      {icon}
      {children}
    </button>
  )
}
