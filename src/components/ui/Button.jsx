const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition duration-200 active:scale-[0.97]'

const variants = {
  primary:
    'bg-gradient-to-r from-accent-violet to-accent-blue text-white shadow-[0_8px_30px_-8px_rgb(139_92_246/0.6)] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-6px_rgb(96_165_250/0.55)]',
  secondary:
    'border border-line bg-white/5 text-ink hover:border-white/20 hover:bg-white/10',
  ghost: 'text-muted hover:text-ink',
}

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-12 px-7 text-base',
}

/** Renders an <a> when `href` is given, otherwise a <button>. */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  external = false,
  className = '',
  children,
  ...rest
}) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const content = (
    <>
      {Icon && <Icon className="size-4 shrink-0" aria-hidden="true" />}
      {children}
    </>
  )

  if (href) {
    const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={href} className={cls} {...ext} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  )
}
