import { Icon } from './Icon'

interface AccordionProps {
  children: React.ReactNode
  summary: React.ReactNode
}

export function Accordion({
  children,
  summary,
}: AccordionProps) {
  return (
    <div className="bg-amber-600 text-white flex-1">
      <details className="group peer">
        <summary className="flex cursor-pointer justify-between p-2 bg-amber-600 hover:bg-amber-800 transition-colors duration-200">
          <h2 className="text-body-1">{summary}</h2>
          <Icon type="chevron" className="transition-transform duration-300 group-open:rotate-180" />
        </summary>
      </details>
      <div className="grid grid-rows-[0fr] ease-[cubic-bezier(0.23, 1, 0.320, 1)] duration-300 peer-open:grid-rows-[1fr] opacity-0 peer-open:opacity-100">
        <div className="overflow-hidden">
          <div className="p-2">{children}</div>
        </div>
      </div>
    </div>
  )
}
