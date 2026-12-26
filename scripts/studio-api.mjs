// This module is used by Vite's local studio only. There is no server in the static site.
import { createHash, randomUUID } from 'node:crypto'
import {
  constants, copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync,
  renameSync, writeFileSync,
} from 'node:fs'
import { dirname, join } from 'node:path'
import { collectAssets, imageFiles, readCatalog, readJson, validateCatalog, validWebp } from './catalog.mjs'

const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/
const draftImage = /^images\/(covers|studies)\/draft\/([a-f0-9]{24}\.webp)$/

function ensureFolder(path) {
  if (!existsSync(path)) mkdirSync(path)
  if (!lstatSync(path).isDirectory()) throw new Error('目标不是普通目录，已停止写入。')
}

function writeJson(file, data) {
  const pending = join(dirname(file), '.writing-' + randomUUID())
  writeFileSync(pending, JSON.stringify(data, null, 2) + '\n', { flag: 'wx' })
  renameSync(pending, file)
}

function webp(data) {
  const prefix = 'data:image/webp;base64,'
  if (typeof data !== 'string' || !data.startsWith(prefix)) throw new Error('图片需要转换为 WebP。')
  const buffer = Buffer.from(data.slice(prefix.length), 'base64')
  if (!validWebp(buffer)) throw new Error('图片不完整，请重新选择。')
  return buffer
}

