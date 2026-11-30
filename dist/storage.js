export function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem('kotoba.'+key)) ?? fallback }
  catch { return fallback }
}

export function save(key, value) {
  try { localStorage.setItem('kotoba.'+key, JSON.stringify(value)) } catch {}
}
