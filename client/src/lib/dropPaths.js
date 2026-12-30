// 桌面端可能同时给出原生路径和同一批文件的 URL；不要拼在一起重复导入。
export function dropPaths(dataTransfer) {
  const native = [...(dataTransfer?.files || [])]
    .map((file) => file.path)
    .filter((value) => typeof value === 'string' && /^(?:\/|[a-z]:[\\/]|\\\\)/i.test(value))
  if (native.length) return [...new Set(native)]
  const urls = String(dataTransfer?.getData?.('text/uri-list') || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => /^file:/i.test(line))
  return [...new Set(urls)]
}

const skipLabels = new Map([
  ['invalid-path', '路径无效'],
  ['not-found', '找不到文件或文件夹'],
  ['duplicate', '已在媒体库中'],
  ['overlap', '与已添加的文件夹重叠'],
  ['unsupported', '不支持的音频格式'],
])

export function importSummary({ added = 0, skipped = [] }) {
  const parts = added ? [`已导入 ${added} 项`] : []
  if (skipped.length) {
    const reasons = new Set(skipped.map(({ reason }) => skipLabels.get(reason) || '导入失败'))
    parts.push(`跳过 ${skipped.length} 项：${[...reasons].join('、')}`)
  }
  return parts.join('；') || '未导入任何项目'
}
