import { useState } from 'react';
import { api } from '../api.js';

export default function TokenGate({ onVerified, onViewResults }) {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading
  const [error, setError] = useState('');
  const [votedInfo, setVotedInfo] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!code.trim()) return;
    setStatus('loading');
    setError('');
    setVotedInfo(null);
    try {
      const result = await api.checkCode(code.trim());
      if (result.hasVoted) {
        setVotedInfo(result);
        setStatus('idle');
        return;
      }
      onVerified({ code: code.trim().toUpperCase(), name: result.name });
    } catch (err) {
      setError(err.message);
      setStatus('idle');
    }
  }

  return (
    <div className="token-gate">
      <div className="ticket-card">
        <p className="eyebrow">Tessera del circolo</p>
        <h1>Il Libro del Mese</h1>
        <p className="lede">
          Inserisci il codice che hai ricevuto per accedere alla scheda di voto.
        </p>
        <form onSubmit={handleSubmit} className="token-form">
          <label htmlFor="code">Codice membro</label>
          <input
            id="code"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="ES. 7K3PXQ9M"
            autoComplete="off"
            maxLength={20}
          />
          <button type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Verifica…' : 'Entra'}
          </button>
        </form>

        {error && <p className="form-error">{error}</p>}
        {votedInfo && (
          <p className="form-notice">
            Questo codice ha già votato{votedInfo.name ? `, ${votedInfo.name}` : ''}.
            Grazie per la partecipazione.
          </p>
        )}

        <button type="button" className="link-btn" onClick={onViewResults}>
          Guarda solo i risultati →
        </button>
      </div>
    </div>
  );
}
