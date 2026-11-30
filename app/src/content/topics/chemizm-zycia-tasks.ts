import type { CkeTask } from '../../types/study';

export const CHEMIZM_ZYCIA_TASKS: CkeTask[] = [
  {
    id: 'cke-i-01',
    topicId: '01-sklad-chemiczny',
    curriculumId: 'I.1.1',
    type: 'closed',
    verb: 'Zadanie zamknięte',
    maxPoints: 1,
    context:
      'Białko FcRn budujące receptor nabłonka jelita składa się z łańcuchów aminokwasowych, a po translacji ulega modyfikacjom potranslacyjnym polegającym m.in. na dołączaniu reszt niebiałkowych.',
    prompt:
      'Który z poniższych makroelementów może wejść w skład białka wyłącznie w wyniku modyfikacji potranslacyjnej (nie występuje w żadnym z 20 standardowych aminokwasów białkowych)?',
    options: [
      { id: 'A', text: 'A. Węgiel (C)' },
      { id: 'B', text: 'B. Azot (N)' },
      { id: 'C', text: 'C. Siarka (S)' },
      { id: 'D', text: 'D. Fosfor (P)' },
    ],
    correctOptionId: 'D',
    scoringCriteria: [
      'Wybór odpowiedzi D — fosfor (P) nie występuje w 20 standardowych aminokwasach (siarka jest obecna w cysteinie i metioninie), więc trafia do białek np. przez fosforylację potranslacyjną.',
    ],
    sampleAnswer: 'D. Fosfor (P)',
    examinerWarning: 'Zadanie wzorowane na zadaniu 1.1 z Informatora CKE od 2024/2025 — możesz potwierdzić skład wszystkich 20 aminokwasów na str. 6–7 Karty Wzorów CKE.',
  },
  {
    id: 'cke-i-02',
    topicId: '01-sklad-chemiczny',
    curriculumId: 'I.1.2',
    type: 'open',
    verb: 'Wyjaśnij',
    maxPoints: 1,
    context:
      'U pacjentki z długotrwałym niedoborem żelaza (Fe) w diecie stwierdzono obniżone stężenie hemoglobiny we krwi oraz szybkie męczenie się podczas niewielkiego wysiłku fizycznego.',
    prompt:
      'Wyjaśnij związek między niedoborem żelaza w organizmie a szybszym męczeniem się mięśni szkieletowych.',
    scoringCriteria: [
      'Wskazanie roli żelaza jako składnika hemu / hemoglobiny (lub mioglobiny).',
      'Wskazanie mechanizmu pośredniego: mniejsza ilość sprawnej hemoglobiny ogranicza transport tlenu do mięśni → spada intensywność oddychania tlenowego (produkcji ATP).',
    ],
    sampleAnswer:
      'Żelazo jest składnikiem hemoglobiny wiążącej tlen, dlatego jego niedobór zmniejsza ilość tlenu transportowanego do mięśni. Skutkuje to ograniczeniem oddychania tlenowego i mniejszą produkcją ATP potrzebnego do skurczu mięśni.',
    examinerWarning: 'Czasownik „Wyjaśnij” wymaga pełnego łańcucha: brak Fe → mniej hemoglobiny/transportu O2 → mniej ATP w oddychaniu tlenowym.',
  },
  {
    id: 'cke-i-03',
    topicId: '02-woda',
    curriculumId: 'I.1.3',
    type: 'open',
    verb: 'Wyjaśnij',
    maxPoints: 1,
    context:
      'Zimą powierzchnia jezior strefy umiarkowanej pokrywa się grubą warstwą lodu, jednak ryby i bezkręgowce wodne są w stanie przeżyć w głębszych warstwach zbiornika.',
    prompt:
      'Wyjaśnij, w jaki sposób właściwości fizyczne wody umożliwiają organizmom wodnym przetrwanie zimy w zamarzających jeziorach.',
    scoringCriteria: [
      'Wskazanie przyczyny fizycznej: woda zamarzając zwiększa objętość / lód ma mniejszą gęstość niż woda ciekła (maksymalna gęstość wody przypada na 4°C).',
      'Wskazanie skutku biologicznego: lód unosi się na powierzchni, tworząc warstwę termoizolacyjną, dzięki czemu zbiornik nie zamarza do dna i na dnie utrzymuje się ciekła woda o temp. ok. 4°C.',
    ],
    sampleAnswer:
      'Woda osiąga maksymalną gęstość w temperaturze 4°C, a podczas zamarzania zwiększa objętość, przez co lód jest lżejszy od wody ciekłej i unosi się na powierzchni. Pokrywa lodowa stanowi izolację termiczną, która zapobiega zamarznięciu zbiornika do dna i pozwala organizmom żyć w wodzie o temp. ok. 4°C.',
  },
  {
    id: 'cke-i-04',
    topicId: '02-woda',
    curriculumId: 'I.1.3',
    type: 'open',
    verb: 'Wykaż',
    maxPoints: 1,
    context:
      'U wysokich drzew naczynia drewna tworzą wąskie, ciągłe przewody sięgające od korzeni aż do liści.',
    prompt:
      'Wykaż związek między polarną budową cząsteczek wody a możliwością transportu ciągłego słupa wody w naczyniach roślin lądowych.',
    scoringCriteria: [
      'Odwołanie do wiązań wodorowych wynikających z polarności wody (siły kohezji między cząsteczkami wody ORAZ/LUB adhezji do hydrofilowych ścian naczyń).',
      'Powiązanie z funkcją: zapewnia ciągłość słupa wody / zapobiega jego przerwaniu podczas transportu w górę naczyń (zjawisko kapilarne / siła ssąca).',
    ],
    sampleAnswer:
      'Dzięki polarnej budowie cząsteczki wody tworzą wiązania wodorowe między sobą (kohezja) oraz ze ścianami naczyń (adhezja), co utrzymuje ciągłość słupa wody i umożliwia jego podnoszenie w wąskich naczyniach drewna.',
  },
  {
    id: 'cke-i-05',
    topicId: '03-weglowodany',
    curriculumId: 'I.2.1',
    type: 'open',
    verb: 'Wyjaśnij',
    maxPoints: 1,
    context:
      'Komórki wątroby i mięśni szkieletowych ssaków magazynują zapasy węglowodanów w postaci silnie rozgałęzionego glikogenu, a nie w postaci wolnej glukozy.',
    prompt:
      'Wyjaśnij, dlaczego magazynowanie cukrów w postaci glikogenu zamiast wolnej glukozy jest korzystne dla gospodarki wodnej komórki.',
    scoringCriteria: [
      'Wskazanie różnicy właściwości: glikogen jest nierozpuszczalny w wodzie i nieaktywny osmotycznie (w przeciwieństwie do osmotycznie czynnej glukozy).',
      'Wskazanie skutku dla komórki: nie powoduje nadmiernego napływu wody na drodze osmozy (pęcznienia / lizy komórki).',
    ],
    sampleAnswer:
      'Glikogen jest nierozpuszczalny w wodzie i osmotycznie obojętny, podczas gdy duża ilość wolnej glukozy silnie podniosłaby stężenie osmotyczne cytozolu. Dzięki magazynowaniu glikogenu nie dochodzi do nadmiernego napływu wody do komórki na drodze osmozy i jej uszkodzenia.',
  },
  {
    id: 'cke-i-06',
    topicId: '03-weglowodany',
    curriculumId: 'I.2.1',
    type: 'open',
    verb: 'Porównaj',
    maxPoints: 1,
    context:
      'Skrobia i celuloza są polisacharydami występującymi u roślin i zbudowanymi wyłącznie z reszt glukozy, jednak pełnią zupełnie odmienne funkcje.',
    prompt:
      'Porównaj budowę chemiczną skrobi i celulozy, podając jedną różnicę w rodzaju wiązań łączących reszty glukozy.',
    scoringCriteria: [
      'Wskazanie rodzaju wiązania w obu związkach w jednym porównaniu: w skrobi występują wiązania α-glikozydowe (α-glukoza), natomiast w celulozie wiązania β-glikozydowe (β-glukoza).',
    ],
    sampleAnswer:
      'W skrobi reszty glukozy połączone są wiązaniami α-glikozydowymi, natomiast w celulozie – wiązaniami β-glikozydowymi.',
    examinerWarning: 'Przy czasowniku „Porównaj” zawsze wymień cechę OBU porównywanych związków (nie pisz samego „celuloza ma wiązania β”).',
  },
  {
    id: 'cke-i-07',
    topicId: '03-weglowodany',
    curriculumId: 'I.2.1',
    type: 'open',
    verb: 'Uzasadnij',
    maxPoints: 1,
    context:
      'Uczeń chciał sprawdzić, czy w badanych nasionach fasoli występuje skrobia. Na roztarte nasiona z wodą w probówce A nakropił płyn Lugola. W probówce B umieścił samą wodę destylowaną i taką samą liczbę kropli płynu Lugola.',
    prompt:
      'Określ, która probówka stanowiła próbę kontrolną, i uzasadnij znaczenie tej próby dla interpretacji wyniku doświadczenia.',
    scoringCriteria: [
      'Poprawne wskazanie probówki B jako próby kontrolnej.',
      'Uzasadnienie roli próby kontrolnej: brak badanego materiału (skrobi) daje punkt odniesienia dla barwy samego płynu Lugola i pozwala potwierdzić, że zmiana zabarwienia na granatowe w probówce A wynika wyłącznie z obecności skrobi w nasionach.',
    ],
    sampleAnswer:
      'Próbą kontrolną była probówka B (z samą wodą i płynem Lugola). Stanowi ona punkt odniesienia dla pierwotnej barwy odczynnika i pozwala upewnić się, że granatowe zabarwienie w probówce A powstało w wyniku reakcji płynu Lugola ze skrobią z nasion fasoli.',
  },
  {
    id: 'cke-i-08',
    topicId: '04-bialka',
    curriculumId: 'I.2.2',
    type: 'open',
    verb: 'Uzasadnij',
    maxPoints: 1,
    context:
      'Hemoglobina dorosłego człowieka składa się z dwóch łańcuchów polipeptydowych α oraz dwóch łańcuchów β, z których każdy wiąże cząsteczkę hemu z jonem Fe2+. Mioglobina występująca w mięśniach zbudowana jest z jednego łańcucha polipeptydowego połączonego z hemem.',
    prompt:
      'Określ najwyższą rzędowość struktury hemoglobiny oraz mioglobiny. Odpowiedź uzasadnij, odwołując się do ich budowy.',
    scoringCriteria: [
      'Wskazanie najwyższej rzędowości: hemoglobina — IV-rzędowa, mioglobina — III-rzędowa.',
      'Uzasadnienie liczbą łańcuchów: hemoglobina składa się z czterech (co najmniej dwóch) łańcuchów polipeptydowych, natomiast mioglobina tylko z jednego łańcucha.',
    ],
    sampleAnswer:
      'Hemoglobina ma najwyżej strukturę IV-rzędową, ponieważ składa się z czterech łańcuchów polipeptydowych (podjednostek), natomiast mioglobina ma maksymalnie strukturę III-rzędową, gdyż jest zbudowana tylko z jednego łańcucha polipeptydowego.',
    examinerWarning: 'Bardzo częste zadanie w Formule 2023 (również zadanie 1.2 z Informatora CKE). Sama obecność grupy niebiałkowej (hemu) NIE decyduje o strukturze IV-rzędowej — decyduje liczba łańcuchów polipeptydowych.',
  },
  {
    id: 'cke-i-09',
    topicId: '04-bialka',
    curriculumId: 'I.2.2',
    type: 'open',
    verb: 'Porównaj',
    maxPoints: 1,
    context:
      'Do dwóch probówek z wodnym roztworem albuminy jaja kurzego dodano różne sole: do probówki I — nasycony roztwór NaCl, a do probówki II — roztwór CuSO4. W obu probówkach wytrącił się osad, jednak po dolaniu dużej ilości wody osad rozpuścił się wyłącznie w probówce I.',
    prompt:
      'Podaj nazwy procesów zaszłych w probówkach I i II oraz porównaj ich wpływ na strukturę przestrzenną białka.',
    scoringCriteria: [
      'Poprawne nazwy: probówka I — koagulacja (wysalanie), probówka II — denaturacja.',
      'Porównanie wpływu na strukturę: podczas koagulacji struktura przestrzenna (II–IV-rzędowa) zostaje zachowana (znika tylko otoczka wodna), natomiast podczas denaturacji struktura przestrzenna ulega nieodwracalnemu zniszczeniu.',
    ],
    sampleAnswer:
      'W probówce I zaszła koagulacja (wysalanie), a w probówce II – denaturacja. Podczas koagulacji nie dochodzi do zniszczenia struktury przestrzennej białka (usuwana jest jedynie otoczka hydratacyjna), natomiast denaturacja powoduje nieodwracalne zniszczenie struktur II-, III- i IV-rzędowej.',
  },
  {
    id: 'cke-i-10',
    topicId: '04-bialka',
    curriculumId: 'I.2.2',
    type: 'closed',
    verb: 'Zadanie zamknięte',
    maxPoints: 1,
    context:
      'Podczas obróbki termicznej białko enzymatyczne uległo całkowitej denaturacji i utraciło aktywność katalityczną.',
    prompt: 'Które wiązania chemiczne w cząsteczce tego białka NIE uległy rozerwaniu w wyniku denaturacji?',
    options: [
      { id: 'A', text: 'A. Wiązania wodorowe stabilizujące α-helisę' },
      { id: 'B', text: 'B. Wiązania jonowe między łańcuchami bocznymi R' },
      { id: 'C', text: 'C. Wiązania peptydowe w łańcuchu polipeptydowym' },
      { id: 'D', text: 'D. Mostki disiarczkowe stabilizujące strukturę III-rzędową' },
    ],
    correctOptionId: 'C',
    scoringCriteria: [
      'Wybór odpowiedzi C — denaturacja niszczy strukturę II-, III- i IV-rzędową, ale nie rozrywa kowalencyjnych wiązań peptydowych (struktury I-rzędowej).',
    ],
    sampleAnswer: 'C. Wiązania peptydowe w łańcuchu polipeptydowym',
  },
  {
    id: 'cke-i-11',
    topicId: '05-lipidy',
    curriculumId: 'I.2.3',
    type: 'open',
    verb: 'Wykaż',
    maxPoints: 1,
    context:
      'Błona komórkowa otacza wodne wnętrze komórki i oddziela je od wodnego środowiska zewnętrznego. Jej głównym składnikiem budulcowym są fosfolipidy.',
    prompt:
      'Wykaż związek między amfipatyczną budową cząsteczki fosfolipidu a sposobem ułożenia fosfolipidów w błonie komórkowej.',
    scoringCriteria: [
      'Wskazanie obu części fosfolipidu: hydrofilowej (polarnej) główki oraz hydrofobowych (niepolarnych) ogonów kwasów tłuszczowych.',
      'Powiązanie z ułożeniem w dwuwarstwie: główki zwracają się na zewnątrz ku środowisku wodnemu, a ogony kierują się do wnętrza błony (z dala od wody), tworząc stabilną dwuwarstwę.',
    ],
    sampleAnswer:
      'Fosfolipidy mają hydrofilową główkę i hydrofobowe ogony, dlatego w środowisku wodnym układają się w dwuwarstwę: polarne główki są skierowane ku wodzie (na zewnątrz i do cytoplazmy), a niepolarne ogony do wnętrza dwuwarstwy.',
  },
  {
    id: 'cke-i-12',
    topicId: '05-lipidy',
    curriculumId: 'I.2.3',
    type: 'open',
    verb: 'Podaj / Wymień',
    maxPoints: 1,
    context:
      'Cholesterol należy do lipidów izoprenowych (steroidów) i odgrywa kluczową rolę w organizmach zwierząt, w tym człowieka.',
    prompt:
      'Podaj dwie funkcje biologiczne cholesterolu w organizmie człowieka inne niż stabilizacja płynności błon komórkowych.',
    scoringCriteria: [
      'Podanie 2 poprawnych funkcji spośród: prekursor hormonów steroidowych (płciowych / kory nadnerczy), prekursor kwasów żółciowych, prekursor witaminy D.',
    ],
    sampleAnswer:
      '1. Jest prekursorem hormonów steroidowych (np. płciowych). 2. Jest prekursorem witaminy D (lub kwasów żółciowych).',
    examinerWarning: 'Czasownik „Podaj” — wypisz dokładnie dwie funkcje. Dopisanie trzeciej błędnej funkcji skutkuje utratą punktu.',
  },
  {
    id: 'cke-i-13',
    topicId: '06-kwasy-nukleinowe',
    curriculumId: 'I.2.4',
    type: 'open',
    verb: 'Wyjaśnij',
    maxPoints: 1,
    context:
      'Zbadano dwa fragmenty dwuniciowego DNA o identycznej długości (200 par zasad). Fragment X zawierał 65% par G–C, natomiast fragment Y zawierał 35% par G–C. Podczas podgrzewania fragment X uległ rozpleceniu (denaturacji) w wyższej temperaturze niż fragment Y.',
    prompt:
      'Wyjaśnij, dlaczego fragment DNA o wyższej zawartości par G–C ma wyższą temperaturę denaturacji.',
    scoringCriteria: [
      'Wskazanie różnicy w liczbie wiązań wodorowych: między guaniną a cytozyną (G≡C) powstają 3 wiązania wodorowe, a między adeniną a tyminą (A=T) tylko 2.',
      'Wskazanie konsekwencji energetycznej: większa łączna liczba wiązań wodorowych między nićmi wymaga dostarczenia większej ilości energii cieplnej (wyższej temperatury) do rozplecenia helisy.',
    ],
    sampleAnswer:
      'Pary G–C są połączone trzema wiązaniami wodorowymi, a pary A–T tylko dwoma. Fragment bogatszy w pary G–C ma zatem więcej wiązań wodorowych między nićmi, więc ich zerwanie i rozplecenie podwójnej helisy wymaga dostarczenia większej ilości energii cieplnej (wyższej temperatury).',
  },
  {
    id: 'cke-i-14',
    topicId: '06-kwasy-nukleinowe',
    curriculumId: 'I.2.4',
    type: 'open',
    verb: 'Porównaj',
    maxPoints: 2,
    context:
      'Zarówno DNA, jak i mRNA są polimerami nukleotydów, ale różnią się składem chemicznym oraz strukturą przestrzenną.',
    prompt:
      'Porównaj cząsteczki DNA i mRNA, podając dwie różnice dotyczące ich składu chemicznego.',
    scoringCriteria: [
      '1 pkt za różnicę w cukrze (pentozie): w DNA występuje deoksyryboza, natomiast w mRNA – ryboza.',
      '1 pkt za różnicę w zasadach azotowych: w DNA występuje tymina (T), natomiast w mRNA – uracyl (U).',
    ],
    sampleAnswer:
      '1. Cukrem budującym nukleotydy DNA jest deoksyryboza, natomiast w mRNA występuje ryboza. 2. W DNA występuje zasada azotowa tymina, natomiast w mRNA w jej miejscu znajduje się uracyl.',
    examinerWarning: 'Polecenie pyta wyłącznie o skład chemiczny — liczba nici (dwuniciowy vs jednoniciowy) to cecha struktury, a nie składu chemicznego.',
  },
];