export function studioStore(root) {
  const local = join(root, '.studio')
  const drafts = join(local, 'drafts')
  function init() {
    ensureFolder(local)
    ensureFolder(drafts)
  }
  function getDraft(key, revision) {
    if (typeof key !== 'string' || !uuid.test(key)) throw new Error('无法识别草稿。')
    const file = join(drafts, key + '.json')
    const saved = existsSync(file) ? readJson(file) : null
    if (saved?.revision !== revision) throw new Error('这份草稿已在其他窗口更新。请回到列表重新打开。')
    return { file, saved }
  }
  function archive(file, tag) {
    ensureFolder(join(local, 'history'))
    renameSync(file, join(local, 'history', tag + '-' + randomUUID() + '.json'))
  }

  return {
    list() {
      if (!existsSync(drafts)) return []
      return readdirSync(drafts).filter(name => name.endsWith('.json') && uuid.test(name.slice(0, -5)))
        .map(file => readJson(join(drafts, file))).sort((a, b) => b.updated - a.updated)
    },
    save({ key, revision, original, form }) {
      init()
      const { file, saved } = getDraft(key, revision)
      if (!form || typeof form !== 'object') throw new Error('缺少草稿内容。')
      const doc = { key, revision: randomUUID(), updated: Date.now(), original: saved ? saved.original : original, form }
      writeJson(file, doc)
      return { revision: doc.revision, updated: doc.updated }
    },
    archive({ key, revision }) {
      const { file, saved } = getDraft(key, revision)
      if (!saved) throw new Error('找不到这份草稿。')
      archive(file, 'draft')
      return {}
    },
    media({ image, cover }) {
      const variants = { studies: webp(image), covers: webp(cover) }
      const stem = createHash('sha256').update(variants.studies).digest('hex').slice(0, 24)
      init()
      for (const [kind, bytes] of Object.entries(variants)) {
        const dir = join(local, kind)
        ensureFolder(dir)
        const file = join(dir, stem + '.webp')
        if (!existsSync(file)) writeFileSync(file, bytes, { flag: 'wx' })
      }
      return { image: 'draft/' + stem }
    },
    commit({ key, revision, project }) {
      const { saved, file } = getDraft(key, revision)
      if (!saved || !project) throw new Error('请先保存草稿。')
      const { projects, reel } = readCatalog(root)
      const existing = projects.find(p => p.id === project.id)
      if (saved.original) {
        if (saved.original.id !== project.id || JSON.stringify(existing) !== JSON.stringify(saved.original)) {
          throw new Error('原作品已更新或网址发生了变化。为避免覆盖，请重新打开原作品再编辑。')
        }
      } else if (existing) throw new Error('网址代号已被使用，请换一个。')

      const rest = projects.filter(p => p !== existing)
      validateCatalog([...rest, project], reel, project.id)
      const staged = new Map()
      for (const name of imageFiles(project)) {
        const match = draftImage.exec('images/' + name)
        if (match) staged.set(name.replace('/draft/', '/' + project.id + '/'), join(local, match[1], match[2]))
        else if (name.includes('/draft/')) throw new Error('无法识别草稿图片。')
      }
      const publish = name => name.replace(/^draft\//, project.id + '/')
      project.cover = publish(project.cover)
      if (project.hero) project.hero.image = publish(project.hero.image)
      for (const shot of project.shots) {
        shot.image = publish(shot.image)
        if (shot.compare) shot.compare.image = publish(shot.compare.image)
      }
      validateCatalog([...rest, project], reel)
      collectAssets([project], root, staged)

      const directory = join(root, 'works', project.id)
      if (!existing && existsSync(directory)) throw new Error('已存在同名作品目录，请换个网址代号。')
      const dest = existing ? directory : join(root, 'works', '.pending-' + randomUUID())
      ensureFolder(dest)
      for (const [fileName, source] of staged) {
        const [kind, , name] = fileName.split('/')
        const dir = join(dest, kind)
        ensureFolder(dir)
        const target = join(dir, name)
        if (!existsSync(target)) copyFileSync(source, target, constants.COPYFILE_EXCL)
        else if (!lstatSync(target).isFile() || !readFileSync(target).equals(readFileSync(source))) {
          throw new Error('遇到同名的不同图片，已停止写入。')
        }
      }
      // Write metadata last. New works appear in one directory rename.
      if (existing) {
        ensureFolder(join(local, 'history'))
        writeJson(join(local, 'history', existing.id + '-' + randomUUID() + '.json'), existing)
      }
      writeJson(join(dest, 'project.json'), project)
      if (!existing) renameSync(dest, directory)
      archive(file, 'saved')
      return { id: project.id }
    },
  }
}

async function readRequest(req, max) {
  const chunks = []
  let total = 0
  for await (const chunk of req) {
    total += chunk.length
    if (total > max) throw new Error('文件过大，请换一张较小的图片。')
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

export function studioApi(root, base, refresh) {
  const store = studioStore(root)
  const api = base + 'studio-api/'
  return async (req, res, next) => {
    const path = (req.url ?? '').split('?')[0]
    const media = path.startsWith(base) && draftImage.exec(path.slice(base.length))
    if (!media && !path.startsWith(api)) return next()
    const host = req.headers.host ?? ''
    const origin = 'http://' + host
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin')
    if (!/^127\.0\.0\.1:\d+$/.test(host) || req.socket.remoteAddress !== '127.0.0.1') {
      res.writeHead(403).end()
      return
    }
    if (media) {
      const path = join(root, '.studio', media[1], media[2])
      if (!existsSync(path)) return res.writeHead(404).end()
      res.writeHead(200, { 'Content-Type': 'image/webp' }).end(readFileSync(path))
      return
    }
    const action = path.slice(api.length)
    if (req.method !== 'POST' || req.headers.origin !== origin || req.headers['x-portfolio'] !== 'studio' ||
        req.headers['content-type'] !== 'application/json' || !Object.hasOwn(store, action)) {
      res.writeHead(403).end()
      return
    }
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    try {
      const body = await readRequest(req, action === 'media' ? 12 * 1024 * 1024 : 1024 * 1024)
      const result = store[action](body)
      if (action === 'commit') refresh()
      res.end(JSON.stringify(result))
    } catch (error) {
      res.statusCode = 400
      res.end(JSON.stringify({ error: error.message }))
    }
  }
}
