const C = {
  orange: '#E8915A',
  brown: '#5C3D2E',
  gold: '#D4A843',
  cardBg: '#fff',
  shadow: '0 2px 12px rgba(92,61,46,0.08)',
};

const LEVEL_COLORS = {
  Beginner: { bg: '#E8F5E9', color: '#2E7D32' },
  Elementary: { bg: '#E3F2FD', color: '#1565C0' },
  Intermediate: { bg: '#FFF3E0', color: '#E65100' },
};

export default function StoryLibrary({ stories, onSelect }) {
  return (
    <div style={{ maxWidth: 540, margin: '0 auto', padding: '12px 12px 80px' }}>
      <div style={{
        textAlign: 'center',
        padding: '12px 0 16px',
        fontFamily: 'Noto Serif TC, serif',
      }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: C.brown }}>📚 Story Library</div>
        <div style={{ fontSize: 13, color: '#9B7A6A', marginTop: 4, fontFamily: 'Nunito, sans-serif' }}>
          {stories.length} stories ready — tap any card!
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {stories.map(story => {
          const lvl = LEVEL_COLORS[story.level] || LEVEL_COLORS.Beginner;
          return (
            <button
              key={story.id}
              onClick={() => onSelect(story)}
              style={{
                background: C.cardBg,
                borderRadius: 14,
                boxShadow: C.shadow,
                border: '2px solid transparent',
                padding: '14px 12px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'border-color 0.15s, box-shadow 0.15s',
                fontFamily: 'Nunito, sans-serif',
                position: 'relative',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = C.orange;
                e.currentTarget.style.boxShadow = '0 4px 18px rgba(232,145,90,0.2)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.boxShadow = C.shadow;
              }}
            >
              <div style={{
                fontFamily: 'Noto Serif TC, serif',
                fontSize: 18,
                fontWeight: 700,
                color: C.brown,
                marginBottom: 4,
                lineHeight: 1.3,
              }}>
                {story.title}
              </div>
              <div style={{
                fontSize: 11,
                color: '#9B7A6A',
                marginBottom: 8,
                lineHeight: 1.4,
              }}>
                {story.titleEn}
              </div>
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{
                  display: 'inline-block',
                  padding: '2px 8px',
                  borderRadius: 10,
                  fontSize: 10,
                  fontWeight: 700,
                  background: lvl.bg,
                  color: lvl.color,
                }}>
                  {story.level}
                </span>
                {story.isStub && (
                  <span style={{
                    display: 'inline-block',
                    padding: '2px 8px',
                    borderRadius: 10,
                    fontSize: 10,
                    fontWeight: 700,
                    background: '#FFF3E0',
                    color: '#E8915A',
                  }}>
                    ✨ AI
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
