import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Cloud, Lock, ShieldCheck } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { CHEMIZM_ZYCIA_TOPICS } from '../content/topics/chemizm-zycia';
import { HedgehogMascot, MASCOT_NAME } from '../components/HedgehogMascot';

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function AuthPage() {
  const navigate = useNavigate();
  const {
    user,
    progress,
    isCloudConfigured,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    signOut,
  } = useApp();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const localStats = useMemo(() => {
    const masteredTopics = CHEMIZM_ZYCIA_TOPICS.filter((t) =>
      t.curriculumIds.every((id) => progress.curriculum[id] === 'done')
    ).length;
    const reviewedCards = Object.keys(progress.flashcards).length;
    const solvedTasks = new Set(progress.taskAttempts.map((a) => a.taskId)).size;
    const doneCurriculum = Object.values(progress.curriculum).filter((st) => st === 'done').length;
    return { masteredTopics, reviewedCards, solvedTasks, doneCurriculum };
  }, [progress]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setBusy(true);

    const err =
      mode === 'login'
        ? await signInWithEmail(email, password)
        : await signUpWithEmail(email, password);

    setBusy(false);
    if (err) {
      setError(err);
    } else if (mode === 'signup') {
      setMessage('Konto utworzone. Sprawdź skrzynkę e-mail lub zaloguj się.');
    } else {
      navigate('/');
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setMessage(null);
    setBusy(true);
    const err = await signInWithGoogle();
    if (err) {
      setBusy(false);
      setError(err);
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <header className="space-y-1">
        <h1 className="font-display text-3xl md:text-4xl font-normal tracking-[-0.02em] text-ink-primary">
          Twoje konto
        </h1>
        <p className="text-sm text-ink-secondary">
          Zaloguj się, aby zapisywać postęp nauki w Supabase i mieć do niego dostęp na komputerze
          oraz telefonie.
        </p>
      </header>

      {/* Companion & Progress Summary */}
      <section className="bg-surface border border-border-hairline rounded-xl p-5 space-y-4 shadow-[0_1px_2px_rgba(24,25,23,0.03)]">
        <div className="flex items-center gap-3.5">
          <HedgehogMascot mood={user ? 'cheer' : 'study'} size="md" />
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-2 text-xs font-medium text-brand-green">
              <Cloud className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{user ? 'Synchronizacja w chmurze aktywna' : 'Postęp gotowy do przeniesienia'}</span>
            </div>
            <p className="text-sm text-ink-secondary leading-snug">
              {user
                ? `${MASCOT_NAME} pilnuje Twoich danych — każda fiszka i zadanie zapisują się od razu na koncie.`
                : `${MASCOT_NAME} zapisze Twój bieżący postęp z przeglądarki na koncie od razu po zalogowaniu.`}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center font-mono text-xs tabular-nums">
          <div className="p-2.5 rounded-lg bg-canvas border border-border-hairline">
            <div className="font-semibold text-ink-primary">{localStats.masteredTopics}/6</div>
            <div className="text-[11px] text-ink-muted font-sans mt-0.5">Tematy</div>
          </div>
          <div className="p-2.5 rounded-lg bg-canvas border border-border-hairline">
            <div className="font-semibold text-ink-primary">{localStats.reviewedCards}</div>
            <div className="text-[11px] text-ink-muted font-sans mt-0.5">Fiszki</div>
          </div>
          <div className="p-2.5 rounded-lg bg-canvas border border-border-hairline">
            <div className="font-semibold text-ink-primary">{localStats.solvedTasks}</div>
            <div className="text-[11px] text-ink-muted font-sans mt-0.5">Zadania</div>
          </div>
          <div className="p-2.5 rounded-lg bg-canvas border border-border-hairline">
            <div className="font-semibold text-ink-primary">{localStats.doneCurriculum}</div>
            <div className="text-[11px] text-ink-muted font-sans mt-0.5">Podstawa</div>
          </div>
        </div>
      </section>

      {user ? (
        <div className="bg-surface border border-border-hairline rounded-xl p-6 space-y-4 shadow-[0_1px_2px_rgba(24,25,23,0.03)]">
          <div className="flex items-center gap-2 text-xs font-mono text-brand-green">
            <span className="w-2 h-2 rounded-full bg-brand-green" />
            <span>Połączono z bazą Supabase</span>
          </div>
          <p className="text-sm text-ink-secondary">
            Zalogowano jako <span className="font-medium text-ink-primary">{user.email}</span>.
          </p>
          <button
            type="button"
            onClick={() => void signOut()}
            className="h-9 px-4 rounded-lg border border-border-hairline text-xs font-medium text-ink-primary hover:bg-sidebar transition-colors cursor-pointer"
          >
            Wyloguj i wróć do zapisu lokalnego
          </button>
        </div>
      ) : (
        <>
          {!isCloudConfigured && (
            <details className="bg-surface border border-border-hairline rounded-xl p-4 text-xs text-ink-secondary">
              <summary className="font-medium text-ink-primary cursor-pointer">
                Logowanie w chmurze wymaga konfiguracji (dla właściciela aplikacji)
              </summary>
              <ol className="mt-3 list-decimal pl-5 space-y-1.5 leading-relaxed">
                <li>
                  Uruchom <code className="font-mono text-ink-primary">app/supabase/schema.sql</code> w SQL Editor projektu Supabase.
                </li>
                <li>
                  Skopiuj <code className="font-mono text-ink-primary">app/.env.example</code> jako{' '}
                  <code className="font-mono text-ink-primary">app/.env.local</code> i wpisz URL oraz klucz publishable.
                </li>
                <li>Zrestartuj serwer — lokalny postęp przeniesie się po pierwszym logowaniu.</li>
              </ol>
            </details>
          )}

          <div className="bg-surface border border-border-hairline rounded-xl p-6 space-y-5 shadow-[0_1px_2px_rgba(24,25,23,0.03)]">
            <button
              type="button"
              disabled={busy || !isCloudConfigured}
              onClick={() => void handleGoogleSignIn()}
              className="w-full h-10 rounded-lg border border-border-hairline bg-surface text-sm font-medium text-ink-primary hover:bg-sidebar hover:border-border-strong disabled:opacity-40 transition-colors cursor-pointer inline-flex items-center justify-center gap-2.5"
            >
              <GoogleMark />
              <span>Kontynuuj przez Google</span>
            </button>

            <div className="relative flex items-center">
              <div className="flex-1 border-t border-border-hairline" />
              <span className="px-3 text-xs text-ink-muted">lub e-mail i hasło</span>
              <div className="flex-1 border-t border-border-hairline" />
            </div>

            <div className="flex items-center gap-1 bg-sidebar border border-border-hairline rounded-lg p-1">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`flex-1 h-8 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  mode === 'login' ? 'bg-brand-green text-white' : 'text-ink-secondary'
                }`}
              >
                Logowanie
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`flex-1 h-8 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  mode === 'signup' ? 'bg-brand-green text-white' : 'text-ink-secondary'
                }`}
              >
                Rejestracja
              </button>
            </div>

            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3">
              <div className="space-y-1">
                <label htmlFor="auth-email" className="text-xs text-ink-secondary">
                  Adres e-mail
                </label>
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jan@example.com"
                  className="w-full h-10 px-3.5 rounded-lg border border-border-hairline bg-canvas text-sm text-ink-primary focus:border-brand-green focus:bg-surface"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="auth-password" className="text-xs text-ink-secondary">
                  Hasło (min. 6 znaków)
                </label>
                <input
                  id="auth-password"
                  name="password"
                  type="password"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full h-10 px-3.5 rounded-lg border border-border-hairline bg-canvas text-sm text-ink-primary focus:border-brand-green focus:bg-surface"
                />
              </div>

              {error && (
                <div className="text-xs text-danger bg-danger-soft rounded-lg px-3 py-2">
                  {error}
                </div>
              )}
              {message && (
                <div className="text-xs text-brand-green bg-brand-green-soft rounded-lg px-3 py-2">
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={busy || !isCloudConfigured}
                className="w-full h-10 rounded-lg bg-brand-green text-white text-sm font-medium hover:bg-brand-green-hover disabled:opacity-40 transition-colors cursor-pointer"
              >
                {mode === 'login' ? 'Zaloguj się' : 'Utwórz konto'}
              </button>
            </form>

            <div className="pt-4 border-t border-border-hairline space-y-2.5">
              <div className="flex items-start gap-2 text-xs text-ink-secondary leading-relaxed">
                <Lock className="w-3.5 h-3.5 text-brand-green shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>
                  Połączenie szyfrowane (PKCE) i izolacja danych RLS w Supabase — każdy użytkownik
                  widzi wyłącznie swój własny postęp.
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-green" strokeWidth={1.5} />
                  <span>Prywatny zapis postępu</span>
                </span>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="text-brand-green font-medium hover:underline cursor-pointer"
                >
                  Ucz się bez konta
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
