import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'

const root = new URL('..', import.meta.url)
const read = (path) => readFile(new URL(path, root), 'utf8')

async function walk(path) {
  const absolute = new URL(path, root)
  const entries = await readdir(absolute, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const relative = join(path, entry.name)
    if (entry.isDirectory()) files.push(...await walk(relative))
    else if (/\.(ts|tsx|html)$/.test(entry.name)) files.push(relative)
  }
  return files
}

const routes = new Set(['home', 'pain-basics', 'signal', 'types', 'persistent', 'treatment', 'toolkit', 'talk', 'safety', 'faq', 'sources'])
const sourceText = await read('src/content/sources.ts')
const sourceIds = [...sourceText.matchAll(/\bid:\s*'([^']+)'/g)].map((match) => match[1])
const uniqueSourceIds = new Set(sourceIds)
const files = await walk('src')
const content = await Promise.all(files.map(async (file) => [file, await read(file)]))
const errors = []

if (uniqueSourceIds.size !== sourceIds.length) errors.push('Duplicate source IDs found.')
if (sourceIds.length < 25) errors.push(`Only ${sourceIds.length} evidence sources found; expected at least 25.`)

for (const [file, text] of content) {
  for (const match of text.matchAll(/href=["'`]#\/([^?"'`}]+)/g)) {
    if (!routes.has(match[1])) errors.push(`${file}: unknown internal route #/${match[1]}`)
  }
  if (/href=["']#["']/.test(text)) errors.push(`${file}: empty hash link found.`)

  for (const array of text.matchAll(/(?:sourceIds\s*:|ids=\{)\s*\[([^\]]+)\]/g)) {
    for (const idMatch of array[1].matchAll(/'([^']+)'/g)) {
      if (!uniqueSourceIds.has(idMatch[1])) errors.push(`${file}: missing evidence source ${idMatch[1]}`)
    }
  }
}

const html = await read('index.html')
if (!html.includes('Content-Security-Policy')) errors.push('Content Security Policy meta tag is missing.')
if (!html.includes('<noscript>')) errors.push('No-script emergency fallback is missing.')
if (!html.includes('no-referrer')) errors.push('Referrer policy is missing.')

const safety = await read('src/components/pages/SafetySources.tsx')
for (const number of ['tel:911', 'tel:988', 'tel:999', 'tel:112', 'tel:000', 'tel:111']) {
  if (!safety.includes(number)) errors.push(`Safety route is missing ${number}.`)
}

if (errors.length) {
  console.error(`Audit failed with ${errors.length} issue(s):`)
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log(`Audit passed: ${routes.size} routes, ${sourceIds.length} unique evidence sources, internal links, safety numbers, CSP, referrer policy, and no-script fallback checked.`)
