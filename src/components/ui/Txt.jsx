import { isPlaceholder } from '../../lib/utils'

/** Renders text; if it is an "[EDIT: ...]" placeholder it is highlighted so it is hard to miss. */
export default function Txt({ children }) {
  return isPlaceholder(children) ? <span className="ph">{children}</span> : <>{children}</>
}
