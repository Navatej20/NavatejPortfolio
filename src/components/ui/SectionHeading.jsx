import Reveal from './Reveal'

/** Numbered "log entry" heading: `02 / education` + title + optional intro. */
export default function SectionHeading({ id, index, label, title, intro }) {
  return (
    <Reveal className="mb-12 max-w-2xl md:mb-16">
      <p className="flex items-center gap-3 font-mono text-sm text-accent-blue">
        <span className="size-2 rounded-full bg-accent-violet shadow-[0_0_12px_2px_rgb(139_92_246/0.8)]" aria-hidden="true" />
        <span className="text-muted">{index} /</span> {label}
      </p>
      <h2
        id={`${id}-title`}
        className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
      >
        {title}
      </h2>
      {intro && <p className="mt-4 leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  )
}
