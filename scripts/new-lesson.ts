// Tạo thư mục cho một bài học từ templates/lesson.
// Dùng: pnpm lesson 2.5 [ten-ngan]
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseRoadmap, stageLessons } from '../src/roadmap/parse.ts'

const root = resolve(import.meta.dirname, '..')
const lessonsDir = join(root, 'src/lessons')
const templateDir = join(root, 'templates/lesson')

function fail(message: string): never {
  console.error(message)
  process.exit(1)
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replaceAll('đ', 'd')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .slice(0, 5)
    .join('-')
}

const [id, customName] = process.argv.slice(2)
if (!id) fail('Thiếu mã bài. Ví dụ: pnpm lesson 2.5')

const stages = parseRoadmap(readFileSync(join(root, 'ROADMAP.md'), 'utf8'))
const lesson = stages.flatMap(stageLessons).find((item) => item.id === id)
if (!lesson) fail(`Không có bài ${id} trong ROADMAP.md.`)

const existing = readdirSync(lessonsDir).find((name) => name.startsWith(`${id}-`))
if (existing) fail(`Bài ${id} đã có tại src/lessons/${existing}`)

// Phần trước dấu ":" thường là tên chủ đề, phần sau là chi tiết.
const slug = slugify(customName ?? lesson.text.split(':')[0] ?? '')
if (!slug) fail('Không tạo được tên thư mục. Hãy thêm tên ngắn: pnpm lesson 2.5 use-effect')

const target = join(lessonsDir, `${id}-${slug}`)
if (existsSync(target)) fail(`Đã tồn tại: ${target}`)
mkdirSync(target)
for (const file of readdirSync(templateDir)) {
  writeFileSync(join(target, file), readFileSync(join(templateDir, file), 'utf8'))
}

console.log(`Đã tạo src/lessons/${id}-${slug}`)
console.log(`Xem tại /bai/${id} khi pnpm dev đang chạy.`)
