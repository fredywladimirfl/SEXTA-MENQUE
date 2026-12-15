import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Interceptor local para guardar y cargar datos automáticamente sin servidor externo
const STORAGE_KEY = 'sexta_menque_db_v1';
const originalFetch = window.fetch.bind(window);

window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;

  if (url.includes('/api/') || url.startsWith('/')) {
    const db = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const method = (init?.method || 'GET').toUpperCase();

    if (method === 'GET') {
      if (db[url] !== undefined) {
        return new Response(JSON.stringify(db[url]), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    } else if (['POST', 'PUT', 'PATCH'].includes(method)) {
      try {
        const bodyData = init?.body ? JSON.parse(init.body as string) : {};
        db[url] = bodyData;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
        return new Response(JSON.stringify({ ok: true, data: bodyData }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      } catch {
        // Si no es JSON, continúa normal
      }
    }
  }

  return originalFetch(input, init);
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
