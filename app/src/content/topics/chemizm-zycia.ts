import type { StudyTopic } from '../../types/study';

export const CHEMIZM_ZYCIA_TOPICS: StudyTopic[] = [
  {
    id: '01-sklad-chemiczny',
    chapterId: 'I',
    order: 1,
    title: 'Skład chemiczny organizmów — makro- i mikroelementy',
    shortTitle: 'Skład chemiczny',
    estimatedMinutes: 35,
    curriculumIds: ['I.1.1', 'I.1.2'],
    ckeFormulaCardHint:
      'Układ okresowy pierwiastków (masy atomowe i elektroujemność) jest na str. 15 Karty Wzorów CKE — nie ucz się liczb atomowych ani mas.',
    diagrams: [
      {
        id: 'elements-hierarchy',
        title: 'Schemat podziału pierwiastków budujących organizmy',
        caption: 'Podział na makroelementy (biogenne CHONSP + pozostałe) oraz kluczowe w podstawie 2027 mikroelementy (Fe, I, F).',
      },
    ],
    keyRules: [
      {
        title: 'Pierwiastki biogenne (CHONSP)',
        mechanism: 'Stanowią główny szkielet związków organicznych: C, H, O budują wszystkie związki organiczne; N wchodzi w skład aminokwasów i zasad azotowych; S stabilizuje strukturę III-rzędową białek (mostki disiarczkowe w cysteinie); P buduje kwasy nukleinowe, fosfolipidy i ATP.',
        example: 'Uwaga CKE: fosfor (P) NIE wchodzi w skład standardowych 20 aminokwasów — może trafić do białka dopiero przez modyfikację potranslacyjną (fosforylację).',
      },
      {
        title: 'Wapń (Ca) — mnemotechnika KKK',
        mechanism: 'Kości (składnik mineralny), Krzepnięcie krwi (kofaktor kaskady krzepnięcia) oraz sKurcz mięśni (uwalniany z siateczki śródplazmatycznej uruchamia przesuwanie miofilamentów).',
      },
      {
        title: 'Magnez (Mg)',
        mechanism: 'Centralny atom pierścienia chlorofilu (niezbędny do fotosyntezy), aktywator wielu enzymów oraz stabilizator pracy układu nerwowego i serca.',
      },
      {
        title: 'Sód (Na), potas (K) i chlor (Cl)',
        mechanism: 'Utrzymują równowagę osmotyczną i potencjał spoczynkowy/czynnościowy błon neuronów (pompa Na+/K+); chlor dodatkowo tworzy kwas solny (HCl) w żołądku.',
      },
      {
        title: 'Mikroelementy wymagane w podstawie 2027 (Fe, I, F)',
        mechanism: 'Żelazo (Fe) — centralny atom hemu w hemoglobinie, mioglobinie i cytochromach; Jod (I) — składnik hormonów tarczycy (tyroksyny, trijodotyroniny); Fluor (F) — wzmacnia szkliwo zębów (fluoroapatyt).',
      },
    ],
    commonTraps: [
      'Częsty błąd maturalny: zaliczenie żelaza (Fe) do makroelementów — w podstawie programowej Fe, I oraz F to mikroelementy.',
      'Fosfor NIE buduje „zwykłych” aminokwasów (w przeciwieństwie do siarki obecnej w cysteinie i metioninie).',
    ],
    blurtingPrompts: [
      'Rozpisz podział pierwiastków: 6 biogennych (CHONSP) + 5 pozostałych makroelementów + 3 wymagane mikroelementy.',
      'Podaj po 2 konkretne funkcje dla Ca, Mg, Na/K/Cl oraz po 1 głównej funkcji dla Fe, I, F.',
    ],
  },
  {
    id: '02-woda',
    chapterId: 'I',
    order: 2,
    title: 'Woda — budowa cząsteczki i 8 właściwości biologicznych',
    shortTitle: 'Woda',
    estimatedMinutes: 40,
    curriculumIds: ['I.1.3'],
    ckeFormulaCardHint:
      'Wzór na potencjał wody (ΨW = ΨS + ΨP) znajduje się na str. 4 Karty Wzorów CKE.',
    diagrams: [
      {
        id: 'water-properties',
        title: 'Dipol wody, wiązania wodorowe i konsekwencje biologiczne',
        caption: 'Polarność H2O (δ− przy tlenie, δ+ przy wodorach) napędza hydratację, kohezję/adhezję oraz anomalię gęstości w 4°C.',
      },
    ],
    keyRules: [
      {
        title: 'Polarność (dipol) → dobry rozpuszczalnik',
        mechanism: 'Atom tlenu silniej przyciąga elektrony (δ−) niż atomy wodoru (δ+). Cząsteczki wody tworzą otoczki hydratacyjne wokół jonów (np. Na+, Cl−) i cząsteczek polarnych, umożliwiając transport substancji i reakcje biochemiczne.',
        example: 'Woda jest też bezpośrednio substratem (hydroliza, fotosynteza) lub produktem (oddychanie tlenowe, synteza wiązania peptydowego).',
      },
      {
        title: 'Kohezja + adhezja → napięcie powierzchniowe i kapilarność',
        mechanism: 'Wiązania wodorowe między cząsteczkami wody (kohezja) tworzą duże napięcie powierzchniowe (unoszenie drobnych owadów). Przyleganie do polarnych ścian naczyń (adhezja) razem z kohezją umożliwia ciągły transport słupa wody w drewnie roślin (zjawisko kapilarne).',
      },
      {
        title: 'Maksymalna gęstość w 4°C (lód jest lżejszy od wody)',
        mechanism: 'Podczas zamarzania wiązania wodorowe tworzą ażurową sieć krystaliczną o większej objętości i mniejszej gęstości. Lód unosi się na powierzchni i izoluje cieplnie wodę przy dnie (ok. 4°C), dzięki czemu organizmy wodne przeżywają zimę.',
      },
      {
        title: 'Duże ciepło właściwe i duże ciepło parowania',
        mechanism: 'Duże ciepło właściwe wymaga pochłonięcia dużej ilości energii do zmiany temperatury — stabilizuje temperaturę ciała i zbiorników wodnych. Duże ciepło parowania pozwala skutecznie chłodzić organizm przy parowaniu potu lub transpiracji u roślin.',
      },
    ],
    commonTraps: [
      'Nie myl dipola z jonem. Cząsteczka wody jest elektrycznie obojętna jako całość — ma jedynie cząstkowe ładunki δ+ i δ−.',
      'Na maturze zawsze łącz właściwość fizyczną z funkcją biologiczną: np. nie pisz samo „ma duże ciepło parowania”, lecz „...dzięki czemu parowanie potu pochłania dużo ciepła i chroni organizm przed przegrzaniem”.',
    ],
    blurtingPrompts: [
      'Narysuj dipol H2O, zaznacz δ+ i δ− oraz wiązanie wodorowe między dwiema cząsteczkami.',
      'Wymień z pamięci 8 właściwości wody i do każdej dopisz 1 konkretny skutek biologiczny.',
    ],
  },
  {
    id: '03-weglowodany',
    chapterId: 'I',
    order: 3,
    title: 'Węglowodany — mono-, di-, polisacharydy i wykrywanie skrobi',
    shortTitle: 'Węglowodany',
    estimatedMinutes: 50,
    curriculumIds: ['I.2.1'],
    ckeFormulaCardHint:
      'Entalpia spalania glukozy i sacharozy (str. 13) jest w Karcie Wzorów CKE. Rozróżnienie α- i β-glukozy musisz znać z pamięci.',
    addedFromCurriculumNote:
      'Uzupełniono o wymagane w podstawie 2027 (I.2.1) doświadczenie wykrywania skrobi w materiale biologicznym — brakowało go na zdjęciach z zeszytu.',
    diagrams: [
      {
        id: 'carbohydrates-bonds',
        title: 'Izomery α/β-glukozy a budowa i funkcja polisacharydów',
        caption: 'Położenie grupy −OH przy węglu C1 decyduje, czy polimer tworzy rozgałęziony magazyn energii (wiązania α), czy sztywne włókna budulcowe (wiązania β).',
      },
      {
        id: 'starch-experiment',
        title: 'Doświadczenie maturalne (I.2.1): wykrywanie skrobi płynem Lugola',
        caption: 'Próba kontrolna (woda) vs badawcza (materiał ze skrobią) — ciemnogranatowe zabarwienie potwierdza obecność skrobi.',
      },
    ],
    keyRules: [
      {
        title: 'Monosacharydy (pentozy i heksozy)',
        mechanism: 'Są dobrze rozpuszczalne w wodzie, słodkie i aktywne osmotycznie (zwiększają stężenie roztworu). W roztworze wodnym przyjmują postać pierścieniową (cykliczną).',
        example: 'Pentozy: ryboza (RNA, ATP), deoksyryboza (DNA). Heksozy: glukoza (główne źródło energii, zwłaszcza dla mózgu), fruktoza (owoce, nektar), galaktoza.',
      },
      {
        title: 'Disacharydy (dwucukry)',
        mechanism: 'Powstają z połączenia 2 monosacharydów wiązaniem O-glikozydowym z odłączeniem cząsteczki H2O.',
        example: 'Sacharoza = glukoza + fruktoza (postać transportowa u roślin); Laktoza = glukoza + galaktoza (mleko ssaków); Maltoza = glukoza + glukoza (produkt trawienia skrobi).',
      },
      {
        title: 'Polisacharydy zapasowe (wiązania α-glikozydowe)',
        mechanism: 'Są nierozpuszczalne w wodzie i nieaktywne osmotycznie (nie zaburzają gospodarki wodnej komórki). Silne rozgałęzienia dają wiele wolnych końców, co przyspiesza enzymatyczne uwalnianie glukozy.',
        example: 'Skrobia (rośliny: amyloza + amylopektyna, bulwy i nasiona); Glikogen (zwierzęta — wątroba i mięśnie — oraz grzyby; silniej rozgałęziony niż skrobia = szybsza mobilizacja energii).',
      },
      {
        title: 'Polisacharydy budulcowe (wiązania β-glikozydowe)',
        mechanism: 'Tworzą proste, nierozgałęzione łańcuchy połączone równolegle licznymi wiązaniami wodorowymi w niezwykle wytrzymałe włókna. Zwierzęta nie mają własnych enzymów trawiących wiązania β-glikozydowe.',
        example: 'Celuloza (polimer β-glukozy — ściany komórkowe roślin); Chityna (polimer N-acetyloglukozaminy / pochodnej β-glukozaminy — ściany komórkowe grzybów i oskórek stawonogów).',
      },
    ],
    experiment: {
      title: 'Wykrywanie skrobi w materiale biologicznym (wymagane w I.2.1)',
      researchProblem: 'Czy w przekrojonej bulwie ziemniaka (lub badanym roztworze) występuje skrobia?',
      controlTrial: 'Probówka / szkiełko z wodą destylowaną (lub tkanką bez skrobi, np. cebula) + kilka kropli płynu Lugola (roztwór I2 w KI).',
      testTrial: 'Przekrojona bulwa ziemniaka (lub zawiesina mąki) + kilka kropli płynu Lugola.',
      observation: 'W próbie kontrolnej barwa pozostaje żółtobrunatna; w próbie badawczej pojawia się ciemnogranatowe (granatowoczarne) zabarwienie.',
      conclusion: 'W bulwie ziemniaka obecna jest skrobia (jod wnika w helikalną strukturę amylozy, dając barwny kompleks).',
    },
    commonTraps: [
      'Dlaczego komórki magazynują skrobię/glikogen zamiast wolnej glukozy? Bo glukoza jest aktywna osmotycznie i spowodowałaby napływ wody do komórki (pęcznienie/lizę), a wielocukry są nierozpuszczalne i osmotycznie obojętne.',
      'Chityna NIE jest zbudowana ze zwykłej glukozy, lecz z pochodnej glukozy zawierającej azot (β-glukozaminy / N-acetyloglukozaminy).',
    ],
    blurtingPrompts: [
      'Wypisz 5 monosacharydów, 3 disacharydy (z ich składnikami!) i 4 polisacharydy (z rodzajem wiązania α/β i występowaniem).',
      'Wyjaśnij w 2 zdaniach związek budowy glikogenu i celulozy z ich funkcjami.',
      'Zaprojektuj doświadczenie wykrywające skrobię: odczynnik, próba kontrolna, obserwacja.',
    ],
  },
  {
    id: '04-bialka',
    chapterId: 'I',
    order: 4,
    title: 'Białka — aminokwasy, struktury I–IV, koagulacja i denaturacja',
    shortTitle: 'Białka',
    estimatedMinutes: 55,
    curriculumIds: ['I.2.2'],
    ckeFormulaCardHint:
      'Wszystkie 20 aminokwasów białkowych (wzory, kody 3-literowe, pI, grupy R) masz na str. 6–8 Karty Wzorów CKE — nie ucz się wzorów aminokwasów na pamięć.',
    addedFromCurriculumNote:
      'Uzupełniono o 2 elementy wymagane w podstawie 2027 (I.2.2), których brakowało na zdjęciach: strukturę IV-rzędową białek oraz obserwację koagulacji (wysalania) vs denaturacji białka.',
    diagrams: [
      {
        id: 'protein-structures',
        title: 'Wiązanie peptydowe oraz 4 poziomy organizacji białka (I–IV)',
        caption: 'Struktura I-rzędowa to sekwencja; II-rzędowa to α-helisa i β-harmonijka; III-rzędowa to pofałdowanie 1 łańcucha; IV-rzędowa występuje wyłącznie przy ≥ 2 podjednostkach.',
      },
      {
        id: 'protein-denaturation',
        title: 'Koagulacja (wysalanie — odwracalna) vs Denaturacja (nieodwracalna)',
        caption: 'Kluczowa różnica CKE: wysalanie usuwa tylko otoczkę wodną bez zrywania wiązań przestrzennych; denaturacja niszczy strukturę II–IV-rzędową i funkcję białka.',
      },
    ],
    keyRules: [
      {
        title: 'Budowa aminokwasu i wiązanie peptydowe',
        mechanism: 'Każdy aminokwas białkowy ma centralny węgiel Cα, grupę aminową (−NH2), karboksylową (−COOH), atom H i zmienny podstawnik R (kwasowy, zasadowy lub obojętny polarny/niepolarny). Wiązanie peptydowe (−CO−NH−) łączy −COOH jednego aminokwasu z −NH2 drugiego z wydzieleniem H2O.',
      },
      {
        title: 'Struktury I-, II-, III- i IV-rzędowa',
        mechanism: 'I-rzędowa: kolejność aminokwasów (wiązania peptydowe). II-rzędowa: α-helisa i β-harmonijka (wiązania wodorowe w szkielecie łańcucha). III-rzędowa: przestrzenne zwinięcie jednego łańcucha (mostki disiarczkowe −S−S− cysteiny, wiązania jonowe, wodorowe, oddziaływania hydrofobowe). IV-rzędowa: ułożenie co najmniej dwóch łańcuchów polipeptydowych (podjednostek), np. hemoglobina (4 podjednostki) lub przeciwciała.',
        example: 'Mioglobina (1 łańcuch + hem) ma maksymalnie strukturę III-rzędową, natomiast hemoglobina (4 łańcuchy) ma strukturę IV-rzędową.',
      },
      {
        title: 'Białka proste vs złożone i kluczowe przykłady z podstawy',
        mechanism: 'Białka proste = same aminokwasy (np. histony, keratyna, albuminy). Białka złożone = aminokwasy + część niebiałkowa: glikoproteiny (cukier, np. interferon, przeciwciała), hemoproteiny (hem: hemoglobina, mioglobina), fosfoproteiny (kazeina), lipoproteiny (LDL, HDL), metaloproteiny (ferrytyna).',
        example: 'Wymagane z nazwy w podstawie: albuminy (transport, ciśnienie osmotyczne), globuliny (odporność), histony (organizacja DNA), kolagen i keratyna (budulcowe), hemoglobina (transport O2), mioglobina (magazyn O2 w mięśniach).',
      },
      {
        title: 'Koagulacja (wysalanie) vs denaturacja',
        mechanism: 'Koagulacja (np. sole metali lekkich: NaCl, MgSO4) polega na usunięciu otoczki hydratacyjnej — cząsteczki łączą się w osad, ale struktura przestrzenna pozostaje nienaruszona (proces odwracalny po dodaniu wody). Denaturacja (wysoka temperatura >42–60°C, sole metali ciężkich jak CuSO4/Pb2+, silne kwasy/zasady, alkohol) zrywa wiązania utrzymujące strukturę II–IV-rzędową → nieodwracalna utrata kształtu i funkcji biologicznej.',
      },
    ],
    experiment: {
      title: 'Wpływ czynników fizycznych i chemicznych na białko jaja kurzego (wymagane w I.2.2)',
      researchProblem: 'Jak sole metali lekkich (NaCl), sole metali ciężkich (CuSO4) oraz wysoka temperatura wpływają na strukturę roztworu białka jaja kurzego?',
      controlTrial: 'Probówka 1: roztwór białka jaja kurzego + woda destylowana (temperatura pokojowa) — roztwór pozostaje klarowny/lekko opalizujący.',
      testTrial: 'Probówka 2: białko + nasycony roztwór NaCl (następnie rozcieńczenie wodą). Probówka 3: białko + CuSO4 (lub ogrzewanie do 80°C), następnie dolanie wody.',
      observation: 'W probówkach 2 i 3 wytrąca się biały osad. Po dodaniu dużej ilości wody osad w probówce 2 (NaCl) rozpuszcza się ponownie, a w probówce 3 (CuSO4 / wysoka temp.) pozostaje trwały.',
      conclusion: 'Sole metali lekkich powodują odwracalną koagulację (wysalanie), natomiast sole metali ciężkich i wysoka temperatura wywołują nieodwracalną denaturację białka.',
    },
    commonTraps: [
      'Denaturacja nie zrywa wiązań peptydowych. Struktura I-rzędowa pozostaje nienaruszona — niszczone są wyłącznie struktury II-, III- i IV-rzędowa.',
      'Gdy CKE pyta o najwyższą rzędowość białka z tekstu, policz liczbę łańcuchów polipeptydowych: 1 łańcuch → max III-rzędowa, ≥ 2 łańcuchy → IV-rzędowa.',
    ],
    blurtingPrompts: [
      'Wymień 4 poziomy struktury białka i wskaż konkretne wiązania stabilizujące każdy z nich.',
      'Porównaj koagulację (wysalanie) i denaturację: czynniki, wpływ na wiązania, odwracalność.',
      'Przypisz funkcję do: albuminy, globuliny, histony, kolagen, keratyna, hemoglobina, mioglobina.',
    ],
  },
  {
    id: '05-lipidy',
    chapterId: 'I',
    order: 5,
    title: 'Lipidy — budowa, wiązanie estrowe, fosfolipidy i steroidy',
    shortTitle: 'Lipidy',
    estimatedMinutes: 45,
    curriculumIds: ['I.2.3'],
    ckeFormulaCardHint:
      'Entalpia spalania kwasu stearynowego (−11 280 kJ/mol) vs glukozy (−2 802 kJ/mol) jest na str. 13 Karty Wzorów CKE — świetnie obrazuje rolę tłuszczów jako gęstego magazynu energii.',
    diagrams: [
      {
        id: 'lipids-membrane',
        title: 'Wiązanie estrowe oraz budowa amfipatycznej dwuwarstwy lipidowej',
        caption: 'Glicerol + kwasy tłuszczowe tworzą tłuszcze właściwe (hydrofobowe), a zamiana 1 kwasu na grupę fosforanową z choliną daje amfipatyczne fosfolipidy budujące błony.',
      },
    ],
    keyRules: [
      {
        title: 'Wiązanie estrowe i kwasy tłuszczowe (nasycone vs nienasycone)',
        mechanism: 'Tłuszcze właściwe (triacyloglicerole) to estry glicerolu (3 grupy −OH) i 3 kwasów tłuszczowych (grupa −COOH), łączące się wiązaniem estrowym z odłączeniem 3 H2O. Kwasy nasycone mają same wiązania pojedyncze (proste łańcuchy, gęste upakowanie → tłuszcze stałe, głównie zwierzęce); nienasycone mają wiązania podwójne C=C (załamania łańcucha → tłuszcze ciekłe, głównie roślinne).',
      },
      {
        title: 'Lipidy proste: tłuszcze właściwe i woski',
        mechanism: 'Są silnie hydrofobowe (nierozpuszczalne w wodzie) i o gęstości mniejszej od wody. Tłuszcze właściwe pełnią rolę wysokoenergetycznego materiału zapasowego, termoizolacji i amortyzacji narządów. Woski tworzą warstwę ochronną ograniczającą utratę wody (kutykula liści i owoców) oraz chronią pióra/futro przed przemakaniem.',
      },
      {
        title: 'Lipidy złożone: fosfolipidy i glikolipidy',
        mechanism: 'Mają budowę amfipatyczną: hydrofilową główkę (glicerol + reszta fosforanowa + cholina lub reszta cukrowa) oraz 2 hydrofobowe ogony kwasów tłuszczowych. W środowisku wodnym samorzutnie tworzą dwuwarstwę lipidową błon biologicznych; glikolipidy po zewnętrznej stronie tworzą glikokaliks (rozpoznawanie komórek).',
      },
      {
        title: 'Lipidy izoprenowe: steroidy (cholesterol) i karotenoidy',
        mechanism: 'Nie zawierają kwasów tłuszczowych ani wiązań estrowych — są pochodnymi izoprenu. Steroidy mają charakterystyczny szkielet 4 sprzężonych pierścieni. Karotenoidy to długie polimery izoprenu: u roślin działają jako barwniki pomocnicze fotosyntezy, a u zwierząt jako antyoksydanty i prekursor witaminy A.',
        example: '4 funkcje cholesterolu: (1) stabilizuje płynność błon komórkowych zwierząt, (2) prekursor kwasów żółciowych, (3) prekursor hormonów steroidowych (płciowych i kory nadnerczy), (4) prekursor witaminy D.',
      },
    ],
    commonTraps: [
      'Lipidy nie są polimerami (w przeciwieństwie do wielocukrów, białek i kwasów nukleinowych) — nie składają się z długiego łańcucha powtarzających się monomerów.',
      'Cholesterol występuje w błonach komórek ZWIERZĘCYCH (u roślin jego odpowiednikami są fitosterole).',
    ],
    blurtingPrompts: [
      'Rozrysuj podział lipidów na proste, złożone i izoprenowe z przykładami.',
      'Wyjaśnij, dlaczego fosfolipidy w wodzie samorzutnie tworzą dwuwarstwę, a tłuszcze właściwe nie.',
      'Wymień 4 biologiczne role cholesterolu u człowieka.',
    ],
  },
  {
    id: '06-kwasy-nukleinowe',
    chapterId: 'I',
    order: 6,
    title: 'Kwasy nukleinowe — budowa nukleotydu, DNA vs RNA i wiązania',
    shortTitle: 'Kwasy nukleinowe',
    estimatedMinutes: 45,
    curriculumIds: ['I.2.4'],
    ckeFormulaCardHint:
      'Pełne wzory strukturalne 5 zasad azotowych (A, G, C, T, U) oraz hydroliza ATP są na str. 4 Karty Wzorów CKE — od razu widać, które zasady to dwupierścieniowe puryny (A, G), a które jednopierścieniowe pirymidyny (C, T, U).',
    addedFromCurriculumNote:
      'Cały podtemat dodany na podstawie podstawy programowej 2027 (I.2.4) — nie było go jeszcze w przesłanych 33 zdjęciach z zeszytu.',
    diagrams: [
      {
        id: 'nucleic-acids',
        title: 'Budowa nukleotydu, wiązania w nici i porównanie DNA vs RNA',
        caption: 'Zwróć uwagę na 4 typy wiązań wymagane na maturze: N-glikozydowe, estrowe, fosfodiestrowe 3′→5′ oraz wodorowe (A=T: 2 wiązania, G≡C: 3 wiązania).',
      },
    ],
    keyRules: [
      {
        title: 'Budowa nukleotydu i wiązania wewnątrz cząsteczki',
        mechanism: 'Nukleotyd = pentoza (ryboza w RNA lub deoksyryboza bez atomu tlenu przy C2′ w DNA) + zasada azotowa (połączona wiązaniem N-glikozydowym z C1′) + reszta fosforanowa(V) (połączona wiązaniem estrowym z C5′). Kolejne nukleotydy w jednej nici łączą się wiązaniami fosfodiestrowymi między węglem C3′ jednego cukru a C5′ następnego (kierunek nici 5′→3′).',
      },
      {
        title: 'Podwójna helisa DNA — komplementarność i antyrównoległość',
        mechanism: 'DNA składa się z dwóch antyrównoległych nici (jedna 5′→3′, druga 3′→5′) połączonych wiązaniami wodorowymi między komplementarnymi zasadami: adenina z tyminą (A=T, 2 wiązania wodorowe) oraz guanina z cytozyną (G≡C, 3 wiązania wodorowe).',
        example: 'Im większy udział par G≡C w cząsteczce DNA, tym wyższa temperatura jej topnienia (denaturacji), bo trzeba zerwać więcej wiązań wodorowych.',
      },
      {
        title: 'Porównanie DNA vs RNA (najczęstsze zadanie z I.2.4)',
        mechanism: 'DNA: deoksyryboza, zasady A, G, C, T, zazwyczaj dwuniciowa helisa, funkcja — trwałe przechowywanie i przekazywanie informacji genetycznej. RNA: ryboza, zasady A, G, C, U (uracyl zamiast tyminy), zazwyczaj jednoniciowy (może lokalnie tworzyć odcinki dwuniciowe, np. tRNA), funkcja — udział w biosyntezie białek (mRNA — matryca, tRNA — transport aminokwasów, rRNA — budowa rybosomów).',
      },
      {
        title: 'Nukleotydy wolne — ATP',
        mechanism: 'ATP (adenozynotrifosforan) to wolny rybonukleotyd z trzema resztami fosforanowymi połączonymi dwoma wysokoenergetycznymi wiązaniami bezwodnikowymi — uniwersalny nośnik energii użytecznej biologicznie.',
      },
    ],
    commonTraps: [
      'Nie myl wiązania fosfodiestrowego (łączy kolejne nukleotydy W JEDNEJ nici) z wiązaniami wodorowymi (łączą DWIE komplementarne nici DNA naprzeciwko siebie).',
      'W RNA również występują wiązania wodorowe (wewnątrz tej samej zwiniętej nici, np. w strukturze koniczyny tRNA między A=U i G≡C).',
    ],
    blurtingPrompts: [
      'Narysuj schemat 2 połączonych nukleotydów i podpisz wiązania: N-glikozydowe, estrowe, fosfodiestrowe oraz końce 5′ i 3′.',
      'Porównaj DNA i RNA według 4 kryteriów: cukier, zasady azotowe, liczba nici, funkcje.',
      'Wyjaśnij, dlaczego fragment DNA bogaty w pary G–C ma wyższą temperaturę denaturacji niż fragment bogaty w A–T.',
    ],
  },
];
