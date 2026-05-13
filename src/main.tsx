import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const Root = () => {
  useEffect(() => {
    console.log('MBA EXECUTIVO: App mounted successfully');
  }, []);

  return (
    <StrictMode>
      <App />
    </StrictMode>
  );
};

try {
  const container = document.getElementById('root');
  if (!container) throw new Error('Root container not found');
  const root = createRoot(container);
  root.render(<Root />);
} catch (error) {
  console.error('MBA EXECUTIVO: Fatal error during initialization', error);
}
