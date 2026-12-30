// 搜索命中的时间（包括第 0 秒）优先；仅普通打开时跳过太短或接近结尾的续播进度。
export function episodeStartPosition(saved, duration, startAt) {
  const target = typeof startAt === 'string' && startAt.trim() ? Number(startAt) : startAt
  if (Number.isFinite(target) && target >= 0) return target
  const resume = Number(saved)
  return Number.isFinite(resume) && resume > 5 && (!duration || resume < duration - 10) ? resume : 0
}
