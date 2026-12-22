export default function Section({ id, className = '', children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative px-5 py-24 sm:px-8 md:py-32 ${className}`}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}
