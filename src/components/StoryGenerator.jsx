import { useState } from 'react';
import { generateStory, getRandomTopic } from '../api/claude.js';

const C = {
  orange: '#E8915A',
  brown: '#5C3D2E',
  border: '#E8D5C4',
};

export default function StoryGenerator({ onStoryGenerated }) {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleGenerate() {
    if (!topic.trim()) return;
    setLoading(true);
    setError('');
    try {
      const story = await generateStory(topic.trim());
      onStoryGenerated(story);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function handleRandom() {
    setTopic(getRandomTopic());
  }

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', padding: '24px 16px 80px' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{
          fontSize: 22, fontWeight: 700, color: C.brown,
          fontFamily: 'Noto Serif TC, serif',
        }}>
          ✨ Generate a Story
        </div>
        <div style={{
          fontSize: 13, color: '#9B7A6A',
          fontFamily: 'Nunito, sans-serif', marginTop: 4,
        }}>
          Powered by Google Gemini
        </div>
      </div>

      {error && (
        <div style={{
          marginBottom: 16, padding: '10px 14px', borderRadius: 10,
          background: '#FFF0F0', border: '1px solid #FFCDD2',
          color: '#C62828', fontSize: 13, fontFamily: 'Nunito, sans-serif',
        }}>
          <strong>Error:</strong> {error}{' '}
          <button
            onClick={() => setError('')}
            style={{
              marginLeft: 8, background: 'none', border: 'none',
              color: '#C62828', fontWeight: 700, cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>
      )}

      <label style={{
        display: 'block', marginBottom: 8, fontWeight: 700,
        color: C.brown, fontFamily: 'Nunito, sans-serif', fontSize: 14,
      }}>
        Story topic
      </label>
      <textarea
        value={topic}
        onChange={e => setTopic(e.target.value)}
        placeholder="e.g. A little cat goes to the market and buys fish"
        rows={3}
        disabled={loading}
        style={{
          width: '100%', boxSizing: 'border-box',
          padding: '10px 14px', borderRadius: 10,
          border: `2px solid ${C.border}`,
          fontFamily: 'Nunito, sans-serif', fontSize: 14,
          color: C.brown, background: '#fff', resize: 'vertical',
          outline: 'none',
        }}
        onFocus={e => { e.target.style.borderColor = C.orange; }}
        onBlur={e => { e.target.style.borderColor = C.border; }}
      />

      <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
        <button
          onClick={handleRandom}
          disabled={loading}
          style={{
            flex: 1, padding: '10px 0', borderRadius: 20,
            border: `2px solid ${C.border}`,
            background: '#fff', color: C.brown,
            fontFamily: 'Nunito, sans-serif', fontSize: 14,
            fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          🎲 Random
        </button>
        <button
          onClick={handleGenerate}
          disabled={loading || !topic.trim()}
          style={{
            flex: 2, padding: '10px 0', borderRadius: 20, border: 'none',
            background: loading || !topic.trim() ? '#E8D5C4' : C.orange,
            color: loading || !topic.trim() ? '#9B7A6A' : '#fff',
            fontFamily: 'Nunito, sans-serif', fontSize: 14,
            fontWeight: 700,
            cursor: loading || !topic.trim() ? 'not-allowed' : 'pointer',
            boxShadow: loading || !topic.trim() ? 'none' : '0 4px 12px rgba(232,145,90,0.3)',
          }}
        >
          {loading ? 'Generating...' : '✨ Generate Story'}
        </button>
      </div>

      {loading && (
        <div style={{
          textAlign: 'center', marginTop: 32,
          fontFamily: 'Nunito, sans-serif', color: C.brown,
        }}>
          <div style={{
            width: 36, height: 36, border: '4px solid #E8D5C4',
            borderTop: `4px solid ${C.orange}`, borderRadius: '50%',
            animation: 'spin 0.8s linear infinite', margin: '0 auto 12px',
          }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Creating your story...</div>
          <div style={{ fontSize: 12, color: '#9B7A6A', marginTop: 4 }}>
            This may take 10–15 seconds
          </div>
        </div>
      )}
    </div>
  );
}
