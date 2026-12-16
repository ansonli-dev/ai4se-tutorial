import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const read = file => readFileSync(file, 'utf8')
const base = process.env.COURSE_BASE || '/'
const navigation = read('slides/navigation.html')
const courses = readdirSync('slides').filter(name => /^lesson-\d+\.md$/.test(name)).sort()
const entries = [...navigation.matchAll(/<li>\s*<a href="\.\/(lesson-\d+)\/">([\s\S]*?)<\/a>/g)]

assert.equal(read('dist/index.html'), navigation, 'Rebuild the course index')
assert.equal(read('dist/navigation.css'), read('slides/navigation.css'), 'Rebuild the course styles')
for (const [, path] of navigation.matchAll(/(?:href|src)="\.\/([^"]+\.[a-z]+)"/g)) {
  const file = 'dist/' + path
  assert.ok(readFileSync(file).length, file)
  if (path.endsWith('.css')) {
    for (const [, font] of read(file).matchAll(/url\(\.\/(files\/[^)]+\.woff2)\)/g)) {
      assert.ok(readFileSync('dist/fonts/' + font).length, font)
    }
  }
}
assert.ok(courses.length > 0, 'No lessons found')
assert.deepEqual(entries.map(([, id]) => id + '.md'), courses, 'Check the navigation links')

let totalPages = 0
let totalMinutes = 0
for (const [, id, entry] of entries) {
  const source = read('slides/' + id + '.md')
  const output = 'dist/' + id
  const pages = source.split(/\n(?=---\nlayout:)/)
  const html = read(output + '/index.html')
  const prefix = base + id + '/'
  assert.ok(html.includes('src="' + prefix + 'assets/'), id + ' entry script')
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)) {
    assert.ok(path.startsWith(prefix), id + ' unexpected asset path: ' + path)
  }
  const [, title] = pages[0].match(/^# (.+)$/m)
  const minutes = Number(pages[0].match(/^duration: (\d+)min$/m)[1])
  assert.ok(entry.includes('class="title">' + title + '</span>'), id + ' title')
  assert.ok(entry.includes('class="number">' + id.split('-')[1] + '</span>'), id + ' number')
  assert.ok(entry.includes('>' + pages.length + ' 页</span>'), id + ' page count')
  assert.ok(entry.includes('>' + minutes + ' 分钟</span>'), id + ' duration')
  assert.ok(entry.includes('<rect x="' + totalPages + '" width="' + pages.length + '"'), id + ' page map')
  totalPages += pages.length
  totalMinutes += minutes
  for (const [index, page] of pages.entries()) {
    assert.match(page, /<!--[\s\S]*?\S[\s\S]*?-->/, id + ' notes on page ' + (index + 1))
  }
  console.log(id, pages.length, 'pages')
}
for (const [, id, entry] of entries) {
  assert.ok(entry.includes('viewBox="0 0 ' + totalPages + ' 1"'), id + ' page map scale')
}
assert.ok(navigation.includes('>' + courses.length + ' 课</span>'), 'Lesson total')
assert.ok(navigation.includes('>' + totalPages + ' 页</span>'), 'Page total')
assert.ok(navigation.includes('>' + Math.floor(totalMinutes / 60) + ' 小时 ' + totalMinutes % 60 + ' 分钟</span>'), 'Duration total')

// Two of the first lesson's figures are referenced by a Vue component.
const sources = [...courses.map(name => 'slides/' + name),
  ...readdirSync('slides/components').filter(name => name.endsWith('.vue')).map(name => 'slides/components/' + name)]
const assets = new Set(sources.flatMap(file =>
  read(file).match(/\/(?:figures\/[\w./-]+\.(?:svg|png|webp|jpg|gif|txt)|favicon\.png)\b/g) ?? []))
assert.ok(assets.size > 0, 'No local assets found')
for (const asset of assets) {
  const original = readFileSync('slides/public' + asset)
  for (const [, id] of entries) {
    const file = 'dist/' + id + asset
    assert.ok(original.equals(readFileSync(file)), file + ' differs from source')
  }
}
console.log(assets.size, 'referenced assets verified across all courses')

// The slide and the spreadsheet download share the same plain CSV records.
const catalog = 'lesson-03-skills.csv'
const csv = read('slides/public/' + catalog)
assert.equal(read('dist/lesson-03/' + catalog), csv, 'Rebuild the downloadable catalog')
const [, ...records] = csv.trim().split(/\r?\n/)
const names = new Set()
for (const line of records) {
  const fields = line.split(',')
  assert.ok(fields.length === 9 && fields.every(Boolean) && !line.includes('"'), line)
  const [, , origin, tool, , name, , , url] = fields
  assert.ok(['内置', '外装'].includes(origin) && url.startsWith('https://'), line)
  const key = tool + ' ' + name
  assert.ok(!names.has(key), 'Duplicate catalog entry ' + key)
  names.add(key)
}
console.log(names.size, 'distinct command and skill entries verified')
