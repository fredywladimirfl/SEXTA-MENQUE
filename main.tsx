import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const STORAGE_KEY = 'sexta_menque_actions_db_v1';
const originalFetch = window.fetch.bind(window);

window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;

  if (url.includes('actions')) {
    const db = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    let payload: any = {};
    try {
      if (init?.body && typeof init.body === 'string') {
        payload = JSON.parse(init.body);
      }
    } catch {}

    const actionType = payload?.action || payload?.type || '';
    const recordId = payload?.id || payload?.voluntarioId || payload?.codigo || payload?.data?.id || payload?.data?.codigo;

    // Si es una lectura inicial o listado, devolvemos lo guardado localmente si existe
    if (actionType.toLowerCase().includes('get') || actionType.toLowerCase().includes('list') || actionType.toLowerCase().includes('load')) {
      if (Object.keys(db).length > 0) {
        return new Response(JSON.stringify({ ok: true, status: 'ok', data: Object.values(db), records: db }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    } else if (recordId) {
      // Si guarda o actualiza una ficha o registro, lo persistimos por su ID (ej. SEXTA-002)
      db[recordId] = { ...(db[recordId] || {}), ...(payload.data || payload) };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
      return new Response(JSON.stringify({ ok: true, status: 'ok', data: db[recordId] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } else if (Object.keys(payload).length > 0) {
      const key = actionType || 'last_state';
      db[key] = payload;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
      return new Response(JSON.stringify({ ok: true, status: 'ok', data: payload }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }

  return originalFetch(input, init);
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
