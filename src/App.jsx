import { useState } from 'react';
import TokenGate from './components/TokenGate.jsx';
import VoteForm from './components/VoteForm.jsx';
import AddBookForm from './components/AddBookForm.jsx';
import Results from './components/Results.jsx';

const TABS = [
  { id: 'vote', label: 'Vota' },
  { id: 'add', label: 'Proponi un libro' },
  { id: 'results', label: 'Risultati' },
];

export default function App() {
  const [member, setMember] = useState(() => {
    const saved = sessionStorage.getItem('bc_member');
    return saved ? JSON.parse(saved) : null;
  });
  const [hasVoted, setHasVoted] = useState(false);
  const [tab, setTab] = useState('vote');
  const [skipGate, setSkipGate] = useState(false);

  function handleVerified(m) {
    sessionStorage.setItem('bc_member', JSON.stringify(m));
    setMember(m);
  }

  function handleVoted() {
    setHasVoted(true);
    setTab('results');
  }

  if (!member && !skipGate) {
    return (
      <TokenGate
        onVerified={handleVerified}
        onViewResults={() => {
          setSkipGate(true);
          setTab('results');
        }}
      />
    );
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Circolo di lettura</p>
        <h1>Il Libro del Mese</h1>
        {member?.name && <p className="welcome">Benvenuto/a, {member.name}</p>}
      </header>

      <nav className="tab-bar">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={tab === t.id ? 'tab active' : 'tab'}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="app-main">
        {tab === 'vote' && member && !hasVoted && (
          <VoteForm member={member} onSubmitted={handleVoted} />
        )}
        {tab === 'vote' && (!member || hasVoted) && (
          <p className="status-text">
            {hasVoted
              ? 'Hai già votato in questa sessione. Grazie!'
              : 'Inserisci il tuo codice per votare.'}
          </p>
        )}
        {tab === 'add' && (
          <AddBookForm defaultName={member?.name} onAdded={() => setTab('vote')} />
        )}
        {tab === 'results' && <Results />}
      </main>
    </div>
  );
}
