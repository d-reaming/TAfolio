import assert from 'node:assert/strict'
import { test } from 'node:test'
import { randomUUID } from 'node:crypto'
import { tmpdir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import {
  copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync,
  realpathSync, rmSync, writeFileSync,
} from 'node:fs'
import { readCatalog, validateCatalog } from './catalog.mjs'
import { parseSeconds, parseVideo, projectIssues, validKey } from './rules.mjs'
import { studioStore } from './studio-api.mjs'

const reel = { bvid: 'BV146ksz3Eou', seconds: 209 }
const project = (id = 'example', image = 'river') => ({
  id, order: 10, title: '示例', category: '渲染', tools: ['Unity'], description: '说明',
  role: '负责内容', credit: '素材来源', cover: image,
  shots: [{ title: '总览', image, caption: '实机效果' }], notes: [['标题', '技术说明']],
})

function workspace(t) {
  const base = realpathSync(tmpdir())
  const root = mkdtempSync(join(base, 'tafolio-test-'))
  t.after(() => {
    // Only remove the private directory created for this test.
    const actual = realpathSync(root)
    assert.equal(actual, root)
    assert.equal(dirname(actual), base)
    assert.ok(/^tafolio-test-[a-zA-Z0-9]+$/.test(basename(actual)))
    rmSync(actual, { recursive: true })
  })
  for (const dir of ['src/data', 'works/example', 'public/images/studies', 'public/images/covers']) {
    mkdirSync(join(root, dir), { recursive: true })
  }
  for (const type of ['studies', 'covers']) {
    const image = 'public/images/' + type + '/river.webp'
    copyFileSync(image, join(root, image))
  }
  writeFileSync(join(root, 'src/data/reel.json'), JSON.stringify(reel))
  writeFileSync(join(root, 'works/example/project.json'), JSON.stringify(project()))
  return { root, store: studioStore(root) }
}

test('网址代号和图片不能逃出作品目录', () => {
  assert.ok(validKey('render-3d'))
  for (const key of ['../bad', 'a/b', '', 'draft', 'PRN', 'nul', 'con', 'lpt1', 'two--words', 'a.b', 'A']) {
    assert.ok(!validKey(key))
  }
  for (const file of ['../river', 'other/river', 'example/../../a', 'draft/river', 'x\\file']) {
    assert.throws(() => validateCatalog([project('example', file)], reel), /图片编号/)
  }
  assert.throws(() => validateCatalog([project(), project()], reel), /代号重复/)
})

test('缺少必要文字、对比图、亮点和无效外链都会被拦住', () => {
  const bad = project()
  bad.description = ' '
  bad.notes = []
  bad.source = { label: '参考', url: 'file:///private' }
  bad.shots[0].compare = { image: '', left: '开', right: '关' }
  const issues = projectIssues(bad, reel).join(' ')
  for (const word of ['简介', '技术拆解', 'HTTPS', '对比图']) assert.ok(issues.includes(word))
})

test('集锦按秒去重和检查边界，独立视频允许与集锦同一时间起播', () => {
  const a = { ...project('a'), chapters: [{ at: 3, title: '一' }] }
  const b = { ...project('b'), chapters: [{ at: 3, title: '二' }] }
  assert.throws(() => validateCatalog([a, b], reel), /已被/)
  assert.throws(() => validateCatalog([{ ...a, chapters: [{ at: reel.seconds, title: '超时' }] }], reel), /时长/)
  assert.throws(() => validateCatalog([{ ...a, chapters: [...a.chapters, { at: 1, title: '更早' }] }], reel), /递增/)
  validateCatalog([a, { ...b, video: 'BV1abcd23456' }], reel)
  assert.equal(parseSeconds('1:02'), 62)
  assert.equal(parseSeconds('62'), 62)
  assert.ok(Number.isNaN(parseSeconds('00:60')))
  assert.equal(parseVideo('https://www.bilibili.com/video/' + reel.bvid + '/?tracking=off'), reel.bvid)
  assert.equal(parseVideo('https://example.org/video/' + reel.bvid), '')
})

test('手工替换的文件须为完整的 WebP 图片', t => {
  const { root } = workspace(t)
  writeFileSync(join(root, 'public/images/studies/river.webp'), 'invalid')
  assert.throws(() => readCatalog(root), /WebP/)
})

test('草稿可恢复、可归档，不进入作品集，旧标签页无法覆盖较新内容', t => {
  const { root, store } = workspace(t)
  const key = randomUUID()
  const first = store.save({ key, form: { title: '草稿' } })
  assert.equal(store.list()[0].form.title, '草稿')
  const next = store.save({ key, ...first, form: { title: '修改' } })
  assert.throws(() => store.save({ key, ...first, form: {} }), /其他窗口/)
  assert.throws(() => store.commit({ key, ...next, project: project() }), /已被使用/)
  assert.equal(readCatalog(root).projects.length, 1)
  store.archive({ key, ...next })
  assert.deepEqual(store.list(), [])
  assert.equal(readCatalog(root).projects[0].title, '示例')
})

test('新增只导出引用到的图片和缩略图，编辑保持原地址并备份', t => {
  const { root, store } = workspace(t)
  const key = randomUUID()
  const data = kind => 'data:image/webp;base64,' + readFileSync(join(root, 'public/images', kind, 'river.webp')).toString('base64')
  const { image } = store.media({ image: data('studies'), cover: data('covers') })
  const p = { ...project('clouds', image), order: 0, featured: 0, hero: { order: 0, image } }
  const draft = store.save({ key, form: p })
  assert.equal(readCatalog(root).assets.size, 0)
  store.commit({ key, ...draft, project: p })
  const { projects, assets } = readCatalog(root)
  assert.deepEqual(projects.map(w => w.id), ['clouds', 'example'])
  assert.equal(assets.size, 2)
  assert.ok([...assets.keys()].every(url => !url.includes('draft')))
  assert.equal(store.list().length, 0)
  const original = projects[0]
  const edit = store.save({ key, form: original, original })
  const changed = { ...original, title: '修改后的标题' }
  assert.throws(() => store.commit({ key, ...edit, project: { ...changed, id: 'moved' } }), /覆盖/)
  store.commit({ key, ...edit, project: changed })
  assert.equal(readCatalog(root).projects[0].title, changed.title)
  assert.ok(readdirSync(join(root, '.studio/history')).some(s => s.startsWith('clouds-')))
})

test('图片缺失或原作品被修改时，保留草稿和磁盘文件', t => {
  const { root, store } = workspace(t)
  const key = randomUUID()
  const draft = store.save({ key, form: {} })
  assert.throws(() => store.commit({ key, ...draft, project: project('new-id', 'missing') }), /缺少图片/)
  assert.ok(!existsSync(join(root, 'works/new-id')))
  const editKey = randomUUID()
  const edit = store.save({ key: editKey, form: {}, original: project() })
  const disk = { ...project(), title: '另一处修改' }
  writeFileSync(join(root, 'works/example/project.json'), JSON.stringify(disk))
  assert.throws(() => store.commit({ key: editKey, ...edit, project: project() }), /覆盖/)
  assert.equal(readCatalog(root).projects[0].title, disk.title)
  assert.equal(store.list().length, 2)
})
