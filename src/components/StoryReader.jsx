import AnnotationToggle from './AnnotationToggle.jsx';

const C = {
  orange: '#E8915A',
  brown: '#5C3D2E',
  cream: '#FDF6EC',
  border: '#E8D5C4',
};

function CharBlock({ char, mode }) {
  const isPunct = !char.py && !char.zy;
  if (isPunct) {
    return (
      <span style={{
        fontSize: 22, color: C.brown, lineHeight: 1.5,
        fontFamily: 'Noto Serif TC, serif',
        alignSelf: 'flex-end', marginBottom: 4,
      }}>
        {char.ch}
      </span>
    );
  }

  return (
    <span style={{
      display: 'inline-flex', flexDirection: 'column',
      alignItems: 'center', margin: '0 3px', verticalAlign: 'bottom',
    }}>
      {(mode === 'zhuyin' || mode === 'both' || mode === 'all') && (
        <span style={{
          fontSize: 10, color: '#9B7A6A', lineHeight: 1.3,
          fontFamily: 'Noto Serif TC, serif', whiteSpace: 'nowrap',
        }}>
          {char.zy}
        </span>
      )}
      {(mode === 'pinyin' || mode === 'both' || mode === 'all') && (
        <span style={{
          fontSize: 10, color: '#7A6A5A', lineHeight: 1.3,
          fontFamily: 'Nunito, sans-serif', whiteSpace: 'nowrap',
        }}>
          {char.py}
        </span>
      )}
      <span style={{
        fontSize: 22, color: C.brown, fontFamily: 'Noto Serif TC, serif',
        lineHeight: 1.3,
      }}>
        {char.ch}
      </span>
      {mode === 'all' && char.en && (
        <span style={{
          fontSize: 8, color: '#B0876A', lineHeight: 1.3,
          fontFamily: 'Nunito, sans-serif', whiteSpace: 'nowrap',
        }}>
          {char.en}
        </span>
      )}
    </span>
  );
}

export default function StoryReader({ story, mode, setMode, onStartQuiz }) {
  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '12px 12px 80px' }}>
      <div style={{ textAlign: 'center', padding: '16px 0 4px' }}>
        <div style={{
          fontFamily: 'Noto Serif TC, serif', fontSize: 26,
          fontWeight: 700, color: C.brown,
        }}>
          {story.title}
        </div>
        <div style={{
          fontSize: 13, color: '#9B7A6A',
          fontFamily: 'Nunito, sans-serif', marginTop: 2,
        }}>
          {story.titleEn}
        </div>
        {story.titlePinyin && (
          <div style={{
            fontSize: 12, color: '#B0876A',
            fontFamily: 'Nunito, sans-serif', marginTop: 2,
          }}>
            {story.titlePinyin}
          </div>
        )}
      </div>

      <AnnotationToggle mode={mode} setMode={setMode} />

      <div style={{ padding: '4px 8px' }}>
        {story.sentences.map((sentence, i) => (
          <div key={i} style={{
            background: '#fff', borderRadius: 12,
            boxShadow: '0 2px 10px rgba(92,61,46,0.06)',
            padding: '14px 16px', marginBottom: 10,
          }}>
            <div style={{
              display: 'flex', flexWrap: 'wrap',
              alignItems: 'flex-end', gap: 2, marginBottom: 8,
            }}>
              {sentence.chars.map((char, j) => (
                <CharBlock key={j} char={char} mode={mode} />
              ))}
            </div>
            <div style={{
              fontSize: 12, color: '#9B7A6A',
              fontFamily: 'Nunito, sans-serif', fontStyle: 'italic',
              borderTop: '1px solid #F0E4D8', paddingTop: 6,
            }}>
              {sentence.en}
            </div>
          </div>
        ))}
      </div>

      {story.quiz && story.quiz.length > 0 && (
        <div style={{ textAlign: 'center', padding: '12px 0' }}>
          <button
            onClick={onStartQuiz}
            style={{
              padding: '12px 32px', borderRadius: 24, border: 'none',
              background: C.orange, color: '#fff',
              fontFamily: 'Nunito, sans-serif', fontSize: 15,
              fontWeight: 700, cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(232,145,90,0.35)',
            }}
          >
            🎮 Start Quiz
          </button>
        </div>
      )}
    </div>
  );
}
