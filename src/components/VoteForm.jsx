import { useEffect, useState } from 'react';
import { api } from '../api.js';

const RANK_LABELS = ['1ª scelta — 3 punti', '2ª scelta — 2 punti', '3ª scelta — 1 punto'];

export default function VoteForm({ member, onSubmitted }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [ranking, setRanking] = useState([]); // id dei libri nell'ordine scelto
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    loadBooks();
  }, []);

  async function loadBooks() {
    setLoading(true);
    try {
      const data = await api.getBooks();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function toggleBook(id) {
    setRanking((prev) => {
      if (prev.includes(id)) return prev.filter((b) => b !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  }

  function rankOf(id) {
    const idx = ranking.indexOf(id);
    return idx === -1 ? null : idx + 1;
  }

  async function handleSubmit() {
    if (ranking.length !== 3) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      await api.submitVote(member.code, ranking);
      onSubmitted();
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <p className="status-text">Carico i libri in lista…</p>;
  if (error) return <p className="form-error">{error}</p>;
  if (books.length === 0) {
    return (
      <p className="status-text">
        Nessun libro è stato ancora proposto. Aggiungine uno dalla scheda
        "Proponi un libro".
      </p>
    );
  }

  return (
    <div className="vote-form">
      <p className="lede">
        Tocca i libri nell'ordine delle tue preferenze: il primo che selezioni
        riceve 3 punti, il secondo 2, il terzo 1.
      </p>

      <ul className="book-grid">
        {books.map((book) => {
          const rank = rankOf(book.id);
          return (
            <li
              key={book.id}
              className={`book-card ${rank ? 'is-selected' : ''}`}
              onClick={() => toggleBook(book.id)}
            >
              {rank && <span className="rank-stamp">{rank}°</span>}
              <h3>{book.title}</h3>
              {book.author && <p className="book-author">{book.author}</p>}
              {book.notes && <p className="book-notes">{book.notes}</p>}
              {book.added_by && (
                <p className="book-added-by">proposto da {book.added_by}</p>
              )}
            </li>
          );
        })}
      </ul>

      <div className="ballot-summary">
        <h4>La tua scheda</h4>
        <ol>
          {[0, 1, 2].map((i) => {
            const id = ranking[i];
            const book = books.find((b) => b.id === id);
            return (
              <li key={i} className={book ? 'filled' : 'empty'}>
                <span className="ballot-rank">{RANK_LABELS[i]}</span>
                <span className="ballot-title">
                  {book ? book.title : '— seleziona un libro —'}
                </span>
              </li>
            );
          })}
        </ol>
        {submitError && <p className="form-error">{submitError}</p>}
        <button
          className="submit-vote"
          disabled={ranking.length !== 3 || submitting}
          onClick={handleSubmit}
        >
          {submitting ? 'Invio…' : 'Conferma il voto'}
        </button>
      </div>
    </div>
  );
}
