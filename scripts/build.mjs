import { execFileSync } from 'node:child_process'
import { copyFileSync, readdirSync } from 'node:fs'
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

if (!selected) copyFileSync('slides/navigation.html', 'dist/index.html')
