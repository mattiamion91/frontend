import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function Results() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const data = await api.getResults();
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p className="status-text">Aggiorno la classifica…</p>;
  if (error) return <p className="form-error">{error}</p>;
  if (results.length === 0) {
    return <p className="status-text">Nessun libro in lista ancora.</p>;
  }

  const max = Math.max(...results.map((r) => r.total_points), 1);

  return (
    <div className="results">
      <p className="lede">Classifica aggiornata in tempo reale.</p>
      <ol className="ledger">
        {results.map((r, i) => (
          <li key={r.id} className="ledger-row">
            <span className="ledger-pos">{i + 1}</span>
            <div className="ledger-info">
              <strong>{r.title}</strong>
              {r.author && <span className="ledger-author"> — {r.author}</span>}
              <div className="ledger-bar-track">
                <div
                  className="ledger-bar-fill"
                  style={{ width: `${(r.total_points / max) * 100}%` }}
                />
              </div>
              <span className="ledger-breakdown">
                {r.first_choice_count}× 1ª scelta · {r.second_choice_count}× 2ª ·{' '}
                {r.third_choice_count}× 3ª
              </span>
            </div>
            <span className="ledger-points">{r.total_points} pt</span>
          </li>
        ))}
      </ol>
      <button className="refresh-btn" onClick={load}>
        Aggiorna
      </button>
    </div>
  );
}
