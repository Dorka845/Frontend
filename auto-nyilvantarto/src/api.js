// A backend elérése. Ha máshol fut, a .env fájlban: VITE_API_URL=http://...
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

async function keres(utvonal, opciok = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${utvonal}`, {
      headers: { 'Content-Type': 'application/json' },
      ...opciok,
    });
  } catch {
    throw new Error('A backend nem érhető el. Fut a szerver? (cd backend && npm start)');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Ismeretlen hiba történt.');
  }
  return data;
}

export async function listaz() {
  const data = await keres('/autok');
  return data.autok;
}

export async function felvesz(ujAuto) {
  const data = await keres('/autok', {
    method: 'POST',
    body: JSON.stringify({ auto: ujAuto }),
  });
  return data.autok;
}

export async function torol(rendszam) {
  const data = await keres(`/autok/${encodeURIComponent(rendszam)}`, {
    method: 'DELETE',
  });
  return data.autok;
}
