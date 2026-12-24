'use client';
import { useState } from 'react';
import { notifyHackathon } from './actions';

export default function EmailForm() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await notifyHackathon(email);
    setLoading(false);
    setDone(true);
  };

  return done ? (
    <p role="status" style={{ marginTop: '1.75rem', fontWeight: 600 }}>
      Noté ! On te prévient dès l&rsquo;ouverture des inscriptions.
    </p>
  ) : (
    <form onSubmit={submit} className="hk-form">
      <input type="email" required aria-label="Ton email" value={email} onChange={e => setEmail(e.target.value)} placeholder="ton@email.com" />
      <button type="submit" disabled={loading} className="btn btn-fill">
        {loading ? 'Envoi...' : 'Me prévenir'}
      </button>
    </form>
  );
}
