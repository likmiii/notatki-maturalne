import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Home,
  Layers,
  LogOut,
  MoreHorizontal,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { isFlashcardDue } from '../lib/fsrs';
import { CHEMIZM_ZYCIA_TOPICS } from '../content/topics/chemizm-zycia';
import curriculumRaw from '../content/curriculum-2027.json';
import type { CurriculumDataset } from '../types/study';

const curriculum = curriculumRaw as CurriculumDataset;

interface NavItem {
  to: string;
  label: string;
  mobileLabel?: string;
  icon: typeof Home;
  end?: boolean;
  prefix?: string;
}

const MAIN_NAV: NavItem[] = [
  { to: '/', label: 'Przegląd', icon: Home, end: true },
  {
    to: '/temat/01-sklad-chemiczny',
    label: 'Tematy',
    icon: BookOpen,
    prefix: '/temat/',
  },
  { to: '/fiszki', label: 'Fiszki', icon: Layers },
  { to: '/zadania', label: 'Zadania CKE', mobileLabel: 'Zadania', icon: ClipboardCheck },
];

const EXTRA_NAV: NavItem[] = [
  { to: '/podstawa', label: 'Podstawa 2027', icon: CheckSquare },
  { to: '/sciaga', label: 'Ściąga i tablice', icon: FileText },
];

function getSectionLabel(pathname: string): string {
  if (pathname === '/') return 'Dział I · Chemizm życia';
  if (pathname.startsWith('/temat/')) return 'Dział I · Nauka tematu';
  if (pathname === '/fiszki') return 'Powtórki FSRS · Fiszki';
  if (pathname === '/zadania') return 'Arkusz treningowy · Zadania CKE';
  if (pathname === '/podstawa') return 'Materiały CKE · Podstawa programowa 2027';
  if (pathname === '/sciaga') return 'Materiały CKE · Ściąga i tablice';
  if (pathname === '/konto') return 'Konto i synchronizacja';
  return 'Maturoza';
}

