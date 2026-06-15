export function formatTime(ts) {
  if (!ts) return ''
  const d = new Date(ts)
  const now = new Date()
  const diff = now - d
  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`
  if (diff < 604800000) return `${Math.floor(diff / 86400000)} 天前`
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

const RECENT_READ_KEY = 'story_recent_read'
const MAX_RECENT = 20

export function getRecentReads() {
  try {
    const data = localStorage.getItem(RECENT_READ_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function addRecentRead(story) {
  const list = getRecentReads()
  const index = list.findIndex((s) => s.id === story.id)
  if (index !== -1) {
    list.splice(index, 1)
  }
  const item = {
    id: story.id,
    title: story.title,
    locked: story.locked,
    participantCount: story.participantCount,
    maxParticipants: story.maxParticipants,
    entryCount: story.entryCount,
    totalChars: story.totalChars,
    maxChars: story.maxChars,
    updatedAt: story.updatedAt,
    readAt: Date.now()
  }
  list.unshift(item)
  if (list.length > MAX_RECENT) {
    list.splice(MAX_RECENT)
  }
  try {
    localStorage.setItem(RECENT_READ_KEY, JSON.stringify(list))
  } catch {}
  return list
}

export function clearRecentReads() {
  try {
    localStorage.removeItem(RECENT_READ_KEY)
  } catch {}
}
