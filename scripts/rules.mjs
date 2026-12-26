// The editor and the build use the same checks. Only image stems, never paths to a user's files.
export const keyPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
export const bvidPattern = /^BV[a-zA-Z0-9]{10}$/
export const maxFeatured = 5
export const maxSlides = 3
export const byOrder = (a, b) => a.order - b.order || a.id.localeCompare(b.id, 'en')

export function validKey(value) {
  return typeof value === 'string' && value.length <= 64 && keyPattern.test(value) &&
    !/^(?:con|prn|aux|nul|com[0-9]|lpt[0-9]|draft)$/i.test(value)
}

export function parseVideo(value) {
  const input = value.trim()
  if (bvidPattern.test(input)) return input
  try {
    const url = new URL(input)
    if (url.protocol !== 'https:' || !/^(?:(?:www|m)\.)?bilibili\.com$/.test(url.hostname)) return ''
    const match = /^\/video\/(BV[a-zA-Z0-9]{10})\/?$/.exec(url.pathname)
    return match?.[1] || ''
  } catch {
    return ''
  }
}

export function parseSeconds(value) {
  const text = value.trim()
  if (/^\d+$/.test(text)) return Number(text)
  const match = /^(\d+)[:：]([0-5]\d)$/.exec(text)
  return match ? Number(match[1]) * 60 + Number(match[2]) : NaN
}

const filled = s => typeof s === 'string' && !!s.trim()
const hasItems = v => Array.isArray(v) && v.length > 0

export function projectIssues(p, reel, draft = false) {
  const issues = []
  const requireText = (value, field) => {
    if (!filled(value)) issues.push('请填写' + field)
  }
  function media(value, label) {
    if (!filled(value)) return issues.push('请选择' + label)
    const bits = value.split('/')
    if (bits.length > 2 || !validKey(bits.at(-1)) ||
        (bits.length === 2 && bits[0] !== p.id && !(draft && bits[0] === 'draft'))) {
      issues.push(label + '的图片编号不正确')
    }
  }
  if (!validKey(p.id)) issues.push('网址代号请用小写英文、数字和中划线，最多 64 个字符')
  if (!Number.isSafeInteger(p.order)) issues.push('作品顺序需要填整数')
  requireText(p.title, '作品名称')
  if (!filled(p.category) || p.category.trim() === '全部') issues.push('请选择分类，或填写新分类名')
  if (!hasItems(p.tools) || !p.tools.every(filled)) issues.push('请填写使用的引擎或工具')
  requireText(p.description, '卡片简介')
  requireText(p.role, '负责内容')
  requireText(p.credit, '制作说明')
  media(p.cover, '封面')
  if (p.featured !== undefined && !Number.isSafeInteger(p.featured)) issues.push('精选顺序需要填整数')
  if (p.hero !== undefined) {
    if (!Number.isSafeInteger(p.hero?.order)) issues.push('轮播顺序需要填整数')
    media(p.hero?.image, '轮播图')
  }
  if (p.skill !== undefined) {
    requireText(p.skill?.name, '技术方向')
    requireText(p.skill?.tools, '技术与项目中的工具说明')
  }
  if (p.demo !== undefined && p.demo !== 'strafe') issues.push('互动演示类型无效')
  if (p.source !== undefined) {
    requireText(p.source?.label, '外部链接名称')
    try {
      const url = new URL(p.source?.url)
      if (url.protocol !== 'https:' || url.username || url.password) throw new Error()
    } catch { issues.push('外部链接须使用完整的 HTTPS 地址') }
  }
  if (!hasItems(p.shots)) issues.push('至少添加一张作品图')
  else {
    const seen = new Set()
    p.shots.forEach((s, i) => {
      const label = '图 ' + (i + 1)
      media(s?.image, label)
      requireText(s?.title, label + '的标题')
      requireText(s?.caption, label + '的说明')
      if (s?.portrait !== undefined && typeof s.portrait !== 'boolean') issues.push(label + '的竖图选项无效')
      if (filled(s?.title) && seen.has(s.title)) issues.push(label + '的标题与前面的图片重复')
      seen.add(s?.title)
      if (s?.compare !== undefined) {
        media(s.compare?.image, label + '的对比图')
        requireText(s.compare?.left, label + '的左侧标签')
        requireText(s.compare?.right, label + '的右侧标签')
        if (s.compare?.image === s.image) issues.push(label + '的两张对比图相同')
      }
    })
  }
  if (!hasItems(p.notes)) issues.push('至少添加一条技术拆解')
  else {
    const seen = new Set()
    p.notes.forEach((note, i) => {
      const label = '技术拆解 ' + (i + 1)
      if (!Array.isArray(note) || note.length !== 2 || !note.every(filled)) issues.push('请补全' + label + '的标题和正文')
      else if (seen.has(note[0])) issues.push(label + '的标题与前面重复')
      seen.add(note?.[0])
    })
  }
  if (p.video !== undefined && (typeof p.video !== 'string' || !bvidPattern.test(p.video))) {
    issues.push('请粘贴 B 站标准视频链接或 BV 号')
  }
  if (p.chapters !== undefined || p.video !== undefined) {
    if (!hasItems(p.chapters)) issues.push('请至少填写一个视频片段')
    else {
      let last = -1
      for (const [i, c] of p.chapters.entries()) {
        const label = '视频片段 ' + (i + 1)
        requireText(c?.title, label + '的名称')
        if (!Number.isSafeInteger(c?.at) || c.at < 0) issues.push(label + '的起点请用秒数或分:秒')
        else if (c.at <= last) issues.push('视频片段起点需要按时间递增')
        else if ((!p.video || p.video === reel.bvid) && c.at >= reel.seconds) issues.push(label + '超出了作品集锦时长')
        last = c?.at
      }
    }
  }
  return issues
}
