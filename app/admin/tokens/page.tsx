'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import styles from '../admin.module.css';
import { loadAdminList, type Loaded, useRequireAdmin } from '../admin-utils';
import { apiUrl } from '@/lib/api-url';

const formatDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('nl-BE');
};

const TOKENS_ERROR = 'Kan tokens niet laden.';

// A shown token is hidden again after this long
const REVEAL_TIMEOUT_MS = 60_000;

type Token = {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
  expiresAt: string | null;
  createdAt: string;
};

export default function AdminTokensPage() {
  const { isLoggedIn, ready } = useRequireAdmin();
  const [tokens, setTokens] = useState<Token[]>([]);
  const [tokenExpiresAt, setTokenExpiresAt] = useState('');
  const [tokenName, setTokenName] = useState('');
  const [tokenEmail, setTokenEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [createdToken, setCreatedToken] = useState<{ name: string; value: string } | null>(null);
  // "Toon token": the admin must enter the admin access code again
  const [revealId, setRevealId] = useState<string | null>(null);
  const [revealCode, setRevealCode] = useState('');
  const [revealError, setRevealError] = useState<string | null>(null);
  const [revealBusy, setRevealBusy] = useState(false);
  const [revealed, setRevealed] = useState<{ id: string; value: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeReveal = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = null;
    setRevealId(null);
    setRevealCode('');
    setRevealError(null);
    setRevealed(null);
    setCopied(false);
  }, []);

  useEffect(() => () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
  }, []);

  const applyTokens = useCallback((result: Loaded<Token[]>) => {
    if (result.ok) setTokens(result.data);
    else setError(result.error);
  }, []);

  const fetchTokens = useCallback(async () => {
    applyTokens(await loadAdminList<Token>('/api/admin/tokens', 'tokens', TOKENS_ERROR));
  }, [applyTokens]);

  useEffect(() => {
    if (!ready || !isLoggedIn) return;
    const controller = new AbortController();
    loadAdminList<Token>('/api/admin/tokens', 'tokens', TOKENS_ERROR, controller.signal)
      .then(applyTokens, () => {});
    return () => controller.abort();
  }, [ready, isLoggedIn, applyTokens]);

  const createToken = async () => {
    if (!tokenName.trim()) {
      setError('Geef een naam op voor deze token.');
      return;
    }
    if (!tokenEmail.trim()) {
      setError('Geef een e-mailadres op voor deze token.');
      return;
    }

    setMessage(null);
    setError(null);
    setCreatedToken(null);
    const payload = {
      name: tokenName.trim(),
      email: tokenEmail.trim(),
      expiresAt: tokenExpiresAt ? new Date(tokenExpiresAt).toISOString() : undefined
    };
    try {
      const response = await fetch(apiUrl('/api/admin/tokens'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.error ?? 'Kan token niet aanmaken.');
        return;
      }

      const created = await response.json();
      setCreatedToken({ name: created.name, value: created.value });
      setMessage('Token aangemaakt.');
      setTokenExpiresAt('');
      setTokenName('');
      setTokenEmail('');
      fetchTokens();
    } catch {
      setError('Netwerkfout. Kan token niet aanmaken.');
    }
  };

  const openReveal = (id: string) => {
    closeReveal();
    setRevealId(id);
  };

  const revealToken = async (id: string) => {
    if (!revealCode) {
      setRevealError('Vul je admin-toegangscode in.');
      return;
    }
    setRevealBusy(true);
    setRevealError(null);
    try {
      const response = await fetch(apiUrl(`/api/admin/tokens/${id}/reveal`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ token: revealCode })
      });
      // Never keep the access code around longer than the request
      setRevealCode('');

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        if (response.status === 429) {
          setRevealError('Te veel pogingen. Probeer het over enkele minuten opnieuw.');
        } else if (response.status === 401) {
          setRevealError('Je sessie is verlopen. Log opnieuw in.');
        } else {
          setRevealError(data?.error ?? 'Kan token niet tonen.');
        }
        return;
      }

      const data = await response.json();
      setRevealed({ id, value: data.value });
      setCopied(false);
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(closeReveal, REVEAL_TIMEOUT_MS);
    } catch {
      setRevealError('Netwerkfout. Kan token niet tonen.');
    } finally {
      setRevealBusy(false);
    }
  };

  const copyRevealed = async () => {
    if (!revealed) return;
    try {
      await navigator.clipboard.writeText(revealed.value);
      setCopied(true);
    } catch {
      setRevealError('Kopiëren is niet gelukt. Selecteer de token en kopieer hem zelf.');
    }
  };

  const deleteToken = async (id: string) => {
    setMessage(null);
    setError(null);
    try {
      const response = await fetch(apiUrl(`/api/admin/tokens/${id}`), {
        method: 'DELETE',
        credentials: 'include'
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.error ?? 'Kan token niet verwijderen.');
        return;
      }

      if (revealId === id) closeReveal();
      setMessage('Token verwijderd.');
      fetchTokens();
    } catch {
      setError('Netwerkfout. Kan token niet verwijderen.');
    }
  };

  return (
    <section className={styles.admin}>
        <h2>Tokens</h2>

        {error && <p className={styles.error}>{error}</p>}
        {message && <p className={styles.message}>{message}</p>}
        {createdToken && (
          <div className={styles.card}>
            <h3>Token voor {createdToken.name}</h3>
            <p><code>{createdToken.value}</code></p>
            <p className={styles.formHint}>
              Kopieer deze token en bezorg hem aan de klant. Je kunt hem later opnieuw bekijken via &quot;Toon token&quot;; daarvoor vul je je admin-toegangscode nog eens in.
            </p>
          </div>
        )}

        <div className={styles.card}>
          <h3>Nieuwe token</h3>
          <div className={styles.tokenActions}>
            <div className={styles.formField}>
              <label htmlFor="token-name" className={styles.formLabel}>Naam van de token</label>
              <input
                id="token-name"
                type="text"
                placeholder="Bijv. Klant A"
                value={tokenName}
                onChange={(e) => setTokenName(e.target.value)}
              />
            </div>
            <div className={styles.formField}>
              <label htmlFor="token-email" className={styles.formLabel}>E-mailadres van de klant</label>
              <input
                id="token-email"
                type="email"
                placeholder="klant@email.com"
                value={tokenEmail}
                onChange={(e) => setTokenEmail(e.target.value)}
              />
            </div>
            <div className={styles.formField}>
              <label htmlFor="token-expires-at" className={styles.formLabel}>Vervaldatum (optioneel)</label>
              <input
                id="token-expires-at"
                type="datetime-local"
                value={tokenExpiresAt}
                onChange={(e) => setTokenExpiresAt(e.target.value)}
              />
            </div>
            <button type="button" onClick={createToken}>Nieuwe token</button>
          </div>
          <p className={styles.formHint}>Laat datum leeg als de token niet automatisch mag vervallen.</p>
        </div>

        <div className={styles.card}>
          <h3>Tokens</h3>
          <div className={styles.list}>
            {tokens.length === 0 && <p>Geen tokens gevonden.</p>}
            {tokens.map((token) => (
              <div key={token.id} className={styles.listItem}>
                <div>
                  <strong>{token.name}</strong>
                  <div>E-mail: {token.email}</div>
                  <div>Vervalt: {token.expiresAt ? formatDate(token.expiresAt) : 'Nooit'}</div>

                  {revealId === token.id && !revealed && (
                    <form
                      className={styles.revealForm}
                      onSubmit={(e) => {
                        e.preventDefault();
                        revealToken(token.id);
                      }}
                    >
                      <label htmlFor={`reveal-${token.id}`} className={styles.formLabel}>
                        Vul je admin-toegangscode opnieuw in om deze token te zien
                      </label>
                      <input
                        id={`reveal-${token.id}`}
                        type="password"
                        autoComplete="current-password"
                        autoFocus
                        value={revealCode}
                        onChange={(e) => setRevealCode(e.target.value)}
                        aria-describedby={revealError ? `reveal-error-${token.id}` : undefined}
                      />
                      {revealError && (
                        <p id={`reveal-error-${token.id}`} className={styles.error} role="alert">{revealError}</p>
                      )}
                      <div className={styles.revealButtons}>
                        <button type="submit" disabled={revealBusy}>
                          {revealBusy ? 'Bezig...' : 'Toon'}
                        </button>
                        <button type="button" className={styles.secondaryButton} onClick={closeReveal}>
                          Annuleer
                        </button>
                      </div>
                    </form>
                  )}

                  {revealed?.id === token.id && (
                    <div className={styles.revealForm}>
                      <span className={styles.formLabel}>Token</span>
                      <code className={styles.revealValue}>{revealed.value}</code>
                      {revealError && <p className={styles.error} role="alert">{revealError}</p>}
                      <div className={styles.revealButtons}>
                        <button type="button" onClick={copyRevealed}>
                          {copied ? 'Gekopieerd' : 'Kopieer'}
                        </button>
                        <button type="button" className={styles.secondaryButton} onClick={closeReveal}>
                          Verberg
                        </button>
                      </div>
                      <p className={styles.formHint}>Wordt na 1 minuut automatisch verborgen.</p>
                    </div>
                  )}
                </div>
                <div className={styles.actions}>
                  <button
                    type="button"
                    onClick={() => (revealId === token.id ? closeReveal() : openReveal(token.id))}
                    aria-expanded={revealId === token.id}
                  >
                    {revealId === token.id ? 'Sluit' : 'Toon token'}
                  </button>
                  <button type="button" className={styles.dangerButton} onClick={() => deleteToken(token.id)}>
                    Verwijder
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
    </section>
  );
}
