const MODES = [
  { id: 'zhuyin', label: '注音', desc: 'Zhuyin only' },
  { id: 'pinyin', label: '拼音', desc: 'Pinyin only' },
  { id: 'both', label: '雙拼', desc: 'Both' },
  { id: 'all', label: '全部', desc: 'All + English' },
];

const COLORS = {
  active: '#E8915A',
  inactive: '#fff',
  border: '#E8D5C4',
  text: '#5C3D2E',
  activeText: '#fff',
};

export default function AnnotationToggle({ mode, setMode }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      gap: 6,
      padding: '12px 16px',
      flexWrap: 'wrap',
    }}>
      {MODES.map(m => (
        <button
          key={m.id}
          onClick={() => setMode(m.id)}
          title={m.desc}
          style={{
            padding: '6px 16px',
            borderRadius: 20,
            border: `2px solid ${mode === m.id ? COLORS.active : COLORS.border}`,
            background: mode === m.id ? COLORS.active : COLORS.inactive,
            color: mode === m.id ? COLORS.activeText : COLORS.text,
            fontFamily: 'Noto Serif TC, serif',
            fontSize: 15,
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.15s',
          }}
        >
          {m.label}
        </button>
      ))}
      <span style={{
        alignSelf: 'center',
        fontSize: 12,
        color: '#9B7A6A',
        fontStyle: 'italic',
      }}>
        {MODES.find(m => m.id === mode)?.desc}
      </span>
    </div>
  );
}
