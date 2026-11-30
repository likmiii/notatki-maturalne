# AGENTS.md — Przewodnik projektu Maturoza

Ten plik daje każdemu agentowi AI i programiście pełny kontekst projektu od razu po otwarciu repozytorium na nowym komputerze.

## 1. Czym jest aplikacja i kierunek rozwoju
**Maturoza** to aplikacja webowa (PWA) do aktywnej nauki do **matury rozszerzonej z biologii (formuła CKE 2027)**.
- **Kierunek:** jedno spójne narzędzie od notatek i schematów do zadań arkuszowych i powtórek FSRS — działa bez logowania (zapis lokalny w `localStorage`), a po zalogowaniu synchronizuje postęp w chmurze (Supabase) z automatycznym przeniesieniem danych gościa.
- **Obecny zakres treści:** pełny **Dział I — Chemizm życia** (6 tematów, 8 interaktywnych rycin SVG z trybem zakrywania etykiet, 30 fiszek FSRS, zadania otwarte i zamknięte CKE) oraz pełny parser **Podstawy programowej 2027** (18 działów, 300 wymagań) i **Ściąga CKE** (czasowniki operacyjne, Karta Wzorów, metodologia doświadczeń).
- **Kolejne etapy (roadmap):** stopniowe dodawanie treści merytorycznych dla działów II–XVIII na podstawie `biologia/podstawa-programowa-2027.md` oraz wdrożenie produkcyjne frontendu (np. Vercel / Cloudflare Pages / Netlify).

## 2. Stack i struktura katalogów
- **Frontend (`app/`):** React 19 + TypeScript + Vite 6 + Tailwind CSS 4 + `react-router-dom` 7 + `lucide-react` + `ts-fsrs` + `vite-plugin-pwa` + `@supabase/supabase-js`.
- **Testy:** Vitest + `jsdom` (`app/src/lib/core.test.ts`, `app/src/App.test.tsx`).
- **Backend / Baza:** Supabase (PostgreSQL + RLS + Supabase Auth PKCE + Edge Functions).
- **Kluczowe ścieżki:**
  - `app/src/contexts/AppContext.tsx` — stan sesji Supabase, wybór repozytorium (`LocalProgressRepo` vs `SupabaseProgressRepo`), merge postępu gościa przy pierwszym logowaniu, jednorazowe wywołanie `send-welcome-email`.
  - `app/src/lib/supabase.ts` — klient Supabase skonfigurowany z `flowType: 'pkce'`.
  - `app/src/lib/progress-repo.ts` — warstwa zapisu (`upsert` z `onConflict: 'user_id,item_id'` oraz `'user_id,card_id'`).
  - `app/src/lib/fsrs.ts` — wrapper na `ts-fsrs`.
  - `app/src/components/Layout.tsx` — boczny panel z przełącznikiem 18 działów i dolna nawigacja mobilna (5 pozycji z panelem „Więcej”).
  - `app/src/components/BiologyDiagrams.tsx` — 8 naukowych rycin SVG z obsługą `clozeMode` (`[ ? odsłoń ]`).
  - `app/src/components/HedgehogMascot.tsx` — maskotka aplikacji (**Spajk**).
  - `app/src/content/` — dane merytoryczne Działu I oraz `curriculum-2027.json` generowany przez `app/scripts/build-curriculum.mjs` z `biologia/podstawa-programowa-2027.md`.
  - `app/supabase/schema.sql` — pełny schemat bazy danych (tabele, indeksy, `CHECK` constraints, `REVOKE` dla `anon`, polityki RLS).
  - `app/supabase/templates/confirm-signup.html` — polski szablon maila potwierdzającego rejestrację e-mail/hasło.
  - `app/supabase/functions/send-welcome-email/index.ts` — wdrożona Edge Function (`verify_jwt: true`) wysyłająca jednorazowego maila powitalnego przez API Resend.
  - `biologia/` — pliki markdown z podstawą programową i indeksami (ciężkie źródłowe `.pdf` i `.jpg` są lokalne i wykluczone przez `.gitignore`).

## 3. Komendy robocze (z katalogu `app/`)
```powershell
npm install            # instalacja zależności
npm run dev            # buduje curriculum-2027.json i uruchamia serwer Vite
npm test               # uruchamia testy jednostkowe i UI (Vitest)
npm run build          # build:curriculum + tsc -b + vite build (PWA)
npm run build:curriculum
```

## 4. Konwencje UI, maskotki i testów
- **Styl „Warm Editorial Lab” (zgodny z `unslop`):**
  - Paleta: tło `#FBFBF9`, sidebar `#F4F3EF`, karty `#FFFFFF`, obramowania `#E4E2DA` / `#C8C5BA`, tekst `#181917` / `#5C5E58` / `#6E7068`, akcent głębokiej zieleni `#154734` (tło `#EEF5F1`), ostrzeżenia CKE w bursztynie `#B45309` (`#FFFBEB`).
  - Typografia: `Newsreader` (nagłówki), `Plus Jakarta Sans` (interfejs), `JetBrains Mono` (kody i liczby z `tabular-nums`).
  - Zakazy UI: brak gradientów, kolorowych cieni/blasków, emoji jako ikon, wykrzykników w copy, wielkich liter z szerokim trackingiem (`UPPERCASE`) i `animate-pulse` / `transition-all`.
