import { profile } from '../data/profile'

export const isPlaceholder = (value) => typeof value === 'string' && value.includes('[EDIT')

export const resumeUrl = `${import.meta.env.BASE_URL}${profile.resume}`

export const githubHandle = (url) => url.split('/').filter(Boolean).pop()

export const hasEmail = Boolean(profile.email) && !isPlaceholder(profile.email)
