import { readCatalog } from './catalog.mjs'

try {
  const { projects } = readCatalog()
  const shots = projects.flatMap(p => p.shots)
  const chapters = projects.flatMap(p => p.chapters ?? [])
  console.log('作品检查通过。%d 个作品，%d 张图，%d 组对比，%d 个视频片段。',
    projects.length, shots.length, shots.filter(s => s.compare).length, chapters.length)
} catch (error) {
  console.error('作品检查未通过\n' + error.message)
  process.exitCode = 1
}
