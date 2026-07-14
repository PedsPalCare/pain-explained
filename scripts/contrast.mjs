import { readFile } from 'node:fs/promises'

const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8')

function luminance(hex) {
  if (hex.length === 4) hex = `#${hex.slice(1).split('').map((character) => character.repeat(2)).join('')}`
  const channels = hex.slice(1).match(/../g).map((value) => parseInt(value, 16) / 255)
    .map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

function contrast(foreground, background) {
  const a = luminance(foreground)
  const b = luminance(background)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

const pairs = [
  ['red tag', '#9b2f36', '#f8dfe0'],
  ['blue tag', '#1e6685', '#dcebf2'],
  ['purple tag', '#604080', '#ebe3f4'],
  ['green tag', '#2e6c49', '#dfeee3'],
  ['orange tag', '#9b4a16', '#fae7da'],
  ['dark primary button', '#fff', '#26706f'],
  ['dark primary hover', '#fff', '#0f5d62'],
]

const failures = []
for (const [name, foreground, background] of pairs) {
  if (!css.toLowerCase().includes(foreground) || !css.toLowerCase().includes(background)) {
    failures.push(`${name}: expected token not found in CSS`)
    continue
  }
  const ratio = contrast(foreground, background)
  console.log(`${name}: ${ratio.toFixed(2)}:1`)
  if (ratio < 4.5) failures.push(`${name}: ${ratio.toFixed(2)}:1 is below 4.5:1`)
}

if (failures.length) {
  console.error(`Contrast check failed with ${failures.length} issue(s):`)
  failures.forEach((failure) => console.error(`- ${failure}`))
  process.exit(1)
}

console.log('Selected small-text and primary-button color pairs pass the 4.5:1 calculation threshold. Rendered-state review is still required.')
