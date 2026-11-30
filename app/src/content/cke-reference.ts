export interface OperationalVerbGuide {
  verb: string;
  requirement: string;
  template: string;
  trap: string;
}

export const CKE_OPERATIONAL_VERBS: OperationalVerbGuide[] = [
  {
    verb: 'Podaj / Wymień',
    requirement: 'Sama nazwa (struktury, procesu, hormonu, gatunku) bez opisu i wyjaśniania.',
    template: '1–3 słowa, np. „Mitochondrium” lub „Wiązanie β-glikozydowe”.',
    trap: 'Dopisanie zbędnego wyjaśnienia z drobnym błędem merytorycznym zeruje cały punkt.',
  },
  {
    verb: 'Określ / Przedstaw',
    requirement: 'Zwięzłe podanie istoty zjawiska, kierunku zmiany albo funkcji z użyciem terminologii biologicznej.',
    template: 'Jedno konkretne zdanie bez wchodzenia w głęboki mechanizm molekularny.',
    trap: 'Zbyt ogólne sformułowania typu „wpływa dobrze” zamiast „zwiększa szybkość reakcji”.',
  },
  {
    verb: 'Opisz',
    requirement: 'Przedstawienie budowy obiektu albo przebiegu procesu krok po kroku (jak?, nie dlaczego?).',
    template: 'Kolejność zdarzeń lub elementy budowy w logicznym następstwie.',
    trap: 'Pomylenie z „Wyjaśnij” albo podanie samej nazwy procesu bez jego przebiegu.',
  },
  {
    verb: 'Porównaj',
    requirement: 'Wskazanie podobieństwa i/lub różnicy odnoszących się do OBU obiektów według tego samego kryterium.',
    template: '„U X występuje cecha A, natomiast u Y występuje cecha B” (w jednym zdaniu).',
    trap: 'Opisanie tylko jednego obiektu bez wyraźnego odniesienia do drugiego.',
  },
  {
    verb: 'Wykaż',
    requirement: 'Udowodnienie istnienia związku między dwoma faktami (najczęściej: cecha budowy → funkcja/adaptacja).',
    template: '„Obecność [cecha budowy] umożliwia/usprawnia [funkcja]”.',
    trap: 'Przepisanie cechy budowy z tekstu bez powiązania jej z konkretną korzyścią biologiczną.',
  },
  {
    verb: 'Wyjaśnij',
    requirement: 'Pełny łańcuch przyczynowo-skutkowy: przyczyna → mechanizm pośredni → skutek.',
    template: '„Ponieważ [przyczyna], dochodzi do [mechanizm], w wyniku czego [skutek]”.',
    trap: 'Przeskoczenie z przyczyny prosto do skutku bez ogniwa pośredniego (najczęstsze 0 pkt).',
  },
  {
    verb: 'Uzasadnij',
    requirement: 'Podanie argumentu (faktu biologicznego z danych zadania lub wiedzy) potwierdzającego tezę/wybór.',
    template: 'Konkretny dowód odniesiony do gatunku/substancji/wykresu z polecenia.',
    trap: 'Zacytowanie samej definicji podręcznikowej bez odniesienia do danych w zadaniu.',
  },
];

export const CKE_FORMULA_CARD_ITEMS = [
  {
    pages: 'Str. 4',
    title: 'Potencjał wody, Hardy–Weinberg, zasady azotowe, ATP',
    details: 'Wzór ΨW = ΨS + ΨP; równania p + q = 1 i p² + 2pq + q² = 1; pełne wzory strukturalne A, G, C, T, U; wzory kwasu mlekowego, pirogronowego, jabłkowego i cytrynowego; schemat hydrolizy ATP → ADP + Pi.',
  },
  {
    pages: 'Str. 5',
    title: 'Wzory statystyczne i tabela kodu genetycznego',
    details: 'Średnia arytmetyczna i ważona, odchylenie standardowe (s), błąd standardowy, reguła 3 sigm oraz kompletna tabela 64 kodonów mRNA (START i STOP).',
  },
  {
    pages: 'Str. 6–8',
    title: 'Wszystkie 20 aminokwasów białkowych + stałe dysocjacji',
    details: 'Wzory strukturalne, kody trzyliterowe, punkt izoelektryczny (pI) i grupy boczne R (od razu widać aminokwasy kwasowe, zasadowe, siarkowe i aromatyczne).',
  },
  {
    pages: 'Str. 11',
    title: 'Wskaźniki kwasowo-zasadowe (pH)',
    details: 'Zakresy i barwy m.in. błękitu bromotymolowego, oranżu metylowego i fenoloftaleiny — kluczowe w doświadczeniach z CO2.',
  },
  {
    pages: 'Str. 13–15',
    title: 'Entalpie spalania, rozpuszczalność soli i układ okresowy',
    details: 'Porównanie energii spalania glukozy i kwasu stearynowego, tabela rozpuszczalności oraz masy atomowe i elektroujemność pierwiastków.',
  },
];

export const CKE_METHODOLOGY_RULES = [
  {
    term: 'Problem badawczy',
    rule: 'Zawsze pytanie („Czy czynnik X wpływa na Y?”) lub równoważnik zdania („Wpływ X na Y”). Nigdy zdanie twierdzące.',
  },
  {
    term: 'Hipoteza',
    rule: 'Zdanie oznajmujące (możliwe do obalenia), np. „Wzrost temperatury powyżej 60°C powoduje denaturację enzymu i spadek jego aktywności”.',
  },
  {
    term: 'Próba kontrolna',
    rule: 'Pozbawiona badanego czynnika (lub w warunkach wyjściowych). Stanowi punkt odniesienia, pozwalający przypisać wynik wyłącznie badanej zmiennej.',
  },
  {
    term: 'Zmienne',
    rule: 'Niezależna = to, co zmieniasz; Zależna = to, co mierzysz; Stałe (kontrolowane) = identyczne w obu próbach (np. temperatura, pH, szczep).',
  },
  {
    term: 'Słupki błędów (SD)',
    rule: 'Odchylenie standardowe oznacza przedział typowych wyników wokół średniej — NIE jest zakresem min–max wszystkich pomiarów.',
  },
];
