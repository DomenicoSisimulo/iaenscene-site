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
    <p style={{ fontSize: '0.9375rem', color: '#B8924A', fontFamily: 'Inter, sans-serif' }}>
      Noté ! On te prévient dès l&rsquo;ouverture des inscriptions.
    </p>
  ) : (
    <form onSubmit={submit} style={{ display: 'flex', gap: '0.5rem', maxWidth: '460px', margin: '0 auto', flexWrap: 'wrap' }}>
      <input
        type="email"
        required
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="ton@email.com"
        style={{ flex: 1, minWidth: '200px', background: 'rgba(246,241,233,0.08)', border: '1px solid rgba(246,241,233,0.2)', color: '#F6F1E9', padding: '0.75rem 1rem', fontSize: '1rem', outline: 'none', fontFamily: 'Inter, sans-serif' }}
      />
      <button type="submit" disabled={loading} style={{ background: '#B8924A', border: 'none', color: '#141110', padding: '0.75rem 1.5rem', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap', opacity: loading ? 0.7 : 1 }}>
        {loading ? 'Envoi...' : 'Me prévenir'}
      </button>
    </form>
  );
}
