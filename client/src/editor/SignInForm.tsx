import { useState, type FormEvent } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { api, ApiError } from './api';
import type { Strings } from './strings';

export default function SignInForm({ t, onDone }: { t: Strings; onDone: () => void }) {
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api.signIn(password);
      onDone();
    } catch (e) {
      const code = e instanceof ApiError ? e.code : 'network';
      const messages: Record<string, string> = {
        wrong: t.errWrong, attempts: t.errAttempts, password: t.errPassword, storage: t.errStorage,
      };
      setError(messages[code] ?? t.errNetwork);
      setBusy(false);
    }
  };

  return (
    <form className="amj-signin" onSubmit={submit}>
      <label htmlFor="amj-password">{t.password}</label>
      <div className="amj-password">
        <input
          id="amj-password"
          type={visible ? 'text' : 'password'}
          autoComplete="current-password"
          autoFocus
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-invalid={!!error}
          aria-describedby="amj-signin-error"
        />
        <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? t.hidePassword : t.showPassword}>
          {visible ? <EyeOff /> : <Eye />}
        </button>
      </div>
      <p id="amj-signin-error" className="amj-error" role="alert">{error}</p>
      <button type="submit" className="amj-primary" disabled={busy}>{busy ? t.signingIn : t.signIn}</button>
    </form>
  );
}
