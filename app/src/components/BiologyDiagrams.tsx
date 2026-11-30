import type { DiagramId } from '../types/study';

interface BiologyDiagramProps {
  id: DiagramId;
  clozeMode?: boolean;
  revealedKeys?: Record<string, boolean>;
  onToggleKey?: (key: string) => void;
}

interface ClozeMaskProps {
  maskKey: string;
  x: number;
  y: number;
  w: number;
  h: number;
  clozeMode: boolean;
  revealed: boolean;
  onToggle?: (key: string) => void;
  children: React.ReactNode;
}

function ClozeMask({
  maskKey,
  x,
  y,
  w,
  h,
  clozeMode,
  revealed,
  onToggle,
  children,
}: ClozeMaskProps) {
  if (!clozeMode || revealed) {
    return (
      <g
        onClick={() => {
          if (clozeMode && onToggle) onToggle(maskKey);
        }}
        className={clozeMode ? 'cursor-pointer' : undefined}
      >
        {children}
      </g>
    );
  }

  return (
    <g
      onClick={() => onToggle?.(maskKey)}
      className="cursor-pointer hover:opacity-90 transition-opacity"
    >
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={6}
        fill="#FFFBEB"
        stroke="#B45309"
        strokeWidth="1.5"
        strokeDasharray="4 2"
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + 4}
        textAnchor="middle"
        fill="#B45309"
        fontSize="11"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="600"
      >
        [ ? odsłoń ]
      </text>
    </g>
  );
}

/**
 * Ryciny naukowe Maturoza (ciepły styl botanicznego atlasu biologicznego).
 * Paleta znaczeniowa:
 * - Leśna zieleń (#154734 / #EEF5F1): elementy główne, szkielet organiczny, białka
 * - Bursztynowy akcent (#B45309 / #FFFBEB): ostrzeżenia, energia/wiązania, zakrycia
 */
