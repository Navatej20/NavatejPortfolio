import Txt from './Txt'

export default function Tag({ children }) {
  return (
    <span className="inline-block rounded-md border border-line bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-ink/90">
      <Txt>{children}</Txt>
    </span>
  )
}
