import { profile } from '../../data/profile'
import Txt from './Txt'

const rows = [
  ['role', profile.role],
  ['focus', profile.focus],
  ['location', profile.location],
  ['status', profile.availability],
]

/** Compiler-style readout shown beside the hero text. Edit values in data/profile.js. */
export default function StatusCard() {
  return (
    <div className="glass relative rounded-2xl shadow-[0_30px_80px_-30px_rgb(139_92_246/0.45)]">
      <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-xs text-muted">profile.status</span>
      </div>
      <dl className="space-y-4 px-5 py-6 font-mono text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[5.5rem_1fr] gap-3">
            <dt className="text-accent-violet">{label}</dt>
            <dd className="text-ink/90">
              <Txt>{value}</Txt>
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex items-center gap-2 border-t border-line px-5 py-3.5 font-mono text-xs text-muted">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
        </span>
        portfolio online
      </div>
    </div>
  )
}
