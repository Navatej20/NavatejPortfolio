import { motion } from 'framer-motion'
import { fadeUp, stagger, viewport } from '../../lib/motion'

/** Fades/slides a single block in when it scrolls into view. */
export default function Reveal({ as = 'div', delay = 0, className, children }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      {children}
    </Tag>
  )
}

/** Parent that staggers its <StaggerItem> children as it scrolls into view. */
export function Stagger({ as = 'div', gap = 0.09, className, children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      variants={stagger(gap)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function StaggerItem({ as = 'div', className, children }) {
  const Tag = motion[as]
  return (
    <Tag className={className} variants={fadeUp}>
      {children}
    </Tag>
  )
}
