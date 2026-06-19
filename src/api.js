const BASE = '/api';

async function handle(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Errore di rete');
  }
  return data;
}

export const api = {
  checkCode: (code) =>
    fetch(`${BASE}/votes/check`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    }).then(handle),

  getBooks: () => fetch(`${BASE}/books`).then(handle),

  addBook: (book) =>
    fetch(`${BASE}/books`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    }).then(handle),

  submitVote: (code, choices) =>
    fetch(`${BASE}/votes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, choices }),
    }).then(handle),

  getResults: () => fetch(`${BASE}/votes/results`).then(handle),
};
