import { useState } from 'react';
import stories from './data/stories.js';
import { generateStory } from './api/claude.js';
import Header from './components/Header.jsx';
import StoryLibrary from './components/StoryLibrary.jsx';
import StoryReader from './components/StoryReader.jsx';
import StoryGenerator from './components/StoryGenerator.jsx';
import QuizMode from './components/QuizMode.jsx';

export default function App() {
  const [view, setView] = useState('library');
  const [currentStory, setCurrentStory] = useState(null);
  const [annotationMode, setAnnotationMode] = useState('all');
  const [loading, setLoading] = useState(false);
  const [loadingTitle, setLoadingTitle] = useState('');
  const [error, setError] = useState('');

  async function selectStory(story) {
    if (!story.isStub) {
      setCurrentStory(story);
      setView('reader');
      return;
    }
    setLoading(true);
    setLoadingTitle(story.titleEn);
    setError('');
    try {
      const generated = await generateStory(
        `${story.titleEn} — a story called "${story.title}" for children aged 6-10`
      );
      generated.id = story.id;
      setCurrentStory(generated);
      setView('reader');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
      setLoadingTitle('');
    }
  }

  function handleStoryGenerated(story) {
    setCurrentStory(story);
    setView('reader');
  }

  return (
    <div style={{ minHeight: '100vh', fontFamily: 'Nunito, sans-serif' }}>
      <Header view={view} setView={setView} currentStory={currentStory} />

      {loading && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(253,246,236,0.92)',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', zIndex: 50,
        }}>
          <div style={{
            width: 40, height: 40, border: '4px solid #E8D5C4',
            borderTop: '4px solid #E8915A', borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <div style={{ marginTop: 16, color: '#5C3D2E', fontWeight: 700, fontSize: 15 }}>
            Generating &ldquo;{loadingTitle}&rdquo;...
          </div>
          <div style={{ marginTop: 6, color: '#9B7A6A', fontSize: 13 }}>
            Powered by Google Gemini
          </div>
        </div>
      )}

      {error && (
        <div style={{
          maxWidth: 480, margin: '16px auto', padding: '12px 16px',
          borderRadius: 10, background: '#FFF0F0', border: '1px solid #FFCDD2',
          color: '#C62828', fontSize: 13, fontFamily: 'Nunito, sans-serif',
        }}>
          <strong>Error:</strong> {error}{' '}
          <button onClick={() => setError('')} style={{
            marginLeft: 8, cursor: 'pointer', color: '#C62828',
            background: 'none', border: 'none', fontWeight: 700,
          }}>✕</button>
        </div>
      )}

      <main>
        {view === 'library' && (
          <StoryLibrary stories={stories} onSelect={selectStory} />
        )}
        {view === 'reader' && currentStory && (
          <StoryReader
            story={currentStory}
            mode={annotationMode}
            setMode={setAnnotationMode}
            onStartQuiz={() => setView('quiz')}
          />
        )}
        {view === 'generator' && (
          <StoryGenerator onStoryGenerated={handleStoryGenerated} />
        )}
        {view === 'quiz' && currentStory && (
          <QuizMode story={currentStory} onBack={() => setView('reader')} />
        )}
      </main>
    </div>
  );
}
