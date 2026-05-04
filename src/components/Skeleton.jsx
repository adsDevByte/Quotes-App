export default function Skeleton() {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: 18,
    }}>
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} style={{
          background: '#141210',
          border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: 14,
          padding: '24px 24px 18px',
          display: 'flex', flexDirection: 'column', gap: 12,
        }}>
          <Bone w={36} h={20} />
          <Bone w="100%" h={12} delay={0.1} />
          <Bone w="85%"  h={12} delay={0.15} />
          <Bone w="70%"  h={12} delay={0.2} />
          <div style={{ marginTop: 8 }}>
            <Bone w={90} h={11} delay={0.25} />
          </div>
        </div>
      ))}
    </div>
  )
}

function Bone({ w, h, delay = 0 }) {
  return (
    <div style={{
      width: w, height: h, borderRadius: 6,
      background: 'linear-gradient(90deg, #1c1a16 25%, #252218 50%, #1c1a16 75%)',
      backgroundSize: '400px 100%',
      animation: `shimmer 1.6s ease infinite`,
      animationDelay: `${delay}s`,
    }} />
  )
}
