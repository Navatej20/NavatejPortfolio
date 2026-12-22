import { Code, Cpu, Layout, Server, Wrench } from 'lucide-react'
import { skillGroups } from '../../data/skills'
import { Stagger, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import SpotlightCard from '../ui/SpotlightCard'
import Tag from '../ui/Tag'

const icons = { code: Code, layout: Layout, server: Server, tools: Wrench, cpu: Cpu }

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        id="skills"
        index="03"
        label="skills"
        title="Technical skills"
        intro="Grouped by area, with no made-up proficiency percentages."
      />
      <Stagger as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = icons[group.icon] ?? Code
          return (
            <StaggerItem as="li" key={group.title}>
              <SpotlightCard className="h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-accent-violet/25 to-accent-blue/20 text-accent-blue">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{group.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item, i) => (
                    <li key={i}>
                      <Tag>{item}</Tag>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </StaggerItem>
          )
        })}
      </Stagger>
    </Section>
  )
}
