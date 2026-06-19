import { useState } from 'react';
import { api } from '../api.js';

export default function AddBookForm({ defaultName, onAdded }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [notes, setNotes] = useState('');
  const [addedBy, setAddedBy] = useState(defaultName || '');
  const [status, setStatus] = useState('idle'); // idle | loading | done
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError('Il titolo è obbligatorio');
      return;
    }
    setStatus('loading');
    setError('');
    try {
      await api.addBook({ title, author, notes, addedBy });
      setTitle('');
      setAuthor('');
      setNotes('');
      setStatus('done');
      onAdded?.();
      setTimeout(() => setStatus('idle'), 2000);
    } catch (err) {
      setError(err.message);
      setStatus('idle');
    }
  }

  return (
    <form className="add-book-form" onSubmit={handleSubmit}>
      <p className="lede">
        Proponi un libro da aggiungere alla rosa di questo mese.
      </p>
      <label>
        Titolo *
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Il nome della rosa"
        />
      </label>
      <label>
        Autore
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Umberto Eco"
        />
      </label>
      <label>
        Nota (facoltativa)
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Perché lo proponi?"
          rows={3}
        />
      </label>
      <label>
        Il tuo nome (facoltativo)
        <input
          value={addedBy}
          onChange={(e) => setAddedBy(e.target.value)}
          placeholder="Mario Rossi"
        />
      </label>
      {error && <p className="form-error">{error}</p>}
      <button type="submit" disabled={status === 'loading'}>
        {status === 'loading'
          ? 'Aggiungo…'
          : status === 'done'
          ? 'Aggiunto ✓'
          : 'Aggiungi alla lista'}
      </button>
    </form>
  );
}
