import { useState } from 'react';
import { buildStatus, formatVersion } from './utils.js';
import './App.css';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '36rem', margin: '4rem auto', padding: '0 1rem', lineHeight: 1.6 }}>
      <h1>DevOps WebApp {formatVersion(1, 1, 0)}</h1>
      <p>End-to-end CI/CD (preview build) · ChatOps · Static Deployment</p>
      <p><strong>Pipeline status:</strong> {buildStatus(4, 4)}</p>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
      <p style={{ marginTop: '2rem', fontSize: '0.85rem', color: '#666' }}>
        Deployed automatically from GitHub via Netlify.
      </p>
    </main>
  );
}
