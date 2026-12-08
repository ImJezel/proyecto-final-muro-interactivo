const rtf = new Intl.RelativeTimeFormat('es', { numeric: 'auto', style: 'short' })

const UNIDADES = [
  ['year', 31536000],
  ['month', 2592000],
  ['week', 604800],
  ['day', 86400],
  ['hour', 3600],
  ['minute', 60],
]

// "hace 5 min", "ayer", "hace 2 sem."...
export function tiempoRelativo(fecha, ahora = Date.now()) {
  if (!fecha) return 'justo ahora'
  const segundos = Math.round((new Date(fecha).getTime() - ahora) / 1000)
  if (Math.abs(segundos) < 45) return 'justo ahora'
  const [unidad, tamano] = UNIDADES.find(([, s]) => Math.abs(segundos) >= s) ?? UNIDADES.at(-1)
  return rtf.format(Math.round(segundos / tamano), unidad)
}

export function iniciales(nombreCompleto = '') {
  const partes = nombreCompleto.trim().split(/\s+/).filter(Boolean)
  return ((partes[0]?.[0] ?? '?') + (partes[1]?.[0] ?? '')).toUpperCase()
}

// Color estable por usuario para el avatar.
export function colorAvatar(usuario = '') {
  let hash = 0
  for (const c of usuario) hash = (hash * 31 + c.codePointAt(0)) % 360
  return `hsl(${hash} 70% 45%)`
}
