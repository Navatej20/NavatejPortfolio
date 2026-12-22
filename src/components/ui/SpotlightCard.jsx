/** Card with a violet highlight that follows the cursor (see .spotlight in index.css). */
export default function SpotlightCard({ as: Tag = 'div', className = '', children, ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <Tag
      onPointerMove={onMove}
      className={`spotlight rounded-2xl border border-line bg-surface/80 transition duration-300 hover:border-white/15 ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
