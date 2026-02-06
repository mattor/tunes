interface ChevronIconProps {
  className?: string
}

export function ChevronIcon({
  className,
}: ChevronIconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9l-7 7l-7-7" /></svg>
  )
}
