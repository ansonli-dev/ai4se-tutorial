import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const slidev = fileURLToPath(import.meta.resolve('@slidev/cli/bin/slidev.mjs'))
const base = process.env.COURSE_BASE || '/'
const selected = process.argv[2]
const lessons = readdirSync('slides').filter(name => /^lesson-\d+\.md$/.test(name)).sort()
if (selected && !lessons.includes(selected + '.md')) throw new Error('Unknown lesson: ' + selected)

for (const file of lessons) {
  const id = file.slice(0, -3)
  if (selected && selected !== id) continue
  execFileSync(process.execPath, [
    slidev, 'build', 'slides/' + file, '--base', base + id + '/', '--out', '../dist/' + id,
  ], { stdio: 'inherit' })
}

if (!selected) {
  copyFileSync('slides/navigation.html', 'dist/index.html')
  copyFileSync('slides/navigation.css', 'dist/navigation.css')

  // Keep the theme's variable fonts and their Unicode ranges available offline.
  mkdirSync('dist/fonts/files', { recursive: true })
  for (const name of ['inter', 'noto-sans-sc']) {
    const css = import.meta.resolve('@fontsource-variable/' + name)
    copyFileSync(new URL(css), 'dist/fonts/' + name + '.css')
    const files = new URL('files/', css)
    for (const font of readdirSync(files).filter(file => file.endsWith('-wght-normal.woff2'))) {
      copyFileSync(new URL(font, files), 'dist/fonts/files/' + font)
    }
  }
}
