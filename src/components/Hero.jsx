import { useState, useCallback } from 'react'
import { getRandomQuote } from '../api'

export default function Hero() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [revealed, setRevealed] = useState(false)

  const fetch = useCallback(async () => {
    setLoading(true)
    setRevealed(false)
    try {
      const data = await getRandomQuote()
      setQuote(data)
      setTimeout(() => setRevealed(true), 50)
    } catch {
      // silent
    } finally {
      setLoading(false)
    }
  }, [])

  const copy = () => {
    if (!quote) return
    navigator.clipboard.writeText(`"${quote.content}" — ${quote.author}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{
      borderRadius: 20,
      border: '1px solid rgba(200,169,106,0.2)',
      background: 'linear-gradient(135deg, #1a1608 0%, #0c0b09 60%, #0e1208 100%)',
      padding: '48px 44px 40px',
      marginBottom: 48,
      position: 'relative',
      overflow: 'hidden',
      minHeight: 220,
    }}>
      {/* decorative bg text */}
      <span style={{
        position: 'absolute', top: -30, right: -10,
        fontFamily: 'Playfair Display, serif',
        fontSize: 240, lineHeight: 1,
        color: 'rgba(200,169,106,0.04)',
        userSelect: 'none', pointerEvents: 'none',
      }}>"</span>

      {/* label */}
      <p style={{
        fontSize: 11, fontWeight: 500,
        letterSpacing: '0.12em', textTransform: 'uppercase',
        color: 'var(--accent)', opacity: 0.7,
        marginBottom: 24,
      }}>
        ✦ Quote Generator
      </p>

      {/* quote display */}
      <div style={{
        minHeight: 80,
        opacity: revealed && quote ? 1 : 0,
        transform: revealed && quote ? 'translateY(0)' : 'translateY(10px)',
        transition: 'opacity 0.4s ease, transform 0.4s ease',
      }}>
        {quote && (
          <>
            <p style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 22, fontStyle: 'italic',
              lineHeight: 1.65, color: 'var(--text)',
              marginBottom: 16, maxWidth: 660,
            }}>
              "{quote.content}"
            </p>
            <p style={{ fontSize: 14, fontWeight: 500, color: 'var(--accent)' }}>
              — {quote.author}
            </p>
          </>
        )}
        {!quote && !loading && (
          <p style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 20, fontStyle: 'italic',
            color: 'rgba(255,255,255,0.15)',
          }}>
            Press the button for a spark of wisdom...
          </p>
        )}
      </div>

      {/* buttons */}
      <div style={{ display: 'flex', gap: 10, marginTop: 28 }}>
        <button onClick={fetch} disabled={loading} style={{
          background: 'var(--accent)',
          border: 'none',
          borderRadius: 8, padding: '10px 22px',
          color: '#0c0b09', fontFamily: 'DM Sans, sans-serif',
          fontWeight: 600, fontSize: 13,
          cursor: loading ? 'not-allowed' : 'pointer',
          opacity: loading ? 0.6 : 1,
          transition: 'opacity 0.2s',
          display: 'flex', alignItems: 'center', gap: 8,
          letterSpacing: '0.02em',
        }}>
          {loading
            ? <><Spin /> Generating...</>
            : quote ? '↺ New quote' : '✦ Generate quote'
          }
        </button>

        {quote && (
          <button onClick={copy} style={{
            background: copied ? 'rgba(200,169,106,0.15)' : 'transparent',
            border: '1px solid rgba(200,169,106,0.25)',
            borderRadius: 8, padding: '10px 18px',
            color: copied ? 'var(--accent)' : 'var(--muted)',
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 500, fontSize: 13,
            cursor: 'pointer', transition: 'all 0.2s',
          }}>
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        )}
      </div>
    </div>
  )
}

function Spin() {
  return (
    <span style={{
      width: 13, height: 13,
      border: '2px solid rgba(0,0,0,0.2)',
      borderTopColor: '#0c0b09',
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
      display: 'inline-block', flexShrink: 0,
    }} />
  )
}
