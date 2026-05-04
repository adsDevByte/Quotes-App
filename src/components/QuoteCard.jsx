import { useState } from 'react'

const COLORS = [
  { bg: '#1a1608', border: 'rgba(200,169,106,0.2)', accent: '#c8a96a' },
  { bg: '#081a12', border: 'rgba(78,158,114,0.2)',  accent: '#4e9e72' },
  { bg: '#0e0e1a', border: 'rgba(106,106,200,0.2)', accent: '#8a8ae8' },
  { bg: '#1a0e0e', border: 'rgba(200,106,106,0.2)', accent: '#e08a8a' },
  { bg: '#0e1a1a', border: 'rgba(106,180,180,0.2)', accent: '#6ab4b4' },
]

export default function QuoteCard({ quote, index }) {
  const [copied, setCopied] = useState(false)
  const [hovered, setHovered] = useState(false)
  const color = COLORS[index % COLORS.length]

  const copy = () => {
    navigator.clipboard.writeText(`"${quote.content}" — ${quote.author}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: color.bg,
        border: `1px solid ${hovered ? color.accent + '55' : color.border}`,
        borderRadius: 'var(--radius)',
        padding: '24px 24px 18px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        animation: `fadeUp 0.5s ease both`,
        animationDelay: `${(index % 12) * 0.04}s`,
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'transform 0.25s ease, border-color 0.25s ease',
        cursor: 'default',
      }}
    >
      {/* big quote mark */}
      <span style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: 64, lineHeight: 0.5,
        color: color.accent, opacity: 0.3,
        userSelect: 'none',
      }}>"</span>

      {/* quote text */}
      <p style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: 16, lineHeight: 1.7,
        fontStyle: 'italic',
        color: 'var(--text)',
        flex: 1,
      }}>
        {quote.content}
      </p>

      {/* footer */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 14,
        borderTop: `1px solid ${color.border}`,
        marginTop: 'auto',
      }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: color.accent }}>
          — {quote.author}
        </span>

        <button onClick={copy} style={{
          background: copied ? color.accent + '22' : 'transparent',
          border: `1px solid ${copied ? color.accent + '55' : 'rgba(255,255,255,0.1)'}`,
          borderRadius: 6, padding: '4px 12px',
          color: copied ? color.accent : 'var(--muted)',
          fontSize: 12, fontFamily: 'DM Sans, sans-serif',
          fontWeight: 500, cursor: 'pointer',
          transition: 'all 0.2s',
        }}>
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}
