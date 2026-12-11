import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './app/App';

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('app-root');
  if (root) {
    ReactDOM.createRoot(root).render(<App />);
  }
});