- **Maskotka Spajk (`HedgehogMascot.tsx`):**
  - Oryginalny **leśny jeż** (kasztanowe kolce `#6B4C35` / `#856146`, kremowy pyszczek `#FDF6E7`, botaniczny zielony szaliczek `#154734`, brązowe łapki). **Nie** używaj niebieskich kolców ani czerwonych butów kojarzonych z Sonikiem.
- **Krytyczna zasada dla testów (`App.test.tsx`):**
  - Testy na `/temat/*` sprawdzają dokładną liczbę `svg[role="img"]`. Atrybut `role="img"` mogą mieć **wyłącznie** ryciny w `BiologyDiagrams.tsx`. Wszystkie inne SVG (`HedgehogMascot`, ikony, logo) muszą mieć `aria-hidden="true"`.

## 5. Stan Supabase i konfiguracja środowiska (bez sekretów)
- **Projekt Supabase:** nazwa `maturoza`, project ref `tanxmqaxhlscotmxsgeu`, organizacja `EmilSliw's Org`, region `eu-central-1` (Frankfurt).
- **Wdrożone migracje SQL:**
  1. `init_maturoza_schema` — tabele `curriculum_progress`, `flashcard_reviews`, `task_attempts` z indeksami i RLS (`to authenticated`, `(select auth.uid()) = user_id`).
  2. `harden_constraints` — walidacje długości pól tekstowych i zakresu punktów (`0 <= earned_points <= max_points`).
  3. `revoke_anon_table_privileges` — cofnięcie uprawnień SQL roli `anon` na tabelach danych użytkownika.
  4. `add_welcome_email_tracking` — tabela `user_welcome_emails` (PK `user_id`, RLS `SELECT` dla `authenticated`, `anon` odcięty) gwarantująca wysyłkę maila powitalnego raz na konto.
- **Wdrożona Edge Function:** `send-welcome-email` (wersja `4`, `verify_jwt: true`, `status: ACTIVE`) — szablon maila bez inline `<svg>` (kafelek monogramu `M` + podpis Georgia).
- **Auth i wysyłka maili (zweryfikowane):** Custom SMTP (Resend, `GOTRUE_RATE_LIMIT_EMAIL_SENT = 30`), sekret `RESEND_API_KEY` w *Edge Functions → Secrets* oraz szablony bez inline `<svg>` (`confirm-signup.html` i `send-welcome-email`) działają i zostały potwierdzone testową wysyłką maila.
- **Ograniczenie przed produkcją (Resend sandbox):** dopóki nie zostanie podpięta własna zweryfikowana domena oraz sekrety `WELCOME_FROM_EMAIL` i `PUBLIC_SITE_URL`, domyślny nadawca `onboarding@resend.dev` dostarcza maile wyłącznie na adres właściciela konta Resend. W obu szablonach celowo pominięto inline `<svg>` (wycinane przez Gmail/Outlook); hostowany PNG Spajka można dodać po uruchomieniu domeny HTTPS.
- **Zmienne lokalne:** wymagany jest nieśledzony plik `app/.env.local` (na wzór `app/.env.example`) z `VITE_SUPABASE_URL` i publicznym kluczem `VITE_SUPABASE_ANON_KEY` (`sb_publishable_...`).
- **Bezpieczeństwo:** nigdy nie zapisuj w repozytorium `app/.env.local`, `service_role` / `sb_secret_...`, klucza `RESEND_API_KEY` ani danych OAuth Google.

## 6. Na czym skończyliśmy i co dalej (handoff na kolejny komputer)
- **Ukończone:** pełny Dział I (Chemizm życia), parser podstawy programowej 2027 (18 działów / 300 wymagań), Ściąga CKE, testy Vitest (`9/9`), integracja Supabase (schemat + RLS + Auth PKCE), autouzupełnianie formularza w `AuthPage.tsx`, `scroll-padding-top` w `index.css` oraz działające maile (potwierdzenie rejestracji + Edge Function `send-welcome-email` v4 przez Resend).
- **Start na nowym komputerze:** `git pull` → `cd app && npm install` → odtworzenie `app/.env.local` na podstawie `app/.env.example` → `npm run dev`.
- **Kolejne kroki do realizacji:**
  1. Rozbudowa treści merytorycznych o kolejne działy (**Dział II–XVIII**) na podstawie `biologia/podstawa-programowa-2027.md` (notatki, ryciny SVG z `role="img"` i `clozeMode`, fiszki FSRS, zadania CKE).
  2. Wdrożenie produkcyjne frontendu (np. Vercel / Cloudflare Pages / Netlify), a po podpięciu domeny: aktualizacja `Site URL` i `Redirect URLs` w Supabase Auth, dodanie sekretów `PUBLIC_SITE_URL` i `WELCOME_FROM_EMAIL` (zweryfikowana domena w Resend) oraz ew. podmiana monogramu `M` w mailach na hostowany PNG Spajka.
  3. Jeśli logowanie Google ma działać na produkcji / nie było jeszcze testowane: weryfikacja Google OAuth (`Client ID` i `Client Secret` w *Authentication → Providers → Google*, callback: `https://tanxmqaxhlscotmxsgeu.supabase.co/auth/v1/callback`).
