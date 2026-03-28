import { useState } from 'react';

const C = {
  orange: '#E8915A',
  brown: '#5C3D2E',
  cream: '#FDF6EC',
  border: '#E8D5C4',
  green: '#4CAF50',
  red: '#F44336',
};

export default function QuizMode({ story, onBack }) {
  const [quizType, setQuizType] = useState('py');
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const questions = story.quiz || [];

  if (!questions.length) {
    return (
      <div style={{
        textAlign: 'center', padding: 40,
        fontFamily: 'Nunito, sans-serif', color: C.brown,
      }}>
        <div style={{ fontSize: 16 }}>No quiz available for this story.</div>
        <button
          onClick={onBack}
          style={{
            marginTop: 16, padding: '10px 24px', borderRadius: 20,
            border: 'none', background: C.orange, color: '#fff',
            fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito, sans-serif',
          }}
        >
          ← Back to Story
        </button>
      </div>
    );
  }

  const q = questions[current];
  const options = quizType === 'py' ? q.optionsPy : q.optionsZy;
  const correct = quizType === 'py' ? q.correct.py : q.correct.zy;

  function handleSelect(opt) {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === correct) setScore(s => s + 1);
  }

  function handleNext() {
    if (current + 1 >= questions.length) {
      setDone(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
    }
  }

  function handleRestart() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  }

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div style={{
        maxWidth: 400, margin: '0 auto', padding: '40px 20px',
        textAlign: 'center', fontFamily: 'Nunito, sans-serif',
      }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>
          {pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '📚'}
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: C.brown, marginBottom: 8 }}>
          Quiz Complete!
        </div>
        <div style={{ fontSize: 40, fontWeight: 700, color: C.orange, marginBottom: 4 }}>
          {score} / {questions.length}
        </div>
        <div style={{ fontSize: 14, color: '#9B7A6A', marginBottom: 28 }}>
          {pct >= 80 ? '太棒了！ Excellent work!' : pct >= 50 ? '加油！ Good effort!' : '繼續努力！ Keep practising!'}
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={handleRestart}
            style={{
              padding: '10px 20px', borderRadius: 20,
              border: `2px solid ${C.border}`, background: '#fff',
              color: C.brown, fontWeight: 700, cursor: 'pointer',
              fontFamily: 'Nunito, sans-serif',
            }}
          >
            🔄 Try Again
          </button>
          <button
            onClick={onBack}
            style={{
              padding: '10px 20px', borderRadius: 20, border: 'none',
              background: C.orange, color: '#fff', fontWeight: 700,
              cursor: 'pointer', fontFamily: 'Nunito, sans-serif',
            }}
          >
            📖 Back to Story
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: '20px 16px 80px', fontFamily: 'Nunito, sans-serif' }}>
      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <button
          onClick={onBack}
          style={{
            background: 'none', border: 'none', color: C.orange,
            fontWeight: 700, cursor: 'pointer', fontSize: 14,
            fontFamily: 'Nunito, sans-serif',
          }}
        >
          ← Story
        </button>
        <div style={{ fontSize: 13, color: '#9B7A6A' }}>
          {current + 1} / {questions.length}
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {['py', 'zy'].map(t => (
            <button
              key={t}
              onClick={() => { setQuizType(t); setSelected(null); }}
              style={{
                padding: '4px 10px', borderRadius: 12,
                border: `2px solid ${quizType === t ? C.orange : C.border}`,
                background: quizType === t ? C.orange : '#fff',
                color: quizType === t ? '#fff' : C.brown,
                fontFamily: 'Noto Serif TC, serif', fontSize: 12,
                fontWeight: 700, cursor: 'pointer',
              }}
            >
              {t === 'py' ? '拼音' : '注音'}
            </button>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{
        height: 6, background: C.border, borderRadius: 3,
        marginBottom: 24, overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${((current + 1) / questions.length) * 100}%`,
          background: C.orange, borderRadius: 3, transition: 'width 0.3s',
        }} />
      </div>

      {/* Question */}
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{ fontSize: 13, color: '#9B7A6A', marginBottom: 12 }}>
          What is the {quizType === 'py' ? 'Pinyin' : 'Zhuyin'} for this character?
        </div>
        <div style={{
          fontSize: 72, fontFamily: 'Noto Serif TC, serif', fontWeight: 700,
          color: C.brown, background: C.cream, borderRadius: 20,
          padding: '20px 48px', display: 'inline-block',
          boxShadow: '0 4px 20px rgba(92,61,46,0.1)',
        }}>
          {q.ch}
        </div>
      </div>

      {/* Options */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {options.map((opt, i) => {
          const isCorrect = opt === correct;
          const isSelected = opt === selected;
          let bg = '#fff', borderColor = C.border, color = C.brown;
          if (selected !== null) {
            if (isCorrect) { bg = '#E8F5E9'; borderColor = C.green; color = '#2E7D32'; }
            else if (isSelected) { bg = '#FFEBEE'; borderColor = C.red; color = '#C62828'; }
          }
          return (
            <button
              key={i}
              onClick={() => handleSelect(opt)}
              style={{
                padding: '14px 10px', borderRadius: 14,
                border: `2px solid ${borderColor}`,
                background: bg, color,
                fontFamily: 'Nunito, sans-serif', fontSize: 16,
                fontWeight: 700, cursor: selected !== null ? 'default' : 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {/* Feedback + Next */}
      {selected !== null && (
        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <div style={{
            fontSize: 14, marginBottom: 12, fontWeight: 700,
            color: selected === correct ? '#2E7D32' : '#C62828',
          }}>
            {selected === correct ? '✓ 答對了！ Correct!' : `✗ The answer is ${correct}`}
          </div>
          <button
            onClick={handleNext}
            style={{
              padding: '12px 36px', borderRadius: 24, border: 'none',
              background: C.orange, color: '#fff', fontWeight: 700,
              fontSize: 15, cursor: 'pointer', fontFamily: 'Nunito, sans-serif',
              boxShadow: '0 4px 12px rgba(232,145,90,0.35)',
            }}
          >
            {current + 1 >= questions.length ? 'See Results' : 'Next →'}
          </button>
        </div>
      )}
    </div>
  );
}
