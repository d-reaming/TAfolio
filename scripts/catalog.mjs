import { closeSync, existsSync, lstatSync, openSync, readFileSync, readdirSync, readSync } from 'node:fs'
import { join } from 'node:path'
import { bvidPattern, byOrder, projectIssues, validKey } from './rules.mjs'

export function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''))
  } catch (error) {
    throw new Error(path + ' 无法读取，请检查文件和 JSON 格式。' + error.message)
  }
}

export function validWebp(bytes, size = bytes.length) {
  return size >= 24 && bytes.toString('ascii', 0, 4) === 'RIFF' &&
    bytes.toString('ascii', 8, 12) === 'WEBP' && bytes.readUInt32LE(4) + 8 === size &&
    ['VP8 ', 'VP8L', 'VP8X'].includes(bytes.toString('ascii', 12, 16))
}

function checkImage(path) {
  if (!existsSync(path)) return '缺少图片'
  const file = lstatSync(path)
  if (!file.isFile()) return '图片路径无效'
  const header = Buffer.alloc(16)
  const handle = openSync(path, 'r')
  try {
    readSync(handle, header)
    return validWebp(header, file.size) ? '' : '图片不完整或不是 WebP'
  } finally { closeSync(handle) }
}

export function imageFiles(p) {
  const originals = new Set([p.cover, ...p.shots.flatMap(s => s.compare ? [s.image, s.compare.image] : [s.image])])
  if (p.hero) originals.add(p.hero.image)
  return ['covers/' + p.cover + '.webp', ...Array.from(originals, k => 'studies/' + k + '.webp')]
}

export function validateCatalog(projects, reel, draftId) {
  const errors = []
  const ids = new Set()
  const times = new Map()
  for (const p of projects) {
    const prefix = p.id + ' · '
    if (ids.has(p.id)) errors.push(prefix + '网址代号重复')
    ids.add(p.id)
    const issues = projectIssues(p, reel, p.id === draftId)
    errors.push(...issues.map(s => prefix + s))
    if (issues.length || (p.video && p.video !== reel.bvid)) continue
    for (const c of p.chapters ?? []) {
      if (times.has(c.at)) errors.push(prefix + '集锦第 ' + c.at + ' 秒已被 ' + times.get(c.at) + ' 使用')
      times.set(c.at, p.id)
    }
  }
  if (errors.length) throw new Error(errors.join('\n'))
}

// Old image names retain their public URLs. A new work owns all its media under works/<id>/.
// Only referenced images are emitted, so old revisions and drafts never enter the website.
export function collectAssets(projects, root, staging = new Map()) {
  const assets = new Map()
  const missing = new Set()
  for (const p of projects) {
    for (const file of imageFiles(p)) {
      const [kind, id, name] = file.split('/')
      const path = staging.get(file) || (name
        ? join(root, 'works', id, kind, name)
        : join(root, 'public', 'images', kind, id))
      const issue = checkImage(path)
      if (issue) missing.add(p.id + ' · ' + issue + ' ' + file)
      else if (name) assets.set('images/' + file, path)
    }
  }
  if (missing.size) throw new Error([...missing].join('\n'))
  return assets
}

export function readCatalog(root = process.cwd()) {
  const reel = readJson(join(root, 'src/data/reel.json'))
  if (!bvidPattern.test(reel?.bvid) || !Number.isSafeInteger(reel.seconds) || reel.seconds <= 0) {
    throw new Error('请检查 src/data/reel.json 中的集锦 BV 号和时长。')
  }
  const folder = join(root, 'works')
  const projects = []
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue
    if (!entry.isDirectory()) {
      if (entry.name.endsWith('.json')) throw new Error('请放入 works/作品代号/project.json 目录结构。' + entry.name)
      continue
    }
    const file = join(folder, entry.name, 'project.json')
    if (!validKey(entry.name)) throw new Error('作品目录名无效。' + entry.name)
    const data = readJson(file)
    if (!data || data.id !== entry.name) throw new Error(file + ' 的 id 必须与目录名一致')
    projects.push(data)
  }
  if (!projects.length) throw new Error('works 下没有作品，请检查项目目录。')
  validateCatalog(projects, reel)
  return { projects: projects.sort(byOrder), assets: collectAssets(projects, root), reel }
}
