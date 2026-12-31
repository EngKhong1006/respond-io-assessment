// Fails if a component or screen uses a fixed colour or size instead of a token,
// if it uses a token that does not exist, or if a token is not used anywhere.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const ownPage = join('screens', 'respond-io-page') // respond.io's own page keeps its real values
const files = ['components', 'screens']
  .flatMap((dir) => readdirSync(dir, { recursive: true }).map((file) => join(dir, String(file))))
  .filter((name) => !name.startsWith(ownPage))
const problems = []
for (const file of files.filter((name) => /\.(css|tsx?)$/.test(name))) {
  readFileSync(file, 'utf8').split('\n').forEach((line, index) => {
    if (/@(media|container)|matchMedia/.test(line)) return // screen sizes cannot use tokens
    const fixed = line.match(/#[0-9a-f]{3,8}\b(?!-)|\brgba?\(|\bhsla?\(|\b\d*\.?\d+(px|rem|em)\b|--(purple|grey)-\d+/i)
    if (fixed) problems.push(`${file}:${index + 1}  ${fixed[0]}`)
  })
}
const tokenFile = readFileSync('tokens/tokens.css', 'utf8')
const tokens = new Set(tokenFile.match(/^ +--[\w-]+(?=:)/gm).map((name) => name.trim()))
const sources = [...files.filter((name) => name.endsWith('.css')), 'tokens/base.css'].map((name) => [name, readFileSync(name, 'utf8')])
const used = new Set(tokenFile.match(/(?<=var\()--[\w-]+/g))
for (const [file, css] of sources) {
  for (const name of css.match(/(?<=var\()--[\w-]+/g) ?? []) {
    used.add(name)
    if (!tokens.has(name)) problems.push(`${file}  ${name} does not exist`)
  }
}
for (const name of tokens) if (!used.has(name)) problems.push(`tokens/tokens.css  ${name} is not used`)
if (problems.length) {
  console.error('Fix these:\n' + problems.join('\n'))
  process.exit(1)
}
console.log(`OK: ${files.length} files use only tokens, and all ${tokens.size} tokens are used.`)