export function BiologyDiagram({
  id,
  clozeMode = false,
  revealedKeys = {},
  onToggleKey,
}: BiologyDiagramProps) {
  const isRevealed = (key: string) => Boolean(revealedKeys[key]);

  switch (id) {
    case 'elements-hierarchy':
      return (
        <svg
          viewBox="0 0 800 284"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Podział pierwiastków budujących organizmy"
        >
          {/* Top node */}
          <rect x="260" y="14" width="280" height="40" rx="8" fill="#154734" />
          <text x="400" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="500">
            Pierwiastki budujące organizmy
          </text>

          {/* Architectural orthogonal connectors */}
          <path
            d="M400 54 V78 M236 78 H634 M236 78 V96 M634 78 V96"
            stroke="#94A3B8"
            strokeWidth="1.5"
            fill="none"
          />

          {/* Macro header */}
          <rect x="76" y="96" width="320" height="36" rx="8" fill="#FFFFFF" stroke="#154734" strokeWidth="1.5" />
          <text x="236" y="119" textAnchor="middle" fill="#154734" fontSize="12.5" fontWeight="600">
            Makroelementy (&gt; 0,01% suchej masy)
          </text>

          {/* Micro header */}
          <rect x="494" y="96" width="280" height="36" rx="8" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.5" />
          <text x="634" y="119" textAnchor="middle" fill="#B45309" fontSize="12.5" fontWeight="600">
            Mikroelementy (&lt; 0,01% s.m.)
          </text>

          {/* Sub connectors */}
          <path
            d="M236 132 V154 M134 154 H346 M134 154 V170 M346 154 V170 M634 132 V170"
            stroke="#94A3B8"
            strokeWidth="1.5"
            fill="none"
          />

          {/* Biogenic element tiles */}
          <rect x="24" y="170" width="220" height="100" rx="10" fill="#FFFFFF" stroke="#E4E2DA" />
          <text x="40" y="192" fill="#154734" fontSize="11.5" fontWeight="600">
            Biogenne (CHONSP)
          </text>
          {['C', 'H', 'O', 'N', 'S', 'P'].map((el, i) => (
            <g key={el} transform={`translate(${40 + i * 32}, 204)`}>
              <rect
                width="26"
                height="26"
                rx="5"
                fill={el === 'S' || el === 'P' ? '#154734' : '#F4F3EF'}
                stroke={el === 'S' || el === 'P' ? '#154734' : '#D6D3C9'}
              />
              <text
                x="13"
                y="17.5"
                textAnchor="middle"
                fill={el === 'S' || el === 'P' ? '#FFFFFF' : '#181917'}
                fontSize="11.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                {el}
              </text>
            </g>
          ))}
          <ClozeMask
            maskKey="el-chonsp"
            x={36}
            y={236}
            w={196}
            h={26}
            clozeMode={clozeMode}
            revealed={isRevealed('el-chonsp')}
            onToggle={onToggleKey}
          >
            <text x="40" y="253" fill="#5C5E58" fontSize="10.5">
              S: białka • P: DNA, RNA, ATP
            </text>
          </ClozeMask>

          {/* Other macro tiles */}
          <rect x="260" y="170" width="214" height="100" rx="10" fill="#FFFFFF" stroke="#E4E2DA" />
          <text x="276" y="192" fill="#181917" fontSize="11.5" fontWeight="600">
            Pozostałe makroelementy
          </text>
          {['Ca', 'Mg', 'K', 'Na', 'Cl'].map((el, i) => (
            <g key={el} transform={`translate(${276 + i * 37}, 204)`}>
              <rect width="31" height="26" rx="5" fill="#F4F3EF" stroke="#D6D3C9" />
              <text x="15.5" y="17.5" textAnchor="middle" fill="#181917" fontSize="11" fontFamily="JetBrains Mono, monospace">
                {el}
              </text>
            </g>
          ))}
          <ClozeMask
            maskKey="el-makro"
            x={272}
            y={236}
            w={190}
            h={26}
            clozeMode={clozeMode}
            revealed={isRevealed('el-makro')}
            onToggle={onToggleKey}
          >
            <text x="276" y="253" fill="#5C5E58" fontSize="10.5">
              Ca: KKK • Mg: chlorofil • Na/K/Cl
            </text>
          </ClozeMask>

          {/* Micro required tiles */}
          <rect x="494" y="170" width="280" height="100" rx="10" fill="#FFFFFF" stroke="#E4E2DA" />
          <text x="510" y="192" fill="#B45309" fontSize="11.5" fontWeight="600">
            Wymagane w podstawie 2027
          </text>
          {[
            ['Fe', 'hemoglobina'],
            ['I', 'tarczyca'],
            ['F', 'szkliwo'],
          ].map(([el, role], i) => (
            <ClozeMask
              key={el}
              maskKey={`el-${el}`}
              x={510 + i * 86}
              y={204}
              w={78}
              h={48}
              clozeMode={clozeMode}
              revealed={isRevealed(`el-${el}`)}
              onToggle={onToggleKey}
            >
              <g transform={`translate(${510 + i * 86}, 204)`}>
                <rect width="78" height="48" rx="6" fill="#EEF5F1" stroke="#B7D4C5" />
                <text x="39" y="21" textAnchor="middle" fill="#154734" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                  {el}
                </text>
                <text x="39" y="38" textAnchor="middle" fill="#5C5E58" fontSize="10">
                  {role}
                </text>
              </g>
            </ClozeMask>
          ))}
        </svg>
      );

    case 'water-properties':
      return (
        <svg
          viewBox="0 0 800 280"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Dipol wody, wiązania wodorowe i anomalia gęstości w 4 stopniach"
        >
          <text x="24" y="26" fill="#154734" fontSize="12.5" fontWeight="600">
            A. Dipol H₂O i wiązanie wodorowe (kohezja)
          </text>

          <circle cx="130" cy="126" r="46" fill="#EEF5F1" />
          <line x1="130" y1="126" x2="86" y2="176" stroke="#181917" strokeWidth="3" strokeLinecap="round" />
          <line x1="130" y1="126" x2="174" y2="176" stroke="#181917" strokeWidth="3" strokeLinecap="round" />
          <path d="M113 145 A 26 26 0 0 0 147 145" fill="none" stroke="#5C5E58" strokeWidth="1.2" />
          <text x="130" y="164" textAnchor="middle" fill="#5C5E58" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            104,5°
          </text>

          <circle cx="130" cy="122" r="24" fill="#154734" />
          <text x="130" y="127" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="600">O</text>
          <text x="130" y="88" textAnchor="middle" fill="#154734" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">δ−</text>
          <circle cx="84" cy="180" r="15" fill="#FFFFFF" stroke="#154734" strokeWidth="2" />
          <text x="84" y="185" textAnchor="middle" fill="#181917" fontSize="12" fontWeight="600">H</text>
          <text x="60" y="206" textAnchor="middle" fill="#B45309" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">δ+</text>

          <circle cx="176" cy="180" r="15" fill="#FFFFFF" stroke="#154734" strokeWidth="2" />
          <text x="176" y="185" textAnchor="middle" fill="#181917" fontSize="12" fontWeight="600">H</text>
          <text x="176" y="212" textAnchor="middle" fill="#B45309" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">δ+</text>

          <line x1="194" y1="173" x2="266" y2="140" stroke="#B45309" strokeWidth="2.5" strokeDasharray="3 5" strokeLinecap="round" />
          <ClozeMask
            maskKey="water-hbond"
            x={188}
            y={182}
            w={124}
            h={24}
            clozeMode={clozeMode}
            revealed={isRevealed('water-hbond')}
            onToggle={onToggleKey}
          >
            <text x="248" y="198" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="600">
              wiązanie wodorowe
            </text>
          </ClozeMask>

          <line x1="290" y1="130" x2="338" y2="108" stroke="#181917" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="290" y1="130" x2="332" y2="174" stroke="#181917" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="288" cy="130" r="22" fill="#2A6E53" />
          <text x="288" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">O</text>
          <text x="288" y="98" textAnchor="middle" fill="#154734" fontSize="11" fontFamily="JetBrains Mono, monospace">δ−</text>
          <circle cx="340" cy="106" r="13" fill="#FFFFFF" stroke="#2A6E53" strokeWidth="2" />
          <text x="340" y="110" textAnchor="middle" fill="#181917" fontSize="11" fontWeight="600">H</text>
          <circle cx="334" cy="176" r="13" fill="#FFFFFF" stroke="#2A6E53" strokeWidth="2" />
          <text x="334" y="180" textAnchor="middle" fill="#181917" fontSize="11" fontWeight="600">H</text>

          <text x="24" y="256" fill="#5C5E58" fontSize="11">
            Otoczki hydratacyjne jonów i transport kapilarny w drewnie.
          </text>

          <line x1="408" y1="18" x2="408" y2="264" stroke="#E4E2DA" strokeWidth="1" />

          <text x="432" y="26" fill="#154734" fontSize="12.5" fontWeight="600">
            B. Anomalia gęstości (maksimum w 4°C)
          </text>

          <path d="M432 82 H772 L746 228 H458 Z" fill="#F4F3EF" stroke="#154734" strokeWidth="1.5" />
          <rect x="432" y="72" width="340" height="24" rx="3" fill="#FFFFFF" stroke="#154734" strokeWidth="1.5" />
          <text x="602" y="60" textAnchor="middle" fill="#5C5E58" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Powietrze: −10°C
          </text>
          <ClozeMask
            maskKey="water-ice"
            x={444}
            y={74}
            w={316}
            h={20}
            clozeMode={clozeMode}
            revealed={isRevealed('water-ice')}
            onToggle={onToggleKey}
          >
            <text x="602" y="88" textAnchor="middle" fill="#154734" fontSize="11.5" fontWeight="600">
              Pokrywa lodowa (0°C) — ażurowa sieć, mniejsza gęstość
            </text>
          </ClozeMask>

          <text x="602" y="132" textAnchor="middle" fill="#5C5E58" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Warstwa pośrednia: 1°C – 3°C
          </text>

          <path d="M449 170 H755 L746 228 H458 Z" fill="#EEF5F1" />
          <line x1="449" y1="170" x2="755" y2="170" stroke="#154734" strokeWidth="1.2" strokeDasharray="4 4" />
          <ClozeMask
            maskKey="water-4c"
            x={468}
            y={178}
            w={268}
            h={26}
            clozeMode={clozeMode}
            revealed={isRevealed('water-4c')}
            onToggle={onToggleKey}
          >
            <text x="602" y="196" textAnchor="middle" fill="#154734" fontSize="12" fontWeight="600">
              Strefa przydenna: 4°C (maksymalna gęstość)
            </text>
          </ClozeMask>
          <text x="602" y="214" textAnchor="middle" fill="#5C5E58" fontSize="10.5">
            Organizmy wodne przeżywają pod izolującą warstwą lodu
          </text>

          <text x="432" y="256" fill="#5C5E58" fontSize="11">
            Duże ciepło właściwe i parowania stabilizują temperaturę organizmów.
          </text>
        </svg>
      );

    case 'carbohydrates-bonds':
      return (
        <svg
          viewBox="0 0 800 284"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Wiązania alfa i beta glikozydowe w polisacharydach"
        >
          <text x="24" y="26" fill="#154734" fontSize="12.5" fontWeight="600">
            A. Wiązania α-glikozydowe — polisacharydy zapasowe
          </text>
          <text x="24" y="44" fill="#5C5E58" fontSize="11">
            Skrobia (amyloza + amylopektyna) oraz silniej rozgałęziony glikogen
          </text>

          {[
            [62, 148],
            [122, 148],
            [182, 148],
            [242, 148],
            [302, 148],
            [362, 148],
          ].map(([cx, cy], i) => (
            <g key={cx}>
              {i < 5 && <line x1={cx + 18} y1={cy} x2={cx + 42} y2={cy} stroke="#154734" strokeWidth="2" />}
              <polygon
                points={`${cx - 18},${cy} ${cx - 9},${cy - 15} ${cx + 9},${cy - 15} ${cx + 18},${cy} ${cx + 9},${cy + 15} ${cx - 9},${cy + 15}`}
                fill="#FFFFFF"
                stroke="#154734"
                strokeWidth="1.8"
              />
              <text x={cx} y={cy + 4} textAnchor="middle" fill="#154734" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">α</text>
            </g>
          ))}

          <path d="M122 133 V96 H156" fill="none" stroke="#154734" strokeWidth="2" />
          {[
            [174, 96],
            [234, 96],
            [294, 96],
          ].map(([cx, cy], i) => (
            <g key={cx}>
              {i < 2 && <line x1={cx + 16} y1={cy} x2={cx + 44} y2={cy} stroke="#154734" strokeWidth="2" />}
              <polygon
                points={`${cx - 16},${cy} ${cx - 8},${cy - 13} ${cx + 8},${cy - 13} ${cx + 16},${cy} ${cx + 8},${cy + 13} ${cx - 8},${cy + 13}`}
                fill="#EEF5F1"
                stroke="#154734"
                strokeWidth="1.8"
              />
              <text x={cx} y={cy + 4} textAnchor="middle" fill="#154734" fontSize="10" fontFamily="JetBrains Mono, monospace">α</text>
            </g>
          ))}

          <path d="M242 163 V200 H276" fill="none" stroke="#154734" strokeWidth="2" />
          {[
            [294, 200],
            [354, 200],
          ].map(([cx, cy], i) => (
            <g key={cx}>
              {i < 1 && <line x1={cx + 16} y1={cy} x2={cx + 44} y2={cy} stroke="#154734" strokeWidth="2" />}
              <polygon
                points={`${cx - 16},${cy} ${cx - 8},${cy - 13} ${cx + 8},${cy - 13} ${cx + 16},${cy} ${cx + 8},${cy + 13} ${cx - 8},${cy + 13}`}
                fill="#EEF5F1"
                stroke="#154734"
                strokeWidth="1.8"
              />
              <text x={cx} y={cy + 4} textAnchor="middle" fill="#154734" fontSize="10" fontFamily="JetBrains Mono, monospace">α</text>
            </g>
          ))}

          <ClozeMask
            maskKey="carb-alpha"
            x={24}
            y={228}
            w={358}
            h={26}
            clozeMode={clozeMode}
            revealed={isRevealed('carb-alpha')}
            onToggle={onToggleKey}
          >
            <text x="24" y="246" fill="#181917" fontSize="11.5" fontWeight="500">
              Liczne wolne końce → szybkie enzymatyczne uwalnianie glukozy
            </text>
          </ClozeMask>
          <text x="24" y="264" fill="#5C5E58" fontSize="11">
            Nierozpuszczalne, osmotycznie obojętne — bezpieczny magazyn w komórce.
          </text>

          <line x1="406" y1="18" x2="406" y2="268" stroke="#E4E2DA" />

          <text x="430" y="26" fill="#B45309" fontSize="12.5" fontWeight="600">
            B. Wiązania β-glikozydowe — polisacharydy budulcowe
          </text>
          <text x="430" y="44" fill="#5C5E58" fontSize="11">
            Celuloza (ściany roślin) oraz chityna (grzyby i oskórek stawonogów)
          </text>

          {[96, 148, 200].map((cy) => (
            <g key={cy}>
              {[462, 526, 590, 654, 718].map((cx, i) => (
                <g key={cx}>
                  {i < 4 && <line x1={cx + 20} y1={cy} x2={cx + 44} y2={cy} stroke="#B45309" strokeWidth="2" />}
                  <polygon
                    points={`${cx - 20},${cy} ${cx - 10},${cy - 13} ${cx + 10},${cy - 13} ${cx + 20},${cy} ${cx + 10},${cy + 13} ${cx - 10},${cy + 13}`}
                    fill="#FFFFFF"
                    stroke="#B45309"
                    strokeWidth="1.8"
                  />
                  <text x={cx} y={cy + 4} textAnchor="middle" fill="#B45309" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">β</text>
                </g>
              ))}
            </g>
          ))}

          {[462, 590, 718].map((cx) => (
            <g key={cx}>
              <line x1={cx} y1="109" x2={cx} y2="135" stroke="#154734" strokeWidth="2" strokeDasharray="2 4" strokeLinecap="round" />
              <line x1={cx} y1="161" x2={cx} y2="187" stroke="#154734" strokeWidth="2" strokeDasharray="2 4" strokeLinecap="round" />
            </g>
          ))}

          <ClozeMask
            maskKey="carb-beta"
            x={430}
            y={228}
            w={348}
            h={26}
            clozeMode={clozeMode}
            revealed={isRevealed('carb-beta')}
            onToggle={onToggleKey}
          >
            <text x="430" y="246" fill="#181917" fontSize="11.5" fontWeight="500">
              Proste równoległe łańcuchy spięte wiązaniami wodorowymi
            </text>
          </ClozeMask>
          <text x="430" y="264" fill="#5C5E58" fontSize="11">
            Tworzą włókna odporne mechanicznie; brak enzymów β-glikozydaz u zwierząt.
          </text>
        </svg>
      );

    case 'starch-experiment':
      return (
        <svg
          viewBox="0 0 800 220"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Doświadczenie wykrywania skrobi płynem Lugola"
        >
          <g transform="translate(56, 28)">
            <path d="M12 0 H68 M18 0 V120 A22 22 0 0 0 62 120 V0" fill="#FFFFFF" stroke="#5C5E58" strokeWidth="2" />
            <path d="M20 56 H60 V120 A20 20 0 0 1 20 120 Z" fill="#F6E5B8" />
            <ellipse cx="40" cy="56" rx="20" ry="3.5" fill="#E8CA81" />
            <text x="40" y="164" textAnchor="middle" fill="#5C5E58" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              Kontrola
            </text>
          </g>
          <text x="156" y="64" fill="#181917" fontSize="13" fontWeight="600">Próba kontrolna (bez skrobi)</text>
          <text x="156" y="88" fill="#5C5E58" fontSize="12">Woda destylowana + płyn Lugola (I₂ w KI)</text>
          <ClozeMask
            maskKey="starch-ctrl"
            x={152}
            y={96}
            w={240}
            h={24}
            clozeMode={clozeMode}
            revealed={isRevealed('starch-ctrl')}
            onToggle={onToggleKey}
          >
            <text x="156" y="114" fill="#B45309" fontSize="12" fontWeight="500">
              Obserwacja: barwa żółtobrunatna
            </text>
          </ClozeMask>
          <text x="156" y="140" fill="#6E7068" fontSize="11">Punkt odniesienia dla pierwotnej barwy odczynnika.</text>

          <line x1="414" y1="22" x2="414" y2="196" stroke="#E4E2DA" />

          <g transform="translate(454, 28)">
            <path d="M12 0 H68 M18 0 V120 A22 22 0 0 0 62 120 V0" fill="#FFFFFF" stroke="#154734" strokeWidth="2" />
            <path d="M20 56 H60 V120 A20 20 0 0 1 20 120 Z" fill="#133352" />
            <ellipse cx="40" cy="56" rx="20" ry="3.5" fill="#23517D" />
            <text x="40" y="164" textAnchor="middle" fill="#154734" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              Badawcza
            </text>
          </g>
          <text x="554" y="64" fill="#154734" fontSize="13" fontWeight="600">Próba badawcza (np. ziemniak)</text>
          <text x="554" y="88" fill="#5C5E58" fontSize="12">Materiał roślinny + płyn Lugola</text>
          <ClozeMask
            maskKey="starch-test"
            x={550}
            y={96}
            w={234}
            h={24}
            clozeMode={clozeMode}
            revealed={isRevealed('starch-test')}
            onToggle={onToggleKey}
          >
            <text x="554" y="114" fill="#154734" fontSize="12" fontWeight="600">
              Obserwacja: barwa ciemnogranatowa
            </text>
          </ClozeMask>
          <text x="554" y="140" fill="#154734" fontSize="11" fontWeight="500">
            Wniosek: obecność skrobi (kompleks I₂ z amylozą).
          </text>
        </svg>
      );

    case 'protein-structures':
      return (
        <svg
          viewBox="0 0 800 264"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Cztery rzędy struktury białka od I do IV"
        >
          {/* Column 1: I-rzedowa */}
          <text x="20" y="26" fill="#154734" fontSize="12.5" fontWeight="600">I-rzędowa</text>
          <text x="20" y="42" fill="#5C5E58" fontSize="10.5">Sekwencja (peptydowe)</text>
          <path d="M92 64 V212" stroke="#154734" strokeWidth="2" />
          {['Ala', 'Glu', 'Tyr', 'Cys'].map((aa, idx) => (
            <g key={aa} transform={`translate(56, ${64 + idx * 38})`}>
              <rect width="72" height="24" rx="12" fill="#FFFFFF" stroke="#154734" strokeWidth="1.5" />
              <text x="36" y="16" textAnchor="middle" fill="#181917" fontSize="11" fontFamily="JetBrains Mono, monospace">
                {aa}
              </text>
            </g>
          ))}
          <ClozeMask
            maskKey="prot-1"
            x={16}
            y={230}
            w={164}
            h={24}
            clozeMode={clozeMode}
            revealed={isRevealed('prot-1')}
            onToggle={onToggleKey}
          >
            <text x="20" y="246" fill="#5C5E58" fontSize="10.5">Wiązania −CO−NH−</text>
          </ClozeMask>

          <line x1="196" y1="16" x2="196" y2="250" stroke="#E4E2DA" />

          {/* Column 2: II-rzedowa */}
          <text x="216" y="26" fill="#154734" fontSize="12.5" fontWeight="600">II-rzędowa</text>
          <text x="216" y="42" fill="#5C5E58" fontSize="10.5">α-helisa i β-harmonijka</text>
          <path
            d="M242 74 C284 74, 284 102, 242 102 C284 102, 284 130, 242 130 C284 130, 284 158, 242 158 C284 158, 284 186, 242 186"
            fill="none"
            stroke="#154734"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line x1="258" y1="88" x2="258" y2="116" stroke="#B45309" strokeWidth="1.8" strokeDasharray="2 3" />
          <line x1="258" y1="144" x2="258" y2="172" stroke="#B45309" strokeWidth="1.8" strokeDasharray="2 3" />
          <text x="258" y="210" textAnchor="middle" fill="#5C5E58" fontSize="10.5">α-helisa</text>
          <path d="M318 76 V178 M312 170 L318 180 L324 170" fill="none" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M352 180 V78 M346 86 L352 76 L358 86" fill="none" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="322" y1="104" x2="348" y2="104" stroke="#154734" strokeWidth="1.6" strokeDasharray="2 3" />
          <line x1="322" y1="130" x2="348" y2="130" stroke="#154734" strokeWidth="1.6" strokeDasharray="2 3" />
          <line x1="322" y1="156" x2="348" y2="156" stroke="#154734" strokeWidth="1.6" strokeDasharray="2 3" />
          <text x="335" y="210" textAnchor="middle" fill="#5C5E58" fontSize="10.5">β-kartka</text>
          <ClozeMask
            maskKey="prot-2"
            x={212}
            y={230}
            w={168}
            h={24}
            clozeMode={clozeMode}
            revealed={isRevealed('prot-2')}
            onToggle={onToggleKey}
          >
            <text x="216" y="246" fill="#5C5E58" fontSize="10.5">Wiązania wodorowe</text>
          </ClozeMask>

          <line x1="396" y1="16" x2="396" y2="250" stroke="#E4E2DA" />

          {/* Column 3: III-rzedowa */}
          <text x="416" y="26" fill="#B45309" fontSize="12.5" fontWeight="600">III-rzędowa</text>
          <text x="416" y="42" fill="#5C5E58" fontSize="10.5">1 zwinięty łańcuch</text>
          <path
            d="M442 154 C428 96, 488 68, 518 104 C554 146, 498 202, 464 174 C446 160, 476 116, 536 134 C562 142, 558 186, 514 196"
            fill="none"
            stroke="#154734"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <line x1="470" y1="108" x2="510" y2="156" stroke="#B45309" strokeWidth="2.2" strokeDasharray="4 3" />
          <rect x="498" y="114" width="44" height="18" rx="4" fill="#FFFBEB" stroke="#FDE68A" />
          <text x="520" y="126.5" textAnchor="middle" fill="#B45309" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            −S−S−
          </text>
          <ClozeMask
            maskKey="prot-3"
            x={412}
            y={216}
            w={172}
            h={36}
            clozeMode={clozeMode}
            revealed={isRevealed('prot-3')}
            onToggle={onToggleKey}
          >
            <>
              <text x="416" y="232" fill="#5C5E58" fontSize="10.5">Mostki −S−S−, jonowe, hydrof.</text>
              <text x="416" y="246" fill="#6E7068" fontSize="10">Np. mioglobina (1 łańcuch)</text>
            </>
          </ClozeMask>

          <line x1="598" y1="16" x2="598" y2="250" stroke="#E4E2DA" />

          {/* Column 4: IV-rzedowa */}
          <text x="618" y="26" fill="#154734" fontSize="12.5" fontWeight="600">IV-rzędowa</text>
          <text x="618" y="42" fill="#5C5E58" fontSize="10.5">≥ 2 podjednostki (I.2.2)</text>
          <g transform="translate(696, 134)">
            <circle cx="-26" cy="-24" r="27" fill="#EEF5F1" stroke="#154734" strokeWidth="1.8" />
            <text x="-26" y="-20" textAnchor="middle" fill="#154734" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">α1</text>
            <circle cx="26" cy="-24" r="27" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.8" />
            <text x="26" y="-20" textAnchor="middle" fill="#B45309" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">β1</text>
            <circle cx="-26" cy="26" r="27" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.8" />
            <text x="-26" y="30" textAnchor="middle" fill="#B45309" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">β2</text>
            <circle cx="26" cy="26" r="27" fill="#EEF5F1" stroke="#154734" strokeWidth="1.8" />
            <text x="26" y="30" textAnchor="middle" fill="#154734" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">α2</text>
          </g>
          <ClozeMask
            maskKey="prot-4"
            x={614}
            y={216}
            w={166}
            h={36}
            clozeMode={clozeMode}
            revealed={isRevealed('prot-4')}
            onToggle={onToggleKey}
          >
            <>
              <text x="618" y="232" fill="#5C5E58" fontSize="10.5">Zespół ≥ 2 łańcuchów</text>
              <text x="618" y="246" fill="#6E7068" fontSize="10">Np. hemoglobina (4 łańc.)</text>
            </>
          </ClozeMask>
        </svg>
      );

    case 'protein-denaturation':
      return (
        <svg
          viewBox="0 0 800 220"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Koagulacja odwracalna vs denaturacja nieodwracalna białka"
        >
          <circle cx="104" cy="110" r="46" fill="#EEF5F1" stroke="#154734" strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M84 112 C88 86, 120 86, 122 112 C124 134, 88 134, 94 108" fill="none" stroke="#154734" strokeWidth="3.5" strokeLinecap="round" />
          <text x="104" y="176" textAnchor="middle" fill="#181917" fontSize="12" fontWeight="600">Białko natywne</text>
          <text x="104" y="192" textAnchor="middle" fill="#5C5E58" fontSize="10.5">z otoczką wodną</text>

          <path d="M162 90 L256 62" stroke="#154734" strokeWidth="1.8" />
          <path d="M256 72 L162 100" stroke="#B45309" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="206" y="60" textAnchor="middle" fill="#154734" fontSize="10.5" fontFamily="JetBrains Mono, monospace">+ NaCl</text>
          <text x="214" y="102" textAnchor="middle" fill="#B45309" fontSize="10.5" fontFamily="JetBrains Mono, monospace">+ H₂O</text>

          <rect x="272" y="20" width="504" height="80" rx="10" fill="#FFFFFF" stroke="#154734" strokeWidth="1.5" />
          <text x="292" y="45" fill="#154734" fontSize="13" fontWeight="600">
            Koagulacja (wysalanie) — proces odwracalny
          </text>
          <ClozeMask
            maskKey="denat-coag"
            x={288}
            y={52}
            w={472}
            h={40}
            clozeMode={clozeMode}
            revealed={isRevealed('denat-coag')}
            onToggle={onToggleKey}
          >
            <>
              <text x="292" y="67" fill="#181917" fontSize="11.5">
                Sole metali lekkich (NaCl, MgSO₄) usuwają tylko otoczkę hydratacyjną.
              </text>
              <text x="292" y="85" fill="#5C5E58" fontSize="11">
                Struktury I–IV pozostają nienaruszone → po rozcieńczeniu wodą białko wraca do roztworu.
              </text>
            </>
          </ClozeMask>

          <path d="M162 130 L256 156" stroke="#B42318" strokeWidth="1.8" />
          <text x="204" y="168" textAnchor="middle" fill="#B42318" fontSize="10.5" fontFamily="JetBrains Mono, monospace">T° / Cu²⁺</text>

          <rect x="272" y="120" width="504" height="80" rx="10" fill="#FFFFFF" stroke="#B42318" strokeWidth="1.5" />
          <text x="292" y="145" fill="#B42318" fontSize="13" fontWeight="600">
            Denaturacja — proces nieodwracalny
          </text>
          <ClozeMask
            maskKey="denat-irrev"
            x={288}
            y={152}
            w={472}
            h={40}
            clozeMode={clozeMode}
            revealed={isRevealed('denat-irrev')}
            onToggle={onToggleKey}
          >
            <>
              <text x="292" y="167" fill="#181917" fontSize="11.5">
                Wysoka temp. (&gt; 42–60°C), sole metali ciężkich, silne kwasy/zasady, alkohol.
              </text>
              <text x="292" y="185" fill="#5C5E58" fontSize="11">
                Zniszczone struktury II–IV (utrata funkcji), ale wiązania peptydowe (I-rzędowa) zostają.
              </text>
            </>
          </ClozeMask>
        </svg>
      );

    case 'lipids-membrane':
      return (
        <svg
          viewBox="0 0 800 256"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Budowa fosfolipidu i dwuwarstwa lipidowa z cholesterolem"
        >
          <text x="24" y="26" fill="#154734" fontSize="12.5" fontWeight="600">
            A. Fosfolipid (amfipatyczny)
          </text>
          <circle cx="88" cy="88" r="22" fill="#154734" />
          <text x="88" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily="JetBrains Mono, monospace">PO₄</text>
          <path d="M78 110 V192" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M98 110 V146 L116 192" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="112" y1="88" x2="136" y2="88" stroke="#5C5E58" strokeWidth="1" />
          <ClozeMask
            maskKey="lipid-head"
            x={138}
            y={68}
            w={158}
            h={38}
            clozeMode={clozeMode}
            revealed={isRevealed('lipid-head')}
            onToggle={onToggleKey}
          >
            <>
              <text x="142" y="84" fill="#154734" fontSize="11" fontWeight="600">Główka hydrofilowa</text>
              <text x="142" y="99" fill="#5C5E58" fontSize="10">glicerol + fosforan + cholina</text>
            </>
          </ClozeMask>
          <line x1="116" y1="158" x2="136" y2="158" stroke="#5C5E58" strokeWidth="1" />
          <ClozeMask
            maskKey="lipid-tail"
            x={138}
            y={138}
            w={158}
            h={38}
            clozeMode={clozeMode}
            revealed={isRevealed('lipid-tail')}
            onToggle={onToggleKey}
          >
            <>
              <text x="142" y="154" fill="#B45309" fontSize="11" fontWeight="600">Ogony hydrofobowe</text>
              <text x="142" y="169" fill="#5C5E58" fontSize="10">zgięcie = wiązanie C=C</text>
            </>
          </ClozeMask>
          <text x="24" y="232" fill="#5C5E58" fontSize="10.5">
            Wiązanie estrowe: −OH + −COOH → −COO− + H₂O
          </text>

          <line x1="306" y1="18" x2="306" y2="240" stroke="#E4E2DA" />

          <text x="330" y="26" fill="#154734" fontSize="12.5" fontWeight="600">
            B. Dwuwarstwa błony komórkowej zwierząt
          </text>
          <text x="554" y="54" textAnchor="middle" fill="#154734" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            Środowisko wodne (na zewnątrz — glikokaliks)
          </text>

          <rect x="338" y="102" width="434" height="72" rx="8" fill="#FFFBEB" fillOpacity="0.8" />

          {[362, 398, 434, 470, 506, 578, 614, 650, 686, 722, 754].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="92" r="11" fill="#154734" />
              <line x1={cx - 4} y1="103" x2={cx - 4} y2="134" stroke="#D97706" strokeWidth="2.2" />
              <line x1={cx + 4} y1="103" x2={cx + 4} y2="134" stroke="#D97706" strokeWidth="2.2" />

              <circle cx={cx} cy="184" r="11" fill="#154734" />
              <line x1={cx - 4} y1="173" x2={cx - 4} y2="142" stroke="#D97706" strokeWidth="2.2" />
              <line x1={cx + 4} y1="173" x2={cx + 4} y2="142" stroke="#D97706" strokeWidth="2.2" />
            </g>
          ))}

          <path d="M434 81 L426 67 L440 58" fill="none" stroke="#154734" strokeWidth="2.2" />
          <circle cx="440" cy="58" r="3.5" fill="#154734" />

          <rect x="530" y="96" width="24" height="48" rx="5" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.6" />
          <text x="542" y="124" textAnchor="middle" fill="#B45309" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            Ch
          </text>

          <ClozeMask
            maskKey="lipid-chol"
            x={334}
            y={202}
            w={440}
            h={24}
            clozeMode={clozeMode}
            revealed={isRevealed('lipid-chol')}
            onToggle={onToggleKey}
          >
            <text x="554" y="218" textAnchor="middle" fill="#5C5E58" fontSize="11">
              Cytozol • Ch = cholesterol (4 pierścienie steroidowe — stabilizuje płynność błony)
            </text>
          </ClozeMask>
        </svg>
      );

    case 'nucleic-acids':
      return (
        <svg
          viewBox="0 0 800 272"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Budowa nukleotydu i porównanie DNA z RNA"
        >
          <text x="24" y="26" fill="#154734" fontSize="12.5" fontWeight="600">
            A. Budowa nukleotydu i wiązania (I.2.4)
          </text>
          <circle cx="66" cy="96" r="20" fill="#EEF5F1" stroke="#154734" strokeWidth="1.8" />
          <text x="66" y="100" textAnchor="middle" fill="#154734" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">PO₄</text>
          <line x1="86" y1="96" x2="148" y2="122" stroke="#5C5E58" strokeWidth="2.2" />
          <text x="122" y="95" textAnchor="middle" fill="#5C5E58" fontSize="10">estrowe (C5′)</text>
          <polygon points="186,92 224,120 210,164 162,164 148,120" fill="#EEF5F1" stroke="#154734" strokeWidth="2" />
          <text x="186" y="135" textAnchor="middle" fill="#154734" fontSize="11.5" fontWeight="600">Pentoza</text>
          <text x="160" y="180" textAnchor="middle" fill="#5C5E58" fontSize="10" fontFamily="JetBrains Mono, monospace">3′</text>
          <text x="214" y="180" textAnchor="middle" fill="#5C5E58" fontSize="10" fontFamily="JetBrains Mono, monospace">2′</text>
          <line x1="224" y1="120" x2="262" y2="120" stroke="#B45309" strokeWidth="2.2" />
          <text x="243" y="110" textAnchor="middle" fill="#B45309" fontSize="9.5">N-glik.</text>
          <rect x="262" y="102" width="90" height="36" rx="7" fill="#154734" />
          <text x="307" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="500">Zasada A/G/C/T/U</text>
          <path d="M162 164 L112 208" stroke="#154734" strokeWidth="2.2" strokeDasharray="4 4" />
          <circle cx="96" cy="220" r="15" fill="#EEF5F1" stroke="#154734" strokeWidth="1.5" />
          <text x="96" y="224" textAnchor="middle" fill="#154734" fontSize="9.5" fontFamily="JetBrains Mono, monospace">PO₄</text>
          <ClozeMask
            maskKey="na-phosphodiester"
            x={124}
            y={202}
            w={246}
            h={40}
            clozeMode={clozeMode}
            revealed={isRevealed('na-phosphodiester')}
            onToggle={onToggleKey}
          >
            <>
              <text x="130" y="218" fill="#154734" fontSize="11" fontWeight="600">
                Wiązanie fosfodiestrowe (3′ → 5′)
              </text>
              <text x="130" y="235" fill="#5C5E58" fontSize="10.5">
                łączy sąsiednie nukleotydy w obrębie jednej nici
              </text>
            </>
          </ClozeMask>

          <line x1="382" y1="18" x2="382" y2="254" stroke="#E4E2DA" />

          <text x="406" y="26" fill="#B45309" fontSize="12.5" fontWeight="600">
            B. Porównanie: DNA vs RNA
          </text>

          <text x="488" y="58" textAnchor="middle" fill="#154734" fontSize="11.5" fontWeight="600">
            DNA (2 nici 5′↔3′)
          </text>
          <line x1="436" y1="70" x2="436" y2="178" stroke="#154734" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="540" y1="70" x2="540" y2="178" stroke="#154734" strokeWidth="3.5" strokeLinecap="round" />
          <text x="488" y="96" textAnchor="middle" fill="#181917" fontSize="12" fontFamily="JetBrains Mono, monospace">A  ==  T</text>
          <text x="488" y="128" textAnchor="middle" fill="#154734" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">G  ≡≡  C</text>
          <text x="488" y="160" textAnchor="middle" fill="#181917" fontSize="12" fontFamily="JetBrains Mono, monospace">T  ==  A</text>
          <ClozeMask
            maskKey="na-dna"
            x={396}
            y={188}
            w={186}
            h={42}
            clozeMode={clozeMode}
            revealed={isRevealed('na-dna')}
            onToggle={onToggleKey}
          >
            <>
              <text x="488" y="204" textAnchor="middle" fill="#181917" fontSize="11" fontWeight="500">
                Deoksyryboza • A, G, C, T
              </text>
              <text x="488" y="222" textAnchor="middle" fill="#5C5E58" fontSize="10.5">
                Więcej G≡C = wyższa temp. topnienia
              </text>
            </>
          </ClozeMask>

          <line x1="594" y1="54" x2="594" y2="238" stroke="#E4E2DA" />

          <text x="690" y="58" textAnchor="middle" fill="#B45309" fontSize="11.5" fontWeight="600">
            RNA (1 nić 5′→3′)
          </text>
          <line x1="650" y1="70" x2="650" y2="178" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
          <text x="676" y="96" fill="#181917" fontSize="12" fontFamily="JetBrains Mono, monospace">— A</text>
          <text x="676" y="124" fill="#B45309" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">— U</text>
          <text x="676" y="152" fill="#181917" fontSize="12" fontFamily="JetBrains Mono, monospace">— G</text>
          <text x="676" y="176" fill="#181917" fontSize="12" fontFamily="JetBrains Mono, monospace">— C</text>
          <ClozeMask
            maskKey="na-rna"
            x={606}
            y={188}
            w={168}
            h={42}
            clozeMode={clozeMode}
            revealed={isRevealed('na-rna')}
            onToggle={onToggleKey}
          >
            <>
              <text x="690" y="204" textAnchor="middle" fill="#181917" fontSize="11" fontWeight="500">
                Ryboza • A, G, C, U
              </text>
              <text x="690" y="222" textAnchor="middle" fill="#5C5E58" fontSize="10.5">
                mRNA • tRNA • rRNA
              </text>
            </>
          </ClozeMask>
        </svg>
      );
  }
}
