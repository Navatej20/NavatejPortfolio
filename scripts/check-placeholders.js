// Lists every "[EDIT: ...]" placeholder and required empty field.
// Usage: npm run check:placeholders          (informational)
//        npm run check:placeholders -- --strict   (exit 1 if anything is left, for CI)
import { readFileSync, statSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const files = ['profile', 'education', 'skills', 'projects', 'achievements']
const requiredNonEmpty = { profile: ['email'] }
const found = []

function walk(value, path, file) {
  if (typeof value === 'string') {
    if (value.includes('[EDIT')) found.push(`${path}  →  ${value}`)
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => walk(v, `${path}[${i}]`, file))
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`, file)
  }
}

for (const file of files) {
  const mod = await import(pathToFileURL(resolve(root, `src/data/${file}.js`)).href)
  for (const [name, value] of Object.entries(mod)) {
    walk(value, `${file}.js › ${name}`, file)
    for (const key of requiredNonEmpty[file] ?? []) {
      if (name === file && !value[key]) found.push(`${file}.js › ${name}.${key}  →  (empty, button/link is hidden)`)
    }
  }
}

const { profile } = await import(pathToFileURL(resolve(root, 'src/data/profile.js')).href)
if (profile.resume) {
  try {
    if (statSync(resolve(root, `public/${profile.resume}`)).size < 3000) {
      found.push('public/resume.pdf  →  still the placeholder file, replace with your resume')
    }
  } catch {
    found.push('public/resume.pdf  →  missing')
  }
}

if (found.length === 0) {
  console.log('All placeholders filled. Ready to deploy.')
} else {
  console.log(`${found.length} item(s) still to fill in:\n`)
  found.forEach((f) => console.log(' • ' + f))
  if (process.argv.includes('--strict')) process.exit(1)
}
