const BASE = 'https://api.freeapi.app/api/v1/public/quotes'

export const getQuotes = async ({ page = 1, limit = 12, query = '' } = {}) => {
  const params = new URLSearchParams({ page, limit })
  if (query) params.set('query', query)
  const res = await fetch(`${BASE}?${params}`)
  const json = await res.json()
  if (!res.ok) throw new Error(json.message || 'Failed to fetch quotes')
  return {
    quotes:     json?.data?.data       || [],
    totalPages: json?.data?.totalPages || 1,
    page:       json?.data?.page       || 1,
    totalItems: json?.data?.totalItems || 0,
  }
}

export const getRandomQuote = async () => {
  const res = await fetch(`${BASE}/quote/random`)
  const json = await res.json()
  if (!res.ok) throw new Error('Failed to fetch random quote')
  return json?.data || null
}
