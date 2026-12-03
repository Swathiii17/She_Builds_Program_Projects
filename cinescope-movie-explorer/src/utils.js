export const IMAGE_BASE = 'https://image.tmdb.org/t/p/'

export function posterUrl(path, size = 'w500') {
  return path ? `${IMAGE_BASE}${size}${path}` : ''
}

export function formatRating(value) {
  return typeof value === 'number' ? value.toFixed(1) : 'N/A'
}

export function formatDate(value) {
  if (!value) return 'Release date unavailable'
  return new Date(`${value}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  })
}

export function formatRuntime(minutes) {
  if (!minutes) return 'Runtime unavailable'
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return hours ? `${hours}h ${mins}m` : `${mins}m`
}
