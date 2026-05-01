import { format, formatDistanceToNow, isToday, isYesterday } from 'date-fns'

/**
 * Format a message timestamp for display.
 * - Same day: "14:32"
 * - Yesterday: "Yesterday"
 * - Older: "Apr 28"
 */
export function formatMessageTime(timestamp) {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  if (isToday(date)) return format(date, 'HH:mm')
  if (isYesterday(date)) return 'Yesterday'
  return format(date, 'MMM d')
}

/** Relative time string — "2 minutes ago" */
export function timeAgo(timestamp) {
  if (!timestamp) return ''
  return formatDistanceToNow(new Date(timestamp), { addSuffix: true })
}

/** Return initials from a username for avatar placeholders */
export function getInitials(username = '') {
  return username.substring(0, 2).toUpperCase()
}

/** Return a consistent color class for a username (for avatars) */
const COLORS = [
  'bg-green-600',  'bg-blue-600',  'bg-purple-600',
  'bg-amber-600',  'bg-pink-600',  'bg-cyan-600',
]
export function getUserColor(username = '') {
  const idx = username.charCodeAt(0) % COLORS.length
  return COLORS[idx]
}

/** Format file size to human-readable string */
export function formatFileSize(bytes) {
  if (!bytes) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

/** Check if a file is an image by MIME type */
export function isImageFile(fileType) {
  return fileType?.startsWith('image/')
}

/** Map role string to display label */
export function getRoleLabel(role) {
  const labels = { ADMIN: 'Commander', OFFICER: 'Officer', SOLDIER: 'Soldier' }
  return labels[role] || role
}
