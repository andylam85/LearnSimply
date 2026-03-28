const COLORS = {
  brown: '#5C3D2E',
  orange: '#E8915A',
  cream: '#FDF6EC',
};

export default function Header({ view, setView, currentStory }) {
  const tabs = [
    { id: 'library', label: '📚 Library' },
    { id: 'reader', label: '📖 Read', disabled: !currentStory },
    { id: 'generator', label: '✨ Generate' },
    { id: 'quiz', label: '🎮 Quiz', disabled: !currentStory },
  ];

  return (
    <header style={{
      background: COLORS.cream,
      borderBottom: `2px solid ${COLORS.orange}`,
      padding: '12px 16px 0',
      textAlign: 'center',
    }}>
      <div style={{ marginBottom: 6 }}>
        <span style={{ fontSize: 28, fontFamily: 'Noto Serif TC, serif', fontWeight: 700, color: COLORS.brown }}>
          LearnSimply
        </span>
        <div style={{ fontSize: 13, color: '#8B6E5A', fontFamily: 'Nunito, sans-serif', marginTop: 2 }}>
          學中文 &middot; Learn Chinese
        </div>
      </div>

      <nav style={{ display: 'flex', justifyContent: 'center', gap: 4, flexWrap: 'wrap' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => !tab.disabled && setView(tab.id)}
            disabled={tab.disabled}
            style={{
              padding: '6px 14px',
              borderRadius: '12px 12px 0 0',
              border: 'none',
              cursor: tab.disabled ? 'not-allowed' : 'pointer',
              fontFamily: 'Nunito, sans-serif',
              fontSize: 13,
              fontWeight: 700,
              background: view === tab.id ? COLORS.orange : 'transparent',
              color: tab.disabled ? '#C4A898' : view === tab.id ? '#fff' : COLORS.brown,
              transition: 'background 0.15s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
