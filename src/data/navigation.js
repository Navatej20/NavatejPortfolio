import { hasAchievements } from './achievements.js'

export const navSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
].filter((s) => s.id !== 'achievements' || hasAchievements)

export const sectionIds = navSections.map((s) => s.id)
