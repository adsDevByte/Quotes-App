import { useState, useEffect, useCallback } from 'react'
import { getQuotes } from './api'
import Hero from './components/Hero'
import QuoteCard from './components/QuoteCard'
import Pagination from './components/Pagination'
import Skeleton from './components/Skeleton'

export default function App() {
  const [quotes, setQuotes]         = useState([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)
  const [page, setPage]             = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalItems, setTotalItems] = useState(0)
  const [searchInput, setSearchInput] = useState('')
  const [query, setQuery]           = useState('')

  const load = useCallback(async (pg, q) => {
    setLoading(true)
    setError(null)
    try {
      const r = await getQuotes({ page: pg, limit: 12, query: q })
      setQuotes(r.quotes)
      setTotalPages(r.totalPages)
      setTotalItems(r.totalItems)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load(page, query) }, [page, query, load])

  const handleSearch = (e) => {
    e.preventDefault()
    setPage(1)
    setQuery(searchInput.trim())
  }

  const handlePageChange = (p) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div style={{ maxWidth: 1140, margin: '0 auto', padding: '48px 24px 96px' }}>

      {/* ── Top bar ── */}
      <div style={{
        display: 'flex', alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginBottom: 40, gap: 16, flexWrap: 'wrap',
      }}>
        <div>
          <p style={{
            fontSize: 11, fontWeight: 500,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--accent)', marginBottom: 6,
          }}>
            FreeAPI · Quotes
          </p>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 42, fontWeight: 700,
            letterSpacing: '-0.02em', lineHeight: 1.1,
            color: 'var(--text)',
          }}>
            Quotable
          </h1>
          {totalItems > 0 && (
            <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 6 }}>
              {totalItems.toLocaleString()} quotes
            </p>
          )}
        </div>

        {/* search */}
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8 }}>
          <input
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            placeholder="Search quotes or authors…"
            style={{
              background: 'var(--bg2)',
              border: '1px solid var(--border2)',
              borderRadius: 8, padding: '10px 16px',
              color: 'var(--text)', fontSize: 13,
              fontFamily: 'DM Sans, sans-serif',
              outline: 'none', width: 240,
              transition: 'border-color 0.2s',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
          />
          <button type="submit" style={{
            background: 'var(--bg3)',
            border: '1px solid var(--border2)',
            borderRadius: 8, padding: '10px 18px',
            color: 'var(--text)', fontSize: 13,
            fontFamily: 'DM Sans, sans-serif', fontWeight: 500,
            cursor: 'pointer', transition: 'border-color 0.2s',
          }}>
            Search
          </button>
          {query && (
            <button type="button" onClick={() => { setQuery(''); setSearchInput(''); setPage(1) }} style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: 8, padding: '10px 14px',
              color: 'var(--muted)', fontSize: 13,
              fontFamily: 'DM Sans, sans-serif',
              cursor: 'pointer',
            }}>
              ✕
            </button>
          )}
        </form>
      </div>

      {/* ── Hero generator ── */}
      <Hero />

      {/* ── Section heading ── */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 16,
        marginBottom: 24,
      }}>
        <h2 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: 22, fontWeight: 500, color: 'var(--text)',
        }}>
          {query ? `Results for "${query}"` : 'All Quotes'}
        </h2>
        {!loading && (
          <span style={{
            fontSize: 12, color: 'var(--muted)',
            border: '1px solid var(--border)',
            borderRadius: 20, padding: '2px 10px',
          }}>
            Page {page} of {totalPages}
          </span>
        )}
      </div>

      {/* ── Error ── */}
      {error && (
        <div style={{
          background: '#1a0808',
          border: '1px solid rgba(200,80,80,0.2)',
          borderRadius: 10, padding: '16px 20px',
          color: '#e08080', fontSize: 14, marginBottom: 24,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span>{error}</span>
          <button onClick={() => load(page, query)} style={{
            background: 'none', border: 'none',
            color: 'var(--accent)', cursor: 'pointer', fontWeight: 500, fontSize: 13,
          }}>
            Retry
          </button>
        </div>
      )}

      {/* ── Grid ── */}
      {loading ? (
        <Skeleton />
      ) : quotes.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '80px 0',
          color: 'var(--muted)',
        }}>
          <p style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 24, fontStyle: 'italic', marginBottom: 8,
          }}>
            No quotes found
          </p>
          <p style={{ fontSize: 14 }}>Try a different search term</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 18,
        }}>
          {quotes.map((q, i) => (
            <QuoteCard key={q._id || q.id || i} quote={q} index={i} />
          ))}
        </div>
      )}

      {/* ── Pagination ── */}
      {!loading && !error && (
        <Pagination page={page} totalPages={totalPages} onChange={handlePageChange} />
      )}

    </div>
  )
}
