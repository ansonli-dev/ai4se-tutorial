import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const read = file => readFileSync(file, 'utf8')
const base = process.env.COURSE_BASE || '/'
const navigation = read('slides/navigation.html')
const courses = readdirSync('slides').filter(name => /^lesson-\d+\.md$/.test(name)).sort()
const entries = [...navigation.matchAll(/href="\.\/(lesson-\d+)\/">([^<]+)<\/a><small>(\d+) 页<\/small>/g)]

assert.equal(read('dist/index.html'), navigation, 'Rebuild the course index')
assert.ok(courses.length > 0, 'No lessons found')
assert.deepEqual(entries.map(([, id]) => id + '.md'), courses, 'Check the navigation links')

for (const [, id, title, count] of entries) {
  const source = read('slides/' + id + '.md')
  const output = 'dist/' + id
  const pages = source.split(/\n(?=---\nlayout:)/)
  const html = read(output + '/index.html')
  const prefix = base + id + '/'
  assert.ok(html.includes('src="' + prefix + 'assets/'), id + ' entry script')
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)) {
    assert.ok(path.startsWith(prefix), id + ' unexpected asset path: ' + path)
  }
  assert.equal(pages.length, Number(count), id + ' page count')
  assert.ok(pages[0].includes('# ' + title + '\n'), id + ' title')
  for (const [index, page] of pages.entries()) {
    assert.match(page, /<!--[\s\S]*?\S[\s\S]*?-->/, id + ' notes on page ' + (index + 1))
  }
  console.log(id, pages.length, 'pages')
}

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