export function Layout() {
  const { user, syncError, signOut, allFlashcards, progress } = useApp();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [chapterDropdownOpen, setChapterDropdownOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);

  const dueCount = allFlashcards.filter((c) =>
    isFlashcardDue(progress.flashcards[c.id]?.fsrsState)
  ).length;

  const masteredTopicsCount = CHEMIZM_ZYCIA_TOPICS.filter((t) =>
    t.curriculumIds.every((id) => progress.curriculum[id] === 'done')
  ).length;

  const isActivePath = (isActive: boolean, prefix?: string) =>
    isActive || (prefix ? pathname.startsWith(prefix) : false);

  const isMoreActive =
    pathname === '/podstawa' || pathname === '/sciaga' || pathname === '/konto' || mobileMoreOpen;

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col md:flex-row">
      {/* Warm Editorial Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 shrink-0 bg-sidebar border-r border-border-hairline sticky top-0 h-screen z-30">
        {/* Brand Header */}
        <div className="px-4 py-4 border-b border-border-hairline flex items-center justify-between gap-2">
          <NavLink to="/" className="flex items-center gap-2.5 min-w-0">
            <img src="/favicon.svg" alt="" className="w-7 h-7 rounded-md shrink-0" />
            <div className="min-w-0">
              <span className="text-[15px] font-semibold text-ink-primary block leading-none tracking-[-0.01em]">
                Maturoza
              </span>
              <span className="text-[11px] text-ink-secondary mt-0.5 block">
                Biologia rozszerzona
              </span>
            </div>
          </NavLink>
          <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-surface border border-border-hairline text-ink-secondary tabular-nums shrink-0">
            2027
          </span>
        </div>

        {/* Compact 18-Chapter Selector */}
        <div className="px-3 pt-3 pb-1 relative">
          <button
            type="button"
            onClick={() => setChapterDropdownOpen((o) => !o)}
            aria-expanded={chapterDropdownOpen}
            className="w-full px-3 py-2 rounded-lg bg-surface border border-border-hairline hover:border-border-strong transition-colors text-left flex items-center justify-between gap-2 cursor-pointer"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-mono text-[11px] tabular-nums">
                <span className="text-brand-green font-medium">Dział I</span>
                <span className="text-ink-muted">·</span>
                <span className="text-ink-secondary">
                  {masteredTopicsCount}/{CHEMIZM_ZYCIA_TOPICS.length} tematów
                </span>
              </div>
              <div className="text-[13px] font-medium text-ink-primary truncate mt-0.5">
                Chemizm życia
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-ink-muted shrink-0 transition-transform duration-150 ${
                chapterDropdownOpen ? 'rotate-180' : ''
              }`}
              strokeWidth={1.5}
            />
          </button>

          {chapterDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setChapterDropdownOpen(false)}
              />
              <div className="absolute left-3 right-3 mt-1.5 bg-surface border border-border-hairline rounded-xl shadow-[0_8px_24px_rgba(24,25,23,0.08)] z-40 max-h-80 overflow-y-auto py-1.5">
                <div className="px-3 py-1.5 border-b border-border-hairline flex items-center justify-between text-[11px] font-mono tabular-nums">
                  <span className="text-ink-secondary">Podstawa 2027 (18 działów)</span>
                  <span className="text-brand-green font-medium">{curriculum.totalItems} wym.</span>
                </div>
                {curriculum.chapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setChapterDropdownOpen(false);
                      navigate(ch.hasDemoContent ? '/' : '/podstawa');
                    }}
                    className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                      ch.hasDemoContent
                        ? 'bg-brand-green-soft text-brand-green font-medium'
                        : 'text-ink-secondary hover:bg-canvas'
                    }`}
                  >
                    <div className="flex items-baseline gap-2 min-w-0">
                      <span className="font-mono text-[11px] w-7 shrink-0">{ch.roman}.</span>
                      <span className="truncate">{ch.title}</span>
                    </div>
                    {ch.hasDemoContent ? (
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-brand-green text-white shrink-0">
                        Aktywny
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] text-ink-muted shrink-0">Wkrótce</span>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Navigation */}
        <nav
          className="flex-1 px-3 py-4 flex flex-col justify-between overflow-y-auto"
          aria-label="Nawigacja główna"
        >
          <div className="space-y-6">
            <div>
              <div className="px-2.5 pb-2 text-xs text-ink-muted">Nauka</div>
              <div className="space-y-0.5">
                {MAIN_NAV.map(({ to, label, icon: Icon, end, prefix }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className={({ isActive }) => {
                      const active = isActivePath(isActive, prefix);
                      return `relative flex items-center justify-between h-9 px-2.5 rounded-lg text-sm transition-colors duration-150 ${
                        active
                          ? 'bg-surface text-brand-green font-medium border border-border-hairline shadow-[0_1px_2px_rgba(24,25,23,0.04)]'
                          : 'text-ink-secondary hover:bg-surface/70 hover:text-ink-primary border border-transparent'
                      }`;
                    }}
                  >
                    {({ isActive }) => {
                      const active = isActivePath(isActive, prefix);
                      return (
                        <>
                          {active && (
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-brand-green"
                            />
                          )}
                          <span className="flex items-center gap-2.5">
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                active ? 'text-brand-green' : 'text-ink-muted'
                              }`}
                              strokeWidth={1.5}
                            />
                            <span>{label}</span>
                          </span>
                          {to === '/fiszki' && dueCount > 0 && (
                            <span
                              className={`font-mono text-[11px] px-1.5 py-0.5 rounded tabular-nums ${
                                active
                                  ? 'bg-brand-green-soft text-brand-green font-medium'
                                  : 'bg-surface-subtle text-ink-secondary'
                              }`}
                            >
                              {dueCount}
                            </span>
                          )}
                        </>
                      );
                    }}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border-hairline">
              <div className="px-2.5 pb-2 text-xs text-ink-muted">Materiały CKE</div>
              <div className="space-y-0.5">
                {EXTRA_NAV.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      `relative flex items-center gap-2.5 h-9 px-2.5 rounded-lg text-sm transition-colors duration-150 ${
                        isActive
                          ? 'bg-surface text-brand-green font-medium border border-border-hairline shadow-[0_1px_2px_rgba(24,25,23,0.04)]'
                          : 'text-ink-secondary hover:bg-surface/70 hover:text-ink-primary border border-transparent'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-brand-green"
                          />
                        )}
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-brand-green' : 'text-ink-muted'
                          }`}
                          strokeWidth={1.5}
                        />
                        <span>{label}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* Footer: Sync Status + Account */}
        <div className="p-3 border-t border-border-hairline bg-sidebar space-y-2">
          <div className="px-2 flex items-center gap-2 text-xs text-ink-secondary">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                user ? 'bg-brand-green' : 'bg-warn'
              }`}
            />
            <span className="truncate" title={user?.email ?? 'Zapis lokalny · Tryb gościa'}>
              {user ? `Chmura · ${user.email}` : 'Zapis lokalny · Tryb gościa'}
            </span>
          </div>

          <NavLink
            to="/konto"
            className={({ isActive }) =>
              `w-full h-9 px-3 rounded-lg border text-xs font-medium flex items-center justify-center gap-2 transition-colors ${
                isActive
                  ? 'bg-brand-green-soft border-brand-green text-brand-green'
                  : 'bg-surface border-border-hairline hover:border-brand-green text-ink-primary'
              }`
            }
          >
            <User className="w-3.5 h-3.5 text-ink-muted" strokeWidth={1.5} />
            <span>{user ? 'Konto i synchronizacja' : 'Zaloguj i synchronizuj'}</span>
          </NavLink>

          {user && (
            <button
              type="button"
              onClick={() => void signOut()}
              className="w-full h-8 flex items-center justify-center gap-2 rounded-lg text-xs text-ink-secondary hover:bg-surface/70 hover:text-ink-primary transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-ink-muted" strokeWidth={1.5} />
              <span>Wyloguj</span>
            </button>
          )}
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="md:hidden flex items-center justify-between px-4 h-14 bg-sidebar border-b border-border-hairline sticky top-0 z-20">
        <NavLink to="/" className="flex items-center gap-2">
          <img src="/favicon.svg" alt="" className="w-6 h-6 rounded-md" />
          <span className="text-sm font-semibold text-ink-primary">Maturoza</span>
          <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-surface border border-border-hairline text-brand-green font-medium">
            Dział I
          </span>
        </NavLink>
        <NavLink
          to="/konto"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary px-2.5 h-8 rounded-lg border border-border-hairline bg-surface"
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${user ? 'bg-brand-green' : 'bg-warn'}`}
          />
          <span>{user ? 'Konto' : 'Tryb gościa'}</span>
        </NavLink>
      </header>

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Desktop Context Top Bar */}
        <div className="hidden md:flex items-center justify-between h-12 px-8 lg:px-10 border-b border-border-hairline bg-canvas/85 backdrop-blur-sm sticky top-0 z-10">
          <div className="text-xs text-ink-primary font-medium">{getSectionLabel(pathname)}</div>
          <div className="flex items-center gap-4 text-xs text-ink-secondary">
            <span className="font-mono text-[11px] text-ink-muted">
              Formuła CKE 2027 · PWA Offline
            </span>
            <NavLink
              to="/konto"
              className="inline-flex items-center gap-1.5 hover:text-ink-primary transition-colors"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${user ? 'bg-brand-green' : 'bg-warn'}`}
              />
              <span>{user ? 'Zsynchronizowano' : 'Zapis lokalny'}</span>
            </NavLink>
          </div>
        </div>

        <main className="flex-1 pb-20 md:pb-12">
          {syncError && (
            <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10 pt-4">
              <div className="px-4 py-2.5 rounded-lg bg-danger-soft border border-danger/20 text-xs text-danger">
                Nie udało się zsynchronizować postępu: {syncError}
              </div>
            </div>
          )}
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10 py-6 md:py-8 animate-page-enter">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile Bottom Nav (5 slots including Więcej drawer) */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 bg-sidebar border-t border-border-hairline grid grid-cols-5 z-20"
        aria-label="Nawigacja mobilna"
      >
        {MAIN_NAV.map(({ to, label, mobileLabel, icon: Icon, end, prefix }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setMobileMoreOpen(false)}
            className={({ isActive }) => {
              const active = isActivePath(isActive, prefix);
              return `relative flex flex-col items-center justify-center h-14 gap-1 text-[11px] transition-colors ${
                active ? 'text-brand-green font-medium' : 'text-ink-secondary'
              }`;
            }}
          >
            <Icon className="w-4 h-4" strokeWidth={1.5} />
            <span>{mobileLabel ?? label}</span>
            {to === '/fiszki' && dueCount > 0 && (
              <span className="absolute top-1.5 right-3 font-mono text-[10px] px-1 rounded bg-brand-green text-white tabular-nums">
                {dueCount}
              </span>
            )}
          </NavLink>
        ))}

        <button
          type="button"
          onClick={() => setMobileMoreOpen((o) => !o)}
          aria-expanded={mobileMoreOpen}
          className={`flex flex-col items-center justify-center h-14 gap-1 text-[11px] transition-colors cursor-pointer ${
            isMoreActive ? 'text-brand-green font-medium' : 'text-ink-secondary'
          }`}
        >
          <MoreHorizontal className="w-4 h-4" strokeWidth={1.5} />
          <span>Więcej</span>
        </button>
      </nav>

      {/* Mobile More Sheet */}
      {mobileMoreOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-ink-primary/25 flex items-end"
          onClick={() => setMobileMoreOpen(false)}
        >
          <div
            className="w-full bg-canvas border-t border-border-hairline rounded-t-2xl p-4 space-y-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-border-hairline">
              <span className="text-xs font-medium text-ink-secondary">
                Materiały CKE i konto
              </span>
              <button
                type="button"
                onClick={() => setMobileMoreOpen(false)}
                aria-label="Zamknij menu"
                className="p-1 text-ink-secondary hover:text-ink-primary cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
            {EXTRA_NAV.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMobileMoreOpen(false)}
                className="w-full p-3 rounded-xl bg-surface border border-border-hairline flex items-center justify-between text-sm font-medium text-ink-primary"
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-brand-green" strokeWidth={1.5} />
                  <span>{label}</span>
                </span>
                <ChevronRight className="w-4 h-4 text-ink-muted" strokeWidth={1.5} />
              </NavLink>
            ))}
            <NavLink
              to="/konto"
              onClick={() => setMobileMoreOpen(false)}
              className="w-full p-3 rounded-xl bg-sidebar border border-border-hairline flex items-center justify-between text-sm font-medium text-ink-primary"
            >
              <span className="flex items-center gap-2.5">
                <User className="w-4 h-4 text-brand-green" strokeWidth={1.5} />
                <span>Konto i synchronizacja Supabase</span>
              </span>
              <ChevronRight className="w-4 h-4 text-ink-muted" strokeWidth={1.5} />
            </NavLink>
          </div>
        </div>
      )}
    </div>
  );
}
