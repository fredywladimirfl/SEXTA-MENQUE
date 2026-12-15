import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const STORAGE_KEY = 'sexta_menque_collections_v4';
const originalFetch = window.fetch.bind(window);

// Datos precargados por defecto en cualquier tablet o celular
const DEFAULT_COLLECTIONS: Record<string, any[]> = {
  fichas_voluntarios: [
    {
      id: 'ficha-SEXTA-002',
      folio: 'SEXTA-002',
      fechaNacimiento: '1980-02-15',
      estadoCivil: 'Casado(a)',
      direccion: 'Los helechos 96',
      telefono: '+56978483227',
      correo: 'fredywladimirfl@gmail.com',
      contactoEmergenciaNombre: '',
      contactoEmergenciaTelefono: '',
      grupoSanguineo: 'RHO+',
      alergias: '',
      enfermedades: '',
      medicamentos: '',
      cargoAnterior: '',
      categoria: 'Honorario de Compañía',
      cursos: [],
      licenciaClase: '',
      especialidad: '',
      tallaChaqueta: '',
      tallaPantalon: '',
      tallaCalzado: '',
      tallaCasco: '',
      asistenciaEmergencias: 0,
      asistenciaReuniones: 0,
      asistenciaEjercicios: 0,
      documentos: [],
      notas: '',
      firma: {
        firmado: true,
        firmante: 'Fredy Wladimir Flores Sandoval',
        fecha_firma: '2026-12-15',
      },
    },
  ],
};

function loadDb(): Record<string, any[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_COLLECTIONS));
      return JSON.parse(JSON.stringify(DEFAULT_COLLECTIONS));
    }
    return JSON.parse(raw);
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_COLLECTIONS));
  }
}

function saveDb(db: Record<string, any[]>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function wrapRecord(item: any) {
  const clean = item?.value ? { ...item.value, id: item.id || item.value.id } : { ...item };
  return {
    id: clean.id,
    value: clean,
  };
}

window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;

  if (url.includes('actions')) {
    let payload: any = {};
    try {
      if (init?.body && typeof init.body === 'string') {
        payload = JSON.parse(init.body);
      }
    } catch {}

    const action: string = payload?.action || '';
    const args: any = payload?.args || {};
    const collection: string = args?.collection || 'default';
    const db = loadDb();
    if (!db[collection]) db[collection] = [];

    // Leer registros (records.list, records.query, records.get)
    if (action.includes('list') || action.includes('query') || action.includes('get') || action.includes('find')) {
      let items = db[collection].map(wrapRecord);
      if (args?.id) {
        items = items.filter((item) => item.id === args.id || item.value?.folio === args.id);
      }
      if (args?.where && typeof args.where === 'object') {
        items = items.filter((item) =>
          Object.entries(args.where).every(([k, v]) => item.value?.[k] === v)
        );
      }
      const listPayload = { records: items, items, total: items.length };
      const result = action.includes('get') && !action.includes('list') ? items[0] || null : listPayload;
      return new Response(JSON.stringify({ ok: true, result, data: result, records: items }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Crear o actualizar registro (records.create, records.update, records.upsert)
    if (action.includes('create') || action.includes('update') || action.includes('upsert') || action.includes('save')) {
      const incoming = args?.value || args?.data || args || {};
      const recordId = args?.id || incoming?.id || (incoming?.folio ? `ficha-${incoming.folio}` : `rec-${Date.now()}`);
      const cleanRecord = { ...incoming, id: recordId };

      const idx = db[collection].findIndex(
        (item) => item.id === recordId || (incoming?.folio && item.folio === incoming.folio)
      );
      if (idx >= 0) {
        db[collection][idx] = { ...db[collection][idx], ...cleanRecord };
      } else {
        db[collection].push(cleanRecord);
      }
      saveDb(db);

      const wrapped = wrapRecord(db[collection][idx >= 0 ? idx : db[collection].length - 1]);
      return new Response(JSON.stringify({ ok: true, result: wrapped, data: wrapped, id: recordId }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Eliminar registro (records.delete, records.remove)
    if (action.includes('delete') || action.includes('remove')) {
      const targetId = args?.id || args?.value?.id;
      if (targetId) {
        db[collection] = db[collection].filter((item) => item.id !== targetId && item.folio !== targetId);
        saveDb(db);
      }
      return new Response(JSON.stringify({ ok: true, result: { deleted: true } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true, result: { records: [] } }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return originalFetch(input, init);
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
