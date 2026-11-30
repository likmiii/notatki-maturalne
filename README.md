# Maturoza — Biologia Matura 2027

Aplikacja webowa (PWA) do aktywnej nauki do matury rozszerzonej z biologii według podstawy programowej 2027: interaktywne schematy z trybem zakrywania etykiet, fiszki z algorytmem powtórek FSRS, zadania maturalne CKE z kluczem oraz checklista 300 wymagań.

Dla agentów AI i szczegółowej architektury zobacz [AGENTS.md](./AGENTS.md).

## Uruchomienie na nowym komputerze (laptopie)

1. Sklonuj repozytorium i przejdź do aplikacji:
   ```powershell
   git clone <URL_TWOJEGO_REPO>
   cd notatki-maturalne/app
   npm install
   ```

2. Skonfiguruj zmienne środowiskowe (plik jest ignorowany przez Git):
   ```powershell
   Copy-Item .env.example .env.local
   ```
   Uzupełnij w `app/.env.local`:
   - `VITE_SUPABASE_URL=https://tanxmqaxhlscotmxsgeu.supabase.co`
   - `VITE_SUPABASE_ANON_KEY=<publishable_key z Supabase Dashboard -> Settings -> API Keys>`

   > Nigdy nie wpisuj do `.env.local` ani do repozytorium kluczy prywatnych (`service_role` / `sb_secret_...`).

3. Uruchom lokalnie:
   ```powershell
   npm run dev
   ```

## Przydatne komendy (w katalogu `app/`)

- `npm run dev` — buduje bazę podstawy programowej i startuje serwer deweloperski Vite
- `npm test` — uruchamia testy (`Vitest`)
- `npm run build` — weryfikuje TypeScript (`tsc -b`) i buduje wersję produkcyjną PWA

## Uwaga o materiałach źródłowych

Katalog `biologia/` zawiera pliki markdown z podstawą programową i indeksami. Ciężkie lokalne pliki `.pdf` i `.jpg` są pomijane przez `.gitignore`, aby nie obciążać repozytorium.
