export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  const pages = []
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 2 && i <= page + 2)) {
      pages.push(i)
    } else if (pages[pages.length - 1] !== '…') {
      pages.push('…')
    }
  }

  const Btn = ({ label, target, active, disabled }) => (
    <button
      onClick={() => !disabled && !active && onChange(target)}
      disabled={disabled}
      style={{
        minWidth: 38, height: 38,
        borderRadius: 8,
        border: active
          ? '1px solid var(--accent)'
          : '1px solid rgba(255,255,255,0.08)',
        background: active ? 'var(--accent)' : 'transparent',
        color: active ? '#0c0b09' : disabled ? 'var(--muted)' : 'var(--text)',
        fontFamily: 'DM Sans, sans-serif',
        fontWeight: active ? 600 : 400,
        fontSize: 13,
        cursor: disabled || active ? 'default' : 'pointer',
        opacity: disabled ? 0.35 : 1,
        transition: 'all 0.18s',
        padding: '0 10px',
      }}
    >
      {label}
    </button>
  )

  return (
    <div style={{
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', gap: 6,
      marginTop: 52, flexWrap: 'wrap',
    }}>
      <Btn label="← Prev" target={page - 1} disabled={page === 1} />
      {pages.map((p, i) =>
        p === '…'
          ? <span key={`d${i}`} style={{ color: 'var(--muted)', fontSize: 13, padding: '0 4px' }}>…</span>
          : <Btn key={p} label={p} target={p} active={p === page} />
      )}
      <Btn label="Next →" target={page + 1} disabled={page === totalPages} />
    </div>
  )
}
