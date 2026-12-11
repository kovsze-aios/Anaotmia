import type { SportNotesLesson, SportNotesModule } from "@/types/courses";

function makeChemLesson(
  input: Omit<SportNotesLesson, "contentHtml" | "duration" | "audioUrl"> & {
    estimatedMinutes: number;
    coreExplanation: string[];
  },
): SportNotesLesson {
  return {
    ...input,
    duration: `${input.estimatedMinutes} min`,
    contentHtml: input.coreExplanation.map((p) => `<p>${p}</p>`).join(""),
    audioUrl: `/audio/courses/course-matura-chemia-pr/${input.id}.mp3`,
  };
}

export const CHEM_MODULY_9_10: SportNotesModule[] = [
  {
    id: "chem-mod-9",
    title: "Moduł 9: Chemia Organiczna cz. 2: Pochodne Tlenowe i Estry",
    isFreePreview: false,
    lessons: [
      makeChemLesson({
        id: "chem-m9-l1",
        title:
          "Alkohole mono- i polihydroksylowe: odwodnienie, utlenianie, próba Lucasa i Cu(OH)₂",
        estimatedMinutes: 19,
        examWeightLabel: "Pewniak CKE • 3–5 pkt",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-11-alkohole-monohydroksylowe-i-polihydroksylowe-lucas-utlenianie-i-cuoh2",
        relatedChapter: {
          label:
            "Alkohole mono- i polihydroksylowe: próba Lucasa, utlenianie i Cu(OH)₂",
          href: "/theory/chemia/chem3-czesc-11-alkohole-monohydroksylowe-i-polihydroksylowe-lucas-utlenianie-i-cuoh2",
        },
        summary:
          "Kwasowość alkoholi wobec wody i sodu, dehydratacja wg reguły Zajcewa (170 °C) vs kondensacja do eteru (140 °C), utlenianie alkoholi I-, II- i III-rzędowych (CuO, K₂Cr₂O₇/H⁺), próba Lucasa oraz szafirowe kompleksy polioli ze świeżym Cu(OH)₂ na zimno.",
        coreExplanation: [
          "Rzędowość alkoholu wyznacza liczba atomów węgla połączonych z atomem węgla niosącym grupę <strong>$\\ce{-OH}$</strong> (węglowodorowy łańcuch wywiera słaby efekt indukcyjny $+I$). Alkohole alifatyczne są słabszymi kwasami od wody ($\\text{p}K_a \\approx 16\\text{–}18$ wobec $\\text{p}K_a(\\ce{H2O}) = 15{,}7$), dlatego <strong>nie reagują z wodnym roztworem $\\ce{NaOH}$ ani z $\\ce{NaHCO3}$</strong>. Reagują wyłącznie z bardzo aktywnymi metalami alkalicznymi ($\\ce{Na}$, $\\ce{K}$) z wydzieleniem gazowego wodoru i utworzeniem alkoholanów (np. $\\ce{2 CH3CH2OH + 2 Na -> 2 CH3CH2ONa + H2 ^}$). Ponieważ jon alkoholanowy $\\ce{RO-}$ jest zasadą mocniejszą od $\\ce{OH-}$, alkoholany w zetknięciu z wodą ulegają całkowitej hydrolizie zasadowej z odtworzeniem alkoholu i wodorotlenku sodu.",
          "<strong>Dehydratacja (odwodnienie)</strong> alkoholi wobec stężonego kwasu siarkowego(VI) $\\ce{H2SO4}$ lub tlenku glinu $\\ce{Al2O3}$ zależy krytycznie od temperatury procesu. W wyższej temperaturze (ok. <strong>$170\\text{ }^\\circ\\text{C}$</strong>) zachodzi wewnątrzcząsteczkowa eliminacja cząsteczki wody z utworzeniem alkenu zgodnie z <strong>regułą Zajcewa</strong>: atom wodoru odrywa się przede wszystkim od sąsiedniego atomu węgla o <em>mniejszej</em> liczbie atomów wodoru, dając bardziej podstawiony i termodynamicznie trwalszy alken (np. z butan-2-olu powstaje głównie but-2-en w postaci izomerów <em>cis</em> i <em>trans</em>). W niższej temperaturze (ok. <strong>$140\\text{ }^\\circ\\text{C}$</strong>) przy nadmiarze alkoholu I-rzędowego dominuje międzycząsteczkowa kondensacja do eteru ($\\ce{2 CH3CH2OH ->[\\ce{H2SO4},\\;140\\,^\\circ\\text{C}] CH3CH2-O-CH2CH3 + H2O}$). $$[Dehydratacja 170 °C wg Zajcewa vs kondensacja do eteru 140 °C | Kontrola temperatury]\\ce{CH3-CH(OH)-CH2-CH3 ->[\\ce{H2SO4 (stęż.)},\\;170\\,^\\circ\\text{C}] CH3-CH=CH-CH3 + H2O} \\qquad \\ce{2 C2H5OH ->[\\ce{H2SO4 (stęż.)},\\;140\\,^\\circ\\text{C}] C2H5-O-C2H5 + H2O}$$",
          "<strong>Utlenianie alkoholi</strong> pozwala jednoznacznie rozróżnić rzędowość bez naruszenia szkieletu węglowego. Zarówno prażony tlenek miedzi(II) $\\ce{CuO}$ na gorąco (czarny proszek redukujący się do ceglastoczerwonej miedzi $\\ce{Cu}$), jak i zakwaszone roztwory dichromianu(VI) potasu $\\ce{K2Cr2O7/H+}$ (zmiana barwy z pomarańczowej na zieloną $\\ce{Cr^3+}$) lub $\\ce{KMnO4/H+}$ (odbarwienie do $\\ce{Mn^2+}$) utleniają <strong>alkohole I-rzędowe do aldehydów</strong> (a w roztworze wodnym przy nadmiarze silnego utleniacza — dalej do <strong>kwasów karboksylowych</strong>), natomiast <strong>alkohole II-rzędowe wyłącznie do ketonów</strong>. Alkohole <strong>III-rzędowe</strong> nie mają atomu wodoru przy węglu $\\alpha$ z grupą $\\ce{-OH}$, więc nie ulegają łagodnemu utlenianiu (reagują dopiero w drastycznych warunkach z rozpadem wiązań $\\ce{C-C}$). $$[Utlenianie alkoholi I° i II° tlenkiem miedzi(II) oraz K₂Cr₂O₇/H⁺ | Produkty CKE]\\ce{CH3CH2OH + CuO ->[T] CH3CHO + Cu + H2O} \\qquad \\ce{3 CH3CH(OH)CH3 + Cr2O7^2- + 8 H+ -> 3 CH3COCH3 + 2 Cr^3+ + 7 H2O}$$",
          "W laboratorium maturalnym rzędowość alkoholu potwierdza <strong>próba Lucasa</strong> (stężony $\\ce{HCl}$ z bezwodnym $\\ce{ZnCl2}$), przebiegająca przez mechanizm $S_N1$ o szybkości zależnej od trwałości karbokationu ($3^\\circ \\gt 2^\\circ \\gt 1^\\circ$): alkohol <strong>III-rzędowy</strong> mętnieje natychmiast na zimno (wydzielają się nierozpuszczalne kropelki halogenku $\\ce{R-Cl}$), <strong>II-rzędowy</strong> po kilku minutach lub lekkim ogrzaniu, a <strong>I-rzędowy</strong> w temperaturze pokojowej nie wykazuje objawów reakcji (wyjątek: alkohole allilowe i benzylowe tworzące karbokationy stabilizowane rezonansem). Z kolei <strong>alkohole polihydroksylowe</strong> posiadające sąsiednie (wicynowe) grupy $\\ce{-OH}$, jak etano-1,2-diol czy glicerol (propano-1,2,3-triol), roztwarzają <strong>na zimno</strong> świeżo strącony niebieski osad $\\ce{Cu(OH)2}$, tworząc klarowny, intensywnie <strong>szafirowy (ciemnoniebieski)</strong> roztwór chelatowego związku kompleksowego — alkohole monohydroksylowe tej reakcji nie dają.",
        ],
        comparisonMatrix: {
          title: "Porównanie reaktywności alkoholi I°, II°, III° i polioli w testach CKE",
          headers: [
            "Klasa alkoholu",
            "Próba Lucasa (HCl/ZnCl₂, zimno)",
            "Utlenianie (CuO / K₂Cr₂O₇/H⁺)",
            "Świeży Cu(OH)₂ (zimno) i NaOH(aq)",
          ],
          rows: [
            [
              "Alkohol I-rzędowy (np. propan-1-ol)",
              "Brak zmętnienia w temp. pokojowej",
              "Aldehyd (CuO) → kwas karboksylowy (nadmiar Cr₂O₇²⁻/H⁺)",
              "Nie roztwarza Cu(OH)₂; nie reaguje z NaOH(aq)",
            ],
            [
              "Alkohol II-rzędowy (np. propan-2-ol)",
              "Zmętnienie po kilku minutach / lekkim ogrzaniu",
              "Keton (propanon) — brak dalszego łagodnego utleniania",
              "Nie roztwarza Cu(OH)₂; nie reaguje z NaOH(aq)",
            ],
            [
              "Alkohol III-rzędowy (np. 2-metylopropan-2-ol)",
              "Natychmiastowe zmętnienie (kropelki R–Cl)",
              "Odporny na łagodne utlenianie (brak zmiany barwy)",
              "Nie roztwarza Cu(OH)₂; nie reaguje z NaOH(aq)",
            ],
            [
              "Poliol wicynowy (np. glicerol, glikol)",
              "Reakcja wolna (grupy I°/II°)",
              "Utlenia się do aldehydów/kwasów",
              "Roztwarza niebieski osad Cu(OH)₂ do szafirowego roztworu",
            ],
          ],
          caption:
            "Wszystkie alkohole reagują z metalicznym Na/K (wydziela się H₂), ale żaden alkohol alifatyczny nie zobojętnia wodnego NaOH.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Odróżnianie alkoholu polihydroksylowego (glicerolu) od monohydroksylowego (etanolu)",
          scenario:
            "W dwóch nieoznakowanych probówkach znajdują się bezbarwne ciecze: etanol oraz propano-1,2,3-triol (glicerol). Do obu probówek dodano świeżo strąconą zawiesinę niebieskiego wodorotlenku miedzi(II) otrzymaną z CuSO₄(aq) i nadmiaru NaOH(aq) w temperaturze pokojowej.",
          researchProblem:
            "Wpływ obecności sąsiednich (wicynowych) grup hydroksylowych w cząsteczce alkoholu na zdolność kompleksowania jonów miedzi(II) na zimno.",
          hypothesis:
            "Glicerol posiadający sąsiednie grupy hydroksylowe roztwarza na zimno osad wodorotlenku miedzi(II) z utworzeniem szafirowego roztworu kompleksu, natomiast etanol nie powoduje roztworzenia osadu.",
          independentVariable:
            "Liczba i położenie grup hydroksylowych w cząsteczce badanego alkoholu (etanol vs glicerol).",
          dependentVariable:
            "Rozpuszczenie niebieskiego osadu Cu(OH)₂ oraz zmiana barwy zawartości probówki na szafirową w temperaturze pokojowej.",
          controlSetup:
            "Probówka kontrolna zawierająca etanol oraz świeżo strącony osad Cu(OH)₂ w tej samej temperaturze pokojowej i przy takim samym mieszaniu.",
          expectedConclusion:
            "Obserwacje: w probówce z glicerolem niebieski osad zanika i powstaje klarowny, szafirowy roztwór; w probówce z etanolem niebieski osad pozostaje na dnie bez zmian. Wniosek: glicerol tworzy chelatowy kompleks z jonami Cu²⁺ dzięki sąsiednim grupom −OH.",
        },
        workedExamples: [
          {
            title:
              "Przykład 1: Identyfikacja izomerycznego alkoholu C₄H₁₀O na podstawie prób CKE",
            taskPrompt:
              "Optycznie czynny alkohol A o wzorze sumarycznym $\\ce{C4H10O}$ poddano dwóm przemianom: w obecności stężonego $\\ce{H2SO4}$ w $170\\text{ }^\\circ\\text{C}$ utworzył jako produkt główny węglowodór B występujący w postaci dwóch izomerów geometrycznych, a ogrzewany z prażonym $\\ce{CuO}$ dał związek C nieulegający próbie Tollensa. Ustal nazwy systematyczne związków A, B i C oraz zapisz równanie utleniania związku A za pomocą $\\ce{CuO}$.",
            givenAndEquation:
              "Wzór: $\\ce{C4H10O}$; C nie daje próby Tollensa $\\implies$ C jest ketonem $\\implies$ A jest alkoholem II-rzędowym. $\\ce{CH3-CH(OH)-CH2-CH3 + CuO ->[T] CH3-CO-CH2-CH3 + Cu + H2O}$",
            steps: [
              "Spośród czterech izomerycznych alkoholi o wzorze $\\ce{C4H10O}$ (butan-1-ol, butan-2-ol, 2-metylopropan-1-ol, 2-metylopropan-2-ol) wyłącznie butan-2-ol ma asymetryczny atom węgla C-2 (jest optycznie czynny) i jednocześnie jest alkoholem II-rzędowym.",
              "Dehydratacja butan-2-olu w $170\\text{ }^\\circ\\text{C}$ biegnie według reguły Zajcewa, odrywając wodór od C-3 (dwa atomy H) zamiast C-1 (trzy atomy H), co daje główny produkt B: but-2-en wykazujący izomerię cis/trans.",
              "Łagodne utlenianie butan-2-olu tlenkiem miedzi(II) przekształca grupę II-rzędową $\\ce{-CH(OH)-}$ w grupę ketonową $\\ce{-CO-}$, dając butanon (C), który nie redukuje odczynnika Tollensa.",
            ],
            finalAnswer:
              "A: <strong>butan-2-ol</strong>, B: <strong>but-2-en</strong> (izomery <em>cis</em> i <em>trans</em>), C: <strong>butanon</strong>.",
          },
          {
            title:
              "Przykład 2: Stechiometria reakcji mieszaniny etanolu i glicerolu z metalicznym sodem",
            taskPrompt:
              "Próbkę zawierającą $0{,}20\\text{ mol}$ etanolu oraz $0{,}10\\text{ mol}$ glicerolu poddano działaniu nadmiaru metalicznego sodu w warunkach bezwodnych. Oblicz całkowitą objętość wydzielonego wodoru w warunkach normalnych ($V_m = 22{,}4\\text{ dm}^3/\\text{mol}$).",
            givenAndEquation:
              "$n(\\ce{C2H5OH}) = 0{,}20\\text{ mol}$, $n(\\ce{C3H5(OH)3}) = 0{,}10\\text{ mol}$. $\\ce{2 C2H5OH + 2 Na -> 2 C2H5ONa + H2 ^}$ oraz $\\ce{2 C3H5(OH)3 + 6 Na -> 2 C3H5(ONa)3 + 3 H2 ^}$",
            steps: [
              "Każda grupa $\\ce{-OH}$ w alkoholu reaguje z sodem w stosunku $2\\,\\text{grupy }\\ce{-OH} : 1\\,\\ce{H2}$, czyli z $1\\text{ mol}$ grup $\\ce{-OH}$ powstaje $0{,}5\\text{ mol}\\,\\ce{H2}$.",
              "Liczba moli grup hydroksylowych wynosi: $n(\\ce{-OH}) = 1 \\cdot 0{,}20 + 3 \\cdot 0{,}10 = 0{,}50\\text{ mol}$.",
              "Liczba moli wodoru: $n(\\ce{H2}) = \\frac{1}{2} \\cdot 0{,}50 = 0{,}25\\text{ mol}$, co odpowiada objętości $V(\\ce{H2}) = 0{,}25 \\cdot 22{,}4 = 5{,}60\\text{ dm}^3$.",
            ],
            finalAnswer:
              "Całkowita objętość wydzielonego wodoru wynosi <strong>$5{,}60\\text{ dm}^3$</strong> ($0{,}25\\text{ mol}\\,\\ce{H2}$).",
          },
        ],
        keyTakeaways: [
          "Alkohole alifatyczne są słabsze od wody ($\\text{p}K_a \\approx 16\\text{–}18$): reagują z metalicznym $\\ce{Na/K}$ z wydzieleniem $\\ce{H2}$, lecz NIE reagują z $\\ce{NaOH_{(aq)}}$.",
          "Dehydratacja ze stęż. $\\ce{H2SO4}$ w ok. $170\\text{ }^\\circ\\text{C}$ daje alken (reguła Zajcewa: bardziej podstawiony produkt główny), a w ok. $140\\text{ }^\\circ\\text{C}$ — eter.",
          "Próba Lucasa ($\\ce{HCl_{(stęż.)}/ZnCl2}$): natychmiastowe zmętnienie na zimno = alkohol III°, po kilku min/ogrzaniu = II°, brak reakcji na zimno = I°.",
          "Utlenianie ($\\ce{CuO}$, $\\ce{K2Cr2O7/H+}$): alkohol I° daje aldehyd (lub kwas w nadmiarze), II° daje keton, a III° nie ulega łagodnemu utlenianiu.",
          "Świeży $\\ce{Cu(OH)2}$ na zimno z poliolem wicynowym (glikol, glicerol) tworzy szafirowy roztwór kompleksu, a z etanolem zostaje jako niebieski osad.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Etanol reaguje z wodnym roztworem NaOH z utworzeniem etanolanu sodu i wody, podobnie jak fenol.",
            correctAnswer:
              "Alkohole alifatyczne są słabszymi kwasami od wody, więc <strong>nie reagują z $\\ce{NaOH_{(aq)}}$</strong>; etanolan sodu powstaje wyłącznie w reakcji bezwodnego etanolu z <strong>metalicznym sodem</strong> (wydziela się $\\ce{H2}$).",
            examinerReason:
              "Mylenie kwasowości alkoholi (pKa ok. 16–18) z kwasowością fenoli (pKa ok. 10) i zapisywanie niemożliwej reakcji zobojętniania alkoholu zasadą sodową.",
          },
          {
            wrongAnswer:
              "Ogrzewanie butan-2-olu z prażonym tlenkiem miedzi(II) prowadzi do powstania butanalu.",
            correctAnswer:
              "Butan-2-ol jest alkoholem II-rzędowym, dlatego w reakcji z $\\ce{CuO}$ powstaje <strong>keton — butanon</strong>, a czarny $\\ce{CuO}$ redukuje się do ceglastoczerwonej miedzi.",
            examinerReason:
              "Błędne przypisanie produktu utleniania alkoholu II-rzędowego do aldehydu zamiast do ketonu.",
          },
          {
            wrongAnswer:
              "Ogrzewanie etanolu ze stężonym H₂SO₄ w temperaturze 140 °C daje wyłącznie eten, ponieważ stężony kwas siarkowy zawsze odwadnia alkohol do alkenu.",
            correctAnswer:
              "W temperaturze ok. <strong>$140\\text{ }^\\circ\\text{C}$</strong> przy nadmiarze alkoholu zachodzi kondensacja międzycząsteczkowa do <strong>eteru dietylowego</strong>, natomiast eliminacja do <strong>etenu</strong> wymaga ok. $170\\text{–}180\\text{ }^\\circ\\text{C}$.",
            examinerReason:
              "Ignorowanie warunku temperatury przy strzałce z $\\ce{H2SO4(stęż.)}$, który decyduje o kierunku dehydratacji (eter vs alken).",
          },
          {
            wrongAnswer:
              "Glicerol z świeżo strąconym Cu(OH)₂ po ogrzaniu tworzy ceglastoczerwony osad Cu₂O.",
            correctAnswer:
              "Glicerol tworzy z $\\ce{Cu(OH)2}$ na zimno <strong>klarowny, szafirowy roztwór kompleksu</strong> i nie ma grupy aldehydowej — ceglastoczerwony osad $\\ce{Cu2O}$ po ogrzaniu strącają wyłącznie <strong>aldehydy, kwas mrówkowy i cukry redukujące</strong>.",
            examinerReason:
              "Mylenie kompleksowania Cu(II) na zimno przez poliole z redukcją Cu(II) do Cu(I) na gorąco w próbie Trommera.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m9-l1-tf",
            type: "tf",
            statement:
              "W wyniku wewnątrzcząsteczkowego odwodnienia butan-2-olu wobec stężonego H₂SO₄ w temperaturze 170 °C głównym produktem reakcji jest but-1-en.",
            isTrue: false,
            explanation:
              "Fałsz — zgodnie z regułą Zajcewa głównym produktem eliminacji jest bardziej podstawiony alken, czyli but-2-en (występujący w postaci izomerów cis i trans), a but-1-en powstaje jako produkt uboczny.",
          },
          {
            id: "chem-m9-l1-tf-2",
            type: "tf",
            statement:
              "Dodanie bezwodnego etanolanu sodu (C₂H₅ONa) do wody destylowanej powoduje silny wzrost pH roztworu i odtworzenie etanolu w wyniku hydrolizy anionu alkoholanowego.",
            isTrue: true,
            explanation:
              "Prawda — jon C₂H₅O⁻ jest mocniejszą zasadą Brønsteda niż OH⁻ (ponieważ etanol jest słabszym kwasem niż woda), dlatego reaguje ilościowo z wodą: C₂H₅O⁻ + H₂O → C₂H₅OH + OH⁻.",
          },
          {
            id: "chem-m9-l1-mcq",
            type: "mcq",
            question:
              "W trzech nieoznakowanych probówkach znajdują się: propan-1-ol, propan-1,2,3-triol (glicerol) oraz 2-metylopropan-2-ol. Który zestaw dwóch prób pozwala jednoznacznie zidentyfikować zawartość każdej probówki?",
            options: [
              "Próba ze świeżo strąconym Cu(OH)₂ na zimno oraz próba Lucasa na zimno",
              "Próba z metalicznym sodem oraz pomiar pH papierkiem uniwersalnym",
              "Próba Tollensa oraz próba z roztworem FeCl₃",
              "Reakcja z wodnym roztworem NaOH oraz reakcja z NaHCO₃",
            ],
            correctIndex: 0,
            explanation:
              "Świeżo strącony Cu(OH)₂ na zimno roztwarza się do szafirowego roztworu tylko z glicerolem. Następnie w próbie Lucasa na zimno 2-metylopropan-2-ol (III°) daje natychmiastowe zmętnienie, a propan-1-ol (I°) pozostaje klarowny.",
          },
          {
            id: "chem-m9-l1-open",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i opisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zaprojektuj doświadczenie pozwalające odróżnić etanol od etano-1,2-diolu za pomocą jednego odczynnika w temperaturze pokojowej. Podaj nazwę lub wzór odczynnika oraz opisz obserwacje w obu probówkach.",
            modelAnswer:
              "Odczynnik: świeżo strącona zawiesina <strong>wodorotlenku miedzi(II) $\\ce{Cu(OH)2}$</strong> w temperaturze pokojowej (bez ogrzewania). Obserwacje: w probówce z etano-1,2-diolem <strong>niebieski osad roztwarza się i powstaje klarowny, szafirowy (ciemnoniebieski) roztwór</strong>, natomiast w probówce z etanolem <strong>niebieski osad pozostaje bez zmian</strong>.",
            rubricChecklist: [
              "wskazano świeżo strącony Cu(OH)₂ jako odczynnik w temperaturze pokojowej (bez ogrzewania)",
              "opisano roztworzenie osadu i powstanie szafirowego/ciemnoniebieskiego roztworu dla etano-1,2-diolu",
              "opisano brak roztworzenia osadu (brak zmian) w probówce kontrolnej z etanolem",
            ],
          },
          {
            id: "chem-m9-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz i określ",
            pointsLabel: "0–2 pkt",
            prompt:
              "Napisz równania reakcji 2-metylobutan-2-olu z: (a) odczynnikiem Lucasa na zimno oraz (b) stężonym kwasem siarkowym(VI) w temperaturze 170 °C (podaj produkt główny zgodnie z regułą Zajcewa). Określ również, czy ten alkohol ulega łagodnemu utlenieniu pod wpływem CuO.",
            modelAnswer:
              "(a) $\\ce{(CH3)2C(OH)CH2CH3 + HCl ->[\\ce{ZnCl2}] (CH3)2C(Cl)CH2CH3 + H2O}$ (natychmiastowe zmętnienie). (b) $\\ce{(CH3)2C(OH)CH2CH3 ->[\\ce{H2SO4},\\;170\\,^\\circ\\text{C}] (CH3)2C=CHCH3 + H2O}$ (główny produkt: <strong>2-metylobut-2-en</strong>). Ponieważ jest to <strong>alkohol III-rzędowy</strong> (brak atomu H przy węglu z grupą $\\ce{-OH}$), <strong>nie ulega łagodnemu utlenieniu</strong> tlenkiem miedzi(II).",
            rubricChecklist: [
              "zapisano poprawne równanie substytucji grupy −OH przez −Cl z wydzieleniem wody (próba Lucasa)",
              "wskazano 2-metylobut-2-en jako główny produkt dehydratacji (wg reguły Zajcewa)",
              "poprawnie stwierdzono brak łagodnego utleniania z powodu III-rzędowości alkoholu",
            ],
          },
          {
            id: "chem-m9-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij na podstawie mechanizmu reakcji i trwałości produktów pośrednich, dlaczego w próbie Lucasa na zimno 2-metylopropan-2-ol reaguje natychmiast, natomiast propan-1-ol nie daje zmętnienia.",
            modelAnswer:
              "Próba Lucasa przebiega według mechanizmu substytucji nukleofilowej $S_N1$ poprzez utworzenie karbokationu po odłączeniu cząsteczki wody z protonowanej grupy $\\ce{-OH}$. W przypadku 2-metylopropan-2-olu (alkoholu III-rzędowego) powstaje <strong>trwały karbokation III-rzędowy</strong> stabilizowany efektem indukcyjnym $+I$ trzech grup metylowych i hiperkoniugacją, podczas gdy alkohol I-rzędowy wymagałby utworzenia niezwykle nietrwałego <strong>karbokationu I-rzędowego</strong>.",
            rubricChecklist: [
              "powiązano szybkość próby Lucasa z mechanizmem powstawania karbokationu pośredniego",
              "wskazano wysoką trwałość karbokationu III-rzędowego (efekt +I trzech grup alkilowych)",
              "wskazano bardzo małą trwałość karbokationu I-rzędowego dla propan-1-olu",
            ],
          },
        ],
        audioSummaryScript:
          "Zapamiętaj trzy testy na alkohole. Pierwszy to próba Lucasa ze stężonym kwasem solnym i chlorkiem cynku. Alkohol trzeciorzędowy mętnieje natychmiast na zimno, drugorzędowy po kilku minutach, a pierwszorzędowy na zimno nie reaguje. Drugi to utlenianie tlenkiem miedzi na gorąco: alkohol pierwszorzędowy daje aldehyd, drugorzędowy daje keton, a trzeciorzędowy nie reaguje łagodnie. W odwodnieniu alkoholu działa reguła Zajcewa i powstaje bardziej podstawiony alken. Trzeci test dotyczy alkoholi polihydroksylowych, jak glikol i glicerol: na zimno roztwarzają świeży niebieski osad wodorotlenku miedzi, tworząc szafirowy roztwór kompleksu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Zadania z pochodnych tlenowych: rzędowość alkoholi, odwodnienie i identyfikacja",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2021 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2021-maj-f2015",
            taskHint: "Utlenianie alkoholi I° i II° oraz próba z Cu(OH)₂",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m9-l2",
        title:
          "Fenole: kwasowość vs alkohole i H₂CO₃, reakcje z NaOH, Br₂ i FeCl₃",
        estimatedMinutes: 18,
        examWeightLabel: "Częsty pewniak CKE • 2–4 pkt",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-12-fenole-kwasowosc-sprzezenie-z-pierscieniem-i-reakcje-identyfikacyjne",
        relatedChapter: {
          label:
            "Fenole: kwasowość, sprzężenie z pierścieniem i reakcje identyfikacyjne",
          href: "/theory/chemia/chem3-czesc-12-fenole-kwasowosc-sprzezenie-z-pierscieniem-i-reakcje-identyfikacyjne",
        },
        summary:
          "Stabilizacja rezonansowa anionu fenolanowego (pKa ≈ 10), rozpuszczalność fenolu w NaOH(aq) przy braku reakcji z NaHCO₃(aq), wytrącanie fenolu pod wpływem CO₂ + H₂O, bromowanie elektrofilowe do 2,4,6-tribromofenolu oraz fioletowy kompleks z FeCl₃.",
        coreExplanation: [
          "W cząsteczce <strong>fenolu</strong> ($\\ce{C6H5OH}$) atom tlenu grupy hydroksylowej związany jest bezpośrednio z atomem węgla pierścienia benzenowego o hybrydyzacji $sp^2$. Wolna para elektronowa tlenu ulega <strong>sprzężeniu (efekt $+M$)</strong> z sekstetem elektronów $\\pi$ pierścienia, co przesuwa gęstość elektronową w głąb pierścienia, polaryzuje i osłabia wiązanie $\\ce{O-H}$, a po odłączeniu protonu silnie <strong>stabilizuje rezonansowo anion fenolanowy ($\\ce{C6H5O-}$)</strong> poprzez rozproszenie ładunku ujemnego na tlen oraz pozycje <em>orto</em> i <em>para</em> pierścienia. Dzięki temu fenol ($\\text{p}K_a \\approx 10{,}0$, $K_a \\approx 1{,}0 \\cdot 10^{-10}$) jest aż o sześć rzędów wielkości mocniejszym kwasem niż alkohole alifatyczne ($\\text{p}K_a \\approx 16\\text{–}18$), ale pozostaje <strong>słabszym kwasem niż kwas węglowy</strong> ($\\text{p}K_{a1} \\approx 6{,}4$) oraz kwasy karboksylowe ($\\text{p}K_a \\approx 4\\text{–}5$).",
          "Z szeregu kwasowości $\\text{alkohol} \\lt \\ce{H2O} \\lt \\text{fenol} \\lt \\ce{H2CO3} \\lt \\text{kwas karboksylowy}$ wynikają trzy kluczowe dla CKE reakcje roztwarzania i strącania. Po pierwsze, fenol słabo rozpuszczalny w zimnej wodzie <strong>roztwarza się łatwo w wodnym roztworze $\\ce{NaOH}$</strong>, tworząc dobrze rozpuszczalną sól — fenolan sodu ($\\ce{C6H5ONa}$). Po drugie, jako kwas słabszy od $\\ce{H2CO3}$ fenol <strong>nie reaguje z wodnym roztworem $\\ce{NaHCO3}$</strong> (nie wydziela $\\ce{CO2}$). Po trzecie, przepuszczenie gazowego $\\ce{CO2}$ przez wodny roztwór fenolanu sodu wywołuje wyparcie słabszego kwasu z jego soli — roztwór mętnieje wskutek wydzielenia kropelek/osadu wolnego fenolu. $$[Kwasowość fenolu i reakcje z NaOH oraz CO₂ | Szereg mocy kwasów]\\ce{C6H5OH + NaOH -> C6H5ONa + H2O} \\qquad \\ce{C6H5ONa + CO2 + H2O -> C6H5OH v + NaHCO3}$$",
          "Sprzężenie grupy $\\ce{-OH}$ z pierścieniem benzenowym czyni ją <strong>bardzo silnym podstawnikiem aktywującym I rodzaju</strong>, kierującym kolejne podstawniki elektrofilowe w pozycje <strong><em>orto</em> (2, 6) i <em>para</em> (4)</strong>. W efekcie fenol reaguje natychmiast w temperaturze pokojowej z <strong>wodą bromową ($\\ce{Br2_{(aq)}}$) bez dodatku katalizatora</strong> ($\\ce{FeBr3}$ nie jest potrzebny!), odbarwiając brunatny roztwór i wytrącając <strong>biały, drobnokrystaliczny osad 2,4,6-tribromofenolu</strong> z jednoczesnym utworzeniem $3\\text{ mol}\\,\\ce{HBr}$ (zakwaszenie roztworu, co odróżnia ten proces $S_E$ od addycji bromu do alkenów, gdzie nie powstaje $\\ce{HBr}$). $$[Bromowanie elektrofilowe fenolu bez katalizatora | Biały osad]\\ce{C6H5OH + 3 Br2(aq) -> C6H2Br3OH v + 3 HBr}$$",
          "Drugą obowiązkową reakcją identyfikacyjną jest próba z wodnym roztworem <strong>chlorku żelaza(III) ($\\ce{FeCl3}$)</strong>: fenole (oraz związki z enolową lub fenolową grupą $\\ce{-OH}$, np. kwas salicylowy) tworzą na zimno intensywnie <strong>fioletowe (fioletowoniebieskie) zabarwienie</strong> kompleksu koordynacyjnego żelaza(III). Uwaga na klasyczny dystraktor maturalny: <strong>alkohol benzylowy ($\\ce{C6H5-CH2-OH}$)</strong> ma grupę $\\ce{-OH}$ przy węglu $sp^3$ poza pierścieniem, więc nie wykazuje sprzężenia z sekstetem $\\pi$ — nie reaguje z $\\ce{NaOH_{(aq)}}$, $\\ce{Br2_{(aq)}}$ ani $\\ce{FeCl3}$. Z kolei wprowadzenie do pierścienia fenolu silnie elektronoakceptorowych grup $\\ce{-NO2}$ (np. kwas pikrynowy, 2,4,6-trinitrofenol) drastycznie zwiększa kwasowość aż do $\\text{p}K_a \\lt 1$.",
        ],
        comparisonMatrix: {
          title: "Porównanie właściwości kwasowych i identyfikacyjnych fenolu oraz pokrewnych związków",
          headers: [
            "Związek",
            "Reakcja z NaOH(aq)",
            "Reakcja z NaHCO₃(aq)",
            "Woda bromowa Br₂(aq) i FeCl₃(aq)",
          ],
          rows: [
            [
              "Fenol (C₆H₅OH)",
              "Tak — tworzy rozpuszczalny fenolan sodu",
              "Nie — fenol jest słabszym kwasem niż H₂CO₃",
              "Br₂(aq): biały osad 2,4,6-tribromofenolu + HBr; FeCl₃: fiolet",
            ],
            [
              "Alkohol benzylowy (C₆H₅CH₂OH)",
              "Nie — słabszy kwas niż woda",
              "Nie reaguje",
              "Brak reakcji z Br₂(aq) bez katalizatora i brak fioletu z FeCl₃",
            ],
            [
              "Cykloheksanol (C₆H₁₁OH)",
              "Nie — alkohol alicykliczny",
              "Nie reaguje",
              "Brak reakcji z Br₂(aq) i brak zabarwienia z FeCl₃",
            ],
            [
              "Kwas benzoesowy (C₆H₅COOH)",
              "Tak — tworzy benzoesan sodu",
              "Tak — burzliwe wydzielanie pęcherzyków CO₂ ↑",
              "Brak odbarwienia Br₂(aq); brak fioletowego kompleksu z FeCl₃",
            ],
          ],
          caption:
            "Zestaw odczynników NaHCO₃(aq) + NaOH(aq) pozwala fizycznie rozdzielić mieszaninę kwasu benzoesowego, fenolu i alkoholu benzylowego.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Odróżnianie fenolu od kwasu karboksylowego (benzoesowego) oraz alkoholu benzylowego",
          scenario:
            "Trzy ponumerowane probówki zawierają wodne roztwory lub zawiesiny: kwasu benzoesowego (1), fenolu (2) oraz alkoholu benzylowego (3). Do pierwszych porcji dodano NaHCO₃(aq), a do drugich — roztwór FeCl₃(aq) w temperaturze pokojowej.",
          researchProblem:
            "Porównanie właściwości kwasowych oraz obecności fenolowej grupy hydroksylowej w kwasie benzoesowym, fenolu i alkoholu benzylowym.",
          hypothesis:
            "Tylko kwas benzoesowy wypiera dwutlenek węgla z roztworu wodorowęglanu sodu, natomiast wyłącznie fenol tworzy fioletowe zabarwienie z chlorkiem żelaza(III).",
          independentVariable:
            "Rodzaj grupy funkcyjnej połączonej z układem aromatycznym (−COOH vs fenolowe −OH vs −CH₂OH).",
          dependentVariable:
            "Wydzielanie pęcherzyków bezbarwnego gazu po dodaniu NaHCO₃ oraz pojawienie się fioletowego zabarwienia po dodaniu FeCl₃.",
          controlSetup:
            "Równoległe probówki z alkoholem benzylowym traktowane tymi samymi objętościami NaHCO₃(aq) i FeCl₃(aq) w temperaturze pokojowej.",
          expectedConclusion:
            "Obserwacje: z NaHCO₃ pęcherzyki gazu wydzielają się tylko w probówce 1 (w 2 i 3 brak zmian); z FeCl₃ fioletowy roztwór powstaje wyłącznie w probówce 2 (w 1 może pojawić się beżowy osad benzoesanu, w 3 brak zmian). Wniosek: moc kwasów maleje w szeregu C₆H₅COOH > H₂CO₃ > C₆H₅OH > C₆H₅CH₂OH.",
        },
        workedExamples: [
          {
            title:
              "Przykład 1: Rozdzielenie mieszaniny kwasu benzoesowego, fenolu i cykloheksanolu",
            taskPrompt:
              "Mieszaninę stałego kwasu benzoesowego, fenolu i ciekłego cykloheksanolu rozpuszczono w eterze dietylowym. Zaprojektuj schemat rozdziału wszystkich trzech składników do oddzielnych frakcji wodnych przy użyciu roztworów $\\ce{NaHCO3(aq)}$, $\\ce{NaOH(aq)}$, $\\ce{HCl(aq)}$ oraz gazowego $\\ce{CO2}$.",
            givenAndEquation:
              "$\\ce{C6H5COOH + NaHCO3 -> C6H5COONa + CO2 ^ + H2O}$; $\\ce{C6H5OH + NaOH -> C6H5ONa + H2O}$; $\\ce{C6H5ONa + CO2 + H2O -> C6H5OH v + NaHCO3}$",
            steps: [
              "Wytrząsamy roztwór eterowy z $\\ce{NaHCO3(aq)}$: do fazy wodnej przechodzi wyłącznie mocniejszy kwas — kwas benzoesowy w postaci soli $\\ce{C6H5COONa}$ (po zakwaszeniu $\\ce{HCl}$ wytrąca się czysty kwas benzoesowy).",
              "Pozostałą warstwę eterową (fenol + cykloheksanol) wytrząsamy z $\\ce{NaOH(aq)}$: reaguje wyłącznie fenol, tworząc rozpuszczalny w wodzie fenolan sodu $\\ce{C6H5ONa}$, podczas gdy cykloheksanol pozostaje w warstwie eterowej.",
              "Przez oddzieloną warstwę wodną z fenolanem sodu przepuszczamy $\\ce{CO2}$ (lub zakwaszamy $\\ce{HCl}$), co wytrąca czysty fenol.",
            ],
            finalAnswer:
              "Frakcja 1 ($\\ce{NaHCO3}$ + $\\ce{HCl}$): <strong>kwas benzoesowy</strong>; Frakcja 2 ($\\ce{NaOH}$ + $\\ce{CO2}$): <strong>fenol</strong>; Warstwa eterowa: <strong>cykloheksanol</strong>.",
          },
          {
            title:
              "Przykład 2: Obliczenie masy białego osadu w reakcji fenolu z wodą bromową",
            taskPrompt:
              "Próbkę techniczną fenolu o masie $2{,}50\\text{ g}$ rozpuszczono w wodzie i dodano nadmiar wody bromowej, uzyskując po wysuszeniu $6{,}62\\text{ g}$ białego osadu 2,4,6-tribromofenolu ($M = 331\\text{ g/mol}$). Oblicz procentową zawartość czystego fenolu ($M = 94\\text{ g/mol}$) w badanej próbce przy założeniu 100% wydajności.",
            givenAndEquation:
              "$m_{\\text{próbki}} = 2{,}50\\text{ g}$, $m_{\\text{osadu}} = 6{,}62\\text{ g}$. $\\ce{C6H5OH + 3 Br2 -> C6H2Br3OH v + 3 HBr}$",
            steps: [
              "Obliczamy liczbę moli strąconego 2,4,6-tribromofenolu: $n(\\ce{C6H2Br3OH}) = \\frac{6{,}62\\text{ g}}{331\\text{ g/mol}} = 0{,}020\\text{ mol}$.",
              "Ze stechiometrii $1:1$ wynika, że w próbce znajdowało się $n(\\ce{C6H5OH}) = 0{,}020\\text{ mol}$ fenolu.",
              "Masa czystego fenolu: $m(\\ce{C6H5OH}) = 0{,}020\\text{ mol} \\cdot 94\\text{ g/mol} = 1{,}88\\text{ g}$, czyli zawartość procentowa wynosi $\\frac{1{,}88}{2{,}50} \\cdot 100\\% = 75{,}2\\%$.",
            ],
            finalAnswer:
              "Zawartość czystego fenolu w badanej próbce wynosi <strong>$75{,}2\\%$</strong> ($1{,}88\\text{ g}$).",
          },
        ],
        keyTakeaways: [
          "Szereg wzrastającej kwasowości: alkohol alifatyczny < H₂O < fenol ($\\text{p}K_a \\approx 10$) < H₂CO₃ ($\\text{p}K_{a1} \\approx 6{,}4$) < kwas karboksylowy.",
          "Anion fenolanowy jest stabilizowany przez sprzężenie wolnej pary tlenu z układem $\\pi$ pierścienia benzenowego (delokalizacja ładunku ujemnego).",
          "Fenol reaguje z $\\ce{NaOH_{(aq)}}$ (daje fenolan sodu), ale NIE reaguje z $\\ce{NaHCO3}$; z kolei $\\ce{CO2 + H2O}$ wytrąca fenol z roztworu fenolanu sodu.",
          "Wykrywanie fenolu: woda bromowa (odbarwienie + biały osad 2,4,6-tribromofenolu bez katalizatora) oraz $\\ce{FeCl3_{(aq)}}$ (fioletowe zabarwienie).",
          "Fenol ma grupę $\\ce{-OH}$ bezpośrednio przy pierścieniu aromatycznym; alkohol benzylowy ($\\ce{C6H5-CH2-OH}$) jest alkoholem I° i NIE reaguje z $\\ce{NaOH}$ ani $\\ce{FeCl3}$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Alkohol benzylowy (fenylometanol) daje fioletowe zabarwienie z FeCl₃ i reaguje z NaOH, ponieważ zawiera pierścień benzenowy i grupę −OH.",
            correctAnswer:
              "Alkohol benzylowy ma grupę $\\ce{-OH}$ przyłączoną do węgla $sp^3$ grupy $\\ce{-CH2-}$, nie bezpośrednio do pierścienia, więc nie ma <strong>sprzężenia z sekstetem $\\pi$</strong> i wykazuje właściwości zwykłego alkoholu I-rzędowego (<strong>brak reakcji z $\\ce{NaOH}$ i $\\ce{FeCl3}$</strong>).",
            examinerReason:
              "Mylenie fenoli (grupa −OH bezpośrednio przy pierścieniu arenowym) z alkoholami aromatycznymi (grupa −OH w łańcuchu bocznym).",
          },
          {
            wrongAnswer:
              "Dodanie fenolu do wodnego roztworu wodorowęglanu sodu (NaHCO₃) powoduje burzliwe wydzielanie pęcherzyków CO₂.",
            correctAnswer:
              "Wydzielanie $\\ce{CO2}$ z $\\ce{NaHCO3}$ zachodzi z <strong>kwasami karboksylowymi</strong>, natomiast fenol jest <strong>słabszym kwasem od $\\ce{H2CO3}$</strong> i nie reaguje z $\\ce{NaHCO3}$ (przeciwnie — $\\ce{CO2}$ wypiera fenol z fenolanu).",
            examinerReason:
              "Brak znajomości kolejności mocy kwasów: fenol < H₂CO₃ < RCOOH.",
          },
          {
            wrongAnswer:
              "Reakcja fenolu z wodą bromową wymaga użycia bezwodnego FeBr₃ jako katalizatora i daje wyłącznie 4-bromofenol.",
            correctAnswer:
              "Grupa $\\ce{-OH}$ tak silnie aktywuje pierścień w pozycjach <em>orto</em> i <em>para</em>, że reakcja z $\\ce{Br2_{(aq)}}$ biegnie <strong>natychmiast bez katalizatora</strong> i prowadzi do trójpodstawionego białego osadu <strong>2,4,6-tribromofenolu</strong>.",
            examinerReason:
              "Przenoszenie warunków bromowania mało reaktywnego benzenu (wymagającego FeBr₃) na silnie aktywowany układ fenolu.",
          },
          {
            wrongAnswer:
              "Zarówno w reakcji fenolu, jak i heks-1-enu z wodą bromową odczyn roztworu po reakcji nie zmienia się.",
            correctAnswer:
              "Heks-1-en ulega <strong>addycji elektrofilowej</strong> (bez produktu ubocznego, pH bez zmian), natomiast fenol ulega <strong>substytucji elektrofilowej</strong> z wydzieleniem 3 moli mocnego kwasu $\\ce{HBr}$, co silnie <strong>obniża pH roztworu</strong>.",
            examinerReason:
              "Nierozróżnianie mechanizmów odbarwiania wody bromowej (addycja do wiązania wielokrotnego vs substytucja w pierścieniu fenolu).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m9-l2-tf",
            type: "tf",
            statement:
              "Przepuszczenie tlenku węgla(IV) przez wodny roztwór fenolanu sodu powoduje wytrącenie fenolu, ponieważ kwas węglowy jest mocniejszym kwasem niż fenol.",
            isTrue: true,
            explanation:
              "Prawda — mocniejszy kwas (H₂CO₃) wypiera słabszy kwas (fenol) z jego soli, tworząc jednocześnie NaHCO₃.",
          },
          {
            id: "chem-m9-l2-tf-2",
            type: "tf",
            statement:
              "Wodny roztwór fenolanu sodu o stężeniu 0,1 mol/dm³ wykazuje odczyn kwasowy wskutek hydrolizy kationu sodu.",
            isTrue: false,
            explanation:
              "Fałsz — fenolan sodu to sól słabego kwasu (fenolu) i mocnej zasady (NaOH), więc anion fenolanowy ulega hydrolizie zasadowej (C₆H₅O⁻ + H₂O ⇌ C₆H₅OH + OH⁻), dając pH > 7.",
          },
          {
            id: "chem-m9-l2-mcq",
            type: "mcq",
            question:
              "Które równanie poprawnie opisuje reakcję fenolu z wodą bromową zachodzącą w temperaturze pokojowej bez dodatku katalizatora?",
            options: [
              "C₆H₅OH + 3 Br₂ → 2,4,6-tribromofenol + 3 HBr",
              "C₆H₅OH + Br₂ → 3-bromofenol + HBr",
              "C₆H₅OH + Br₂ → bromobenzen + H₂O + HBr",
              "C₆H₅OH + 2 Br₂ → 2,6-dibromocykloheksanol + 2 HBr",
            ],
            correctIndex: 0,
            explanation:
              "Grupa −OH silnie aktywuje pierścień i kieruje w pozycje orto oraz para (2, 4 i 6), dlatego z nadmiarem wody bromowej natychmiast powstaje biały osad 2,4,6-tribromofenolu oraz 3 mole HBr.",
          },
          {
            id: "chem-m9-l2-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij na podstawie budowy cząsteczki, dlaczego fenol wykazuje wyraźnie silniejsze właściwości kwasowe niż cykloheksanol.",
            modelAnswer:
              "W cząsteczce fenolu <strong>wolna para elektronowa atomu tlenu grupy $\\ce{-OH}$ sprzęga się z układem zdelokalizowanych elektronów $\\pi$ pierścienia benzenowego</strong> (efekt mezomeryczny $+M$), co osłabia wiązanie $\\ce{O-H}$ oraz dodatkowo <strong>stabilizuje rezonansowo powstający anion fenolanowy</strong> poprzez delokalizację ładunku ujemnego. W cykloheksanolu brak jest układu $\\pi$, a pierścień alicykliczny wywiera efekt $+I$ destabilizujący anion.",
            rubricChecklist: [
              "wskazano sprzężenie wolnej pary elektronowej tlenu z elektronami π pierścienia benzenowego",
              "powiązano sprzężenie z osłabieniem wiązania O−H lub delokalizacją ładunku w anionie fenolanowym",
              "wskazano brak takiej stabilizacji rezonansowej w cykloheksanolu",
            ],
          },
          {
            id: "chem-m9-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Masz dwie probówki z wodnymi roztworami: fenolanu sodu oraz octanu sodu. Przez oba roztwory przepuszczono nadmiar gazowego dwutlenku węgla. Opisz obserwacje w obu probówkach oraz zapisz w formie jonowej skróconej równanie zachodzącej reakcji.",
            modelAnswer:
              "Obserwacje: w probówce z fenolanem sodu <strong>roztwór mętnieje</strong> wskutek wydzielania się trudno rozpuszczalnego w zimnej wodzie fenolu, natomiast w probówce z octanem sodu <strong>nie obserwuje się widocznych zmian</strong> (brak zmętnienia). Równanie: $\\ce{C6H5O- + CO2 + H2O -> C6H5OH v + HCO3-}$ (kwas węglowy wypiera słabszy fenol, lecz nie wypiera mocniejszego kwasu octowego).",
            rubricChecklist: [
              "opisano zmętnienie/wydzielenie fenolu w probówce z fenolanem sodu",
              "opisano brak zmian w probówce kontrolnej z octanem sodu",
              "zapisano poprawne równanie jonowe skrócone z jonem HCO₃⁻ po stronie produktów",
            ],
          },
          {
            id: "chem-m9-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Porównaj i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zaprojektuj doświadczenie z użyciem jednego odczynnika pozwalające odróżnić 4-metylofenol (p-krezol) od fenylometanolu (alkoholu benzylowego) — oba związki mają wzór sumaryczny C₇H₈O. Podaj nazwę/wzór odczynnika, obserwacje w obu probówkach i uzasadnij wybór.",
            modelAnswer:
              "Odczynnik: wodny roztwór <strong>chlorku żelaza(III) $\\ce{FeCl3}$</strong> (lub wodny roztwór $\\ce{NaOH}$ / woda bromowa). Obserwacje z $\\ce{FeCl3}$: w probówce z 4-metylofenolem pojawia się <strong>fioletowe zabarwienie</strong>, natomiast w probówce z alkoholem benzylowym <strong>nie obserwuje się fioletowego zabarwienia (brak zmian)</strong>. Uzasadnienie: 4-metylofenol ma grupę $\\ce{-OH}$ bezpośrednio przy pierścieniu aromatycznym (jest fenolem), a fenylometanol jest alkoholem I-rzędowym.",
            rubricChecklist: [
              "wskazano jednoznaczny odczynnik różnicujący (FeCl₃(aq), NaOH(aq) lub Br₂(aq))",
              "podano precyzyjne obserwacje dla obu izomerów (pozytywną dla krezolu oraz brak zmian dla alkoholu benzylowego)",
              "uzasadniono różnicę położeniem grupy −OH (bezpośrednio przy pierścieniu vs przy grupie −CH₂−)",
            ],
          },
        ],
        audioSummaryScript:
          "Zapamiętaj pozycję fenolu w szeregu kwasowości: jest mocniejszy od wody i alkoholi, ale słabszy od kwasu węglowego i kwasów karboksylowych. Dzięki sprzężeniu wolnej pary tlenu z pierścieniem benzenowym wiązanie tlen wodór słabnie, a anion fenolanowy zyskuje stabilność rezonansową. Dlatego fenol reaguje z wodorotlenkiem sodu, lecz nie wypiera dwutlenku węgla z wodorowęglanu sodu. Co więcej, dwutlenek węgla wypiera fenol z fenolanu. W probówce fenol poznasz po dwóch szybkich testach: z roztworem chlorku żelaza trzy daje fioletowe zabarwienie, a z wodą bromową bez katalizatora strąca biały osad tribromofenolu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Porównanie kwasowości fenolu, alkoholu i kwasu karboksylowego",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2019 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2019-maj-f2015",
            taskHint: "Substytucja elektrofilowa fenolu z Br₂ i próba z FeCl₃",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m9-l3",
        title:
          "Aldehydy i ketony: próby Tollensa i Trommera, redukcja i odróżnianie izomerów",
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 3–5 pkt",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-13-aldehydy-i-ketony-addycja-nukleofilowa-tollens-trommer-i-jodoform",
        relatedChapter: {
          label:
            "Aldehydy i ketony: addycja nukleofilowa, Tollens, Trommer i jodoform",
          href: "/theory/chemia/chem3-czesc-13-aldehydy-i-ketony-addycja-nukleofilowa-tollens-trommer-i-jodoform",
        },
        summary:
          "Addycja nukleofilowa A_N do grupy C=O (cyjanohydryny, hemiacetale), zbilansowane równania prób Tollensa i Trommera wraz z obserwacjami i wyjątkiem HCHO/HCOOH, redukcja do alkoholi I°/II°, kondensacja aldolowa oraz próba jodoformowa.",
        coreExplanation: [
          "Wiązanie podwójne <strong>$\\ce{C=O}$</strong> grupy karbonylowej jest silnie spolaryzowane ku atomowi tlenu ($\\ce{C^{\\delta+}=O^{\\delta-}}$), co nadaje węglowi karbonylowemu charakter elektrofilowy. Typową reakcją aldehydów i ketonów jest <strong>addycja nukleofilowa ($\\text{A}_\\text{N}$)</strong>: przyłączenie cyjanowodoru $\\ce{HCN}$ prowadzi do <strong>cyjanohydryn</strong> ($\\ce{R-CH(OH)-CN}$, ważny sposób wydłużania łańcucha o 1 atom węgla!), a przyłączenie alkoholu w obecności śladów kwasu tworzy <strong>hemiacetal</strong> ($\\ce{R-CH(OH)-OR'}$) — ten sam mechanizm odpowiada za cyklizację monosacharydów. Aldehydy są znacznie reaktywniejsze w $\\text{A}_\\text{N}$ niż ketony z powodu mniejszej zawady sterycznej i obecności tylko jednej grupy $+I$ przy węglu $\\ce{C=O}$.",
          "Obecność atomu wodoru bezpośrednio przy węglu karbonylowym ($\\ce{R-CHO}$) nadaje aldehydom silne <strong>właściwości redukujące</strong>. Dwie kanoniczne próby CKE przebiegają podczas <strong>ogrzewania w środowisku zasadowym</strong>: w <strong>próbie Tollensa</strong> odczynnikiem jest kompleks diaminasrebra(I) $\\ce{[Ag(NH3)2]+}$ (na czystych ściankach probówki osadza się metaliczne <strong>lustro srebrowe $\\ce{Ag}$</strong>), a w <strong>próbie Trommera</strong> świeżo strącony niebieski osad $\\ce{Cu(OH)2}$ ulega redukcji do <strong>ceglastoczerwonego osadu tlenku miedzi(I) $\\ce{Cu2O}$</strong>. Ponieważ środowisko jest zasadowe, produktem utlenienia aldehydu w równaniu jest zawsze <strong>anion karboksylanowy ($\\ce{R-COO-}$)</strong>, nigdy wolny kwas! Wyjątek stanowi metanal ($\\ce{HCHO}$), który z nadmiarem utleniacza utlenia się aż do jonu węglanowego $\\ce{CO3^2-}$. Pamiętaj także: <strong>kwas mrówkowy ($\\ce{HCOOH}$) oraz mrówczany ($\\ce{HCOO-}$)</strong> zawierają fragment $\\ce{-CHO}$ i również dają pozytywne próby Tollensa i Trommera! $$[Próba Tollensa i Trommera w środowisku zasadowym | Produktem jest RCOO⁻]\\ce{R-CHO + 2 [Ag(NH3)2]+ + 3 OH- ->[T] R-COO- + 2 Ag v + 4 NH3 + 2 H2O} \\qquad \\ce{R-CHO + 2 Cu(OH)2 + OH- ->[T] R-COO- + Cu2O v + 3 H2O}$$",
          "<strong>Redukcja</strong> grupy karbonylowej (katalityczne uwodornienie $\\ce{H2 / Ni}$ lub wodorki $\\ce{NaBH4}$, $\\ce{LiAlH4}$) przekształca <strong>aldehydy w alkohole I-rzędowe</strong>, a <strong>ketony w alkohole II-rzędowe</strong>, co pozwala w prosty sposób odtworzyć rzędowość w zadaniach ze schematami przemian (np. poprzez późniejszą próbę Lucasa). Atomy wodoru przy węglu $\\alpha$ sąsiednim wobec $\\ce{C=O}$ wykazują słabą kwasowość, dlatego aldehydy posiadające $\\alpha$-wodór ulegają w rozcieńczonej zasadzie <strong>reakcji aldolowej</strong> (powstaje $\\beta$-hydroksyaldehyd, a po ogrzaniu $\\alpha,\\beta$-nienasycony aldehyd). $$[Addycja HCN do cyjanohydryny oraz redukcja ketonu do alkoholu II° | Ścieżki syntezy]\\ce{CH3CHO + HCN -> CH3CH(OH)CN} \\qquad \\ce{CH3-CO-CH3 + H2 ->[\\ce{Ni, T}] CH3-CH(OH)-CH3}$$",
          "Aby <strong>rozróżnić izomery</strong> o tym samym wzorze $\\ce{C_n H_{2n} O}$, działamy dwuetapowo: najpierw próbą Trommera lub Tollensa oddzielamy aldehydy (wynik pozytywny) od ketonów (wynik negatywny — osad $\\ce{Cu(OH)2}$ przy mocnym ogrzaniu jedynie czernieje do $\\ce{CuO}$). Do rozróżnienia dwóch ketonów lub alkoholi stosujemy <strong>próbę jodoformową ($\\ce{I2 / NaOH}$)</strong>: związki zawierające ugrupowanie metylokarbonylowe <strong>$\\ce{CH3-CO-R}$</strong> (oraz utleniające się do niego w warunkach próby alkohole z fragmentem $\\ce{CH3-CH(OH)-R}$, np. etanol, propan-2-ol, a także etanal) tworzą charakterystyczny <strong>żółty osad jodoformu ($\\ce{CHI3 v}$)</strong> o swoistym zapachu, natomiast np. pentan-3-on czy propan-1-ol tej reakcji nie dają.",
        ],
        comparisonMatrix: {
          title: "Kluczowe testy analityczne i redukcja związków karbonylowych oraz HCOOH",
          headers: [
            "Związek testowany",
            "Próba Tollensa (T) i Trommera (T)",
            "Próba jodoformowa (I₂ / NaOH)",
            "Redukcja (H₂ / Ni lub NaBH₄)",
          ],
          rows: [
            [
              "Etanal (CH₃CHO)",
              "Pozytywna (lustro Ag / ceglasty Cu₂O ↓)",
              "Pozytywna (żółty osad CHI₃ ↓)",
              "Etanol (alkohol I-rzędowy)",
            ],
            [
              "Propanal (CH₃CH₂CHO)",
              "Pozytywna (lustro Ag / ceglasty Cu₂O ↓)",
              "Negatywna (brak grupy CH₃CO−)",
              "Propan-1-ol (alkohol I-rzędowy)",
            ],
            [
              "Butanon (CH₃COCH₂CH₃)",
              "Negatywna (keton)",
              "Pozytywna (żółty osad CHI₃ ↓)",
              "Butan-2-ol (alkohol II-rzędowy)",
            ],
            [
              "Pentan-3-on (C₂H₅COC₂H₅)",
              "Negatywna (keton)",
              "Negatywna (brak grupy CH₃CO−)",
              "Pentan-3-ol (alkohol II-rzędowy)",
            ],
            [
              "Kwas mrówkowy (HCOOH)",
              "Pozytywna (utlenienie do CO₃²⁻ w OH⁻!)",
              "Negatywna",
              "Odporny na łagodne NaBH₄ (redukcja tylko LiAlH₄)",
            ],
          ],
          caption:
            "Próba jodoformowa jest jedynym szybkim testem CKE odróżniającym bezpośrednio pentan-2-on od pentan-3-onu.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Odróżnianie propanalu od propanonu w próbie Trommera",
          scenario:
            "Do dwóch probówek ze świeżo strąconą zawiesiną niebieskiego wodorotlenku miedzi(II) dodano po 1 cm³ bezbarwnej cieczy: do probówki 1 — propanalu, a do probówki 2 — propanonu, po czym obie probówki ogrzewano w łaźni wodnej przez 2 minuty.",
          researchProblem:
            "Porównanie zdolności redukujących aldehydu (propanalu) i izomerycznego ketonu (propanonu) wobec wodorotlenku miedzi(II) podczas ogrzewania.",
          hypothesis:
            "Propanal w środowisku zasadowym podczas ogrzewania redukuje wodorotlenek miedzi(II) do ceglastoczerwonego tlenku miedzi(I), natomiast propanon nie wywołuje redukcji Cu(II) do Cu(I).",
          independentVariable:
            "Obecność atomu wodoru przy grupie karbonylowej (aldehyd propanal vs keton propanon).",
          dependentVariable:
            "Zanik niebieskiego osadu Cu(OH)₂ i wytrącenie ceglastoczerwonego osadu Cu₂O podczas ogrzewania.",
          controlSetup:
            "Probówka 2 z propanonem i identyczną zawiesiną Cu(OH)₂ ogrzewana w tych samych warunkach (ewentualnie pojawia się czarny osad CuO w wyniku odwodnienia Cu(OH)₂, bez ceglastego Cu₂O).",
          expectedConclusion:
            "Obserwacje: w probówce 1 niebieski osad zanika i wytrąca się ceglastoczerwony osad; w probówce 2 nie powstaje ceglastoczerwony osad (zawiesina pozostaje niebieska lub po dłuższym ogrzaniu ciemnieje do czarnego CuO). Wniosek: propanal redukuje Cu²⁺ do Cu⁺, utleniając się do anionu propanianowego.",
        },
        workedExamples: [
          {
            title:
              "Przykład 1: Rozróżnianie czterech izomerów C₅H₁₀O za pomocą testów analitycznych",
            taskPrompt:
              "Dane są cztery izomeryczne związki karbonylowe o wzorze $\\ce{C5H10O}$: pentanal (A), 2,2-dimetylopropanal (B), pentan-2-on (C) oraz pentan-3-on (D). Wskaż, jak rozróżnić je minimalną liczbą prób, i ustal strukturę izomeru dającego jednocześnie negatywną próbę Tollensa oraz żółty osad z $\\ce{I2/NaOH}$.",
            givenAndEquation:
              "Aldehydy (A, B): próba Tollensa (+). Ketony (C, D): próba Tollensa (−). Próba jodoformowa: $\\ce{R-CO-CH3 + 3 I2 + 4 OH- -> R-COO- + CHI3 v + 3 I- + 3 H2O}$",
            steps: [
              "Próba Tollensa lub Trommera dzieli związki na dwie grupy: pozytywną odpowiedź dają aldehydy A i B, a negatywną ketony C i D.",
              "Próba jodoformowa ($\\ce{I2/NaOH}$) wykonana na ketonach C i D daje żółty osad $\\ce{CHI3}$ wyłącznie dla pentan-2-onu (C), który ma grupę metylokarbonylową $\\ce{CH3-CO-}$; pentan-3-on (D) nie reaguje.",
              "Aldehydy A i B można dodatkowo rozróżnić np. na podstawie reakcji aldolowej lub redukcji do alkoholi i porównania temperatur wrzenia / widma, natomiast jedynym związkiem o ujemnej próbie Tollensa i dodatniej próbie jodoformowej jest pentan-2-on.",
            ],
            finalAnswer:
              "Szukanym izomerem jest <strong>pentan-2-on (C)</strong>; pary aldehyd/keton rozdziela próba Tollensa, a ketony C i D rozróżnia próba jodoformowa.",
          },
          {
            title:
              "Przykład 2: Stechiometria wydzielania srebra w próbie Tollensa dla etanalu i metanalu",
            taskPrompt:
              "Próbkę zawierającą $0{,}050\\text{ mol}$ metanalu ($\\ce{HCHO}$) ogrzano z nadmiarem amoniakalnego roztworu tlenku srebra(I). Oblicz maksymalną masę metalicznego srebra ($M = 108\\text{ g/mol}$), która może wydzielić się na ściankach naczynia przy całkowitym utlenieniu metanalu aż do jonu węglanowego $\\ce{CO3^2-}$.",
            givenAndEquation:
              "$n(\\ce{HCHO}) = 0{,}050\\text{ mol}$. $\\ce{HCHO + 4 [Ag(NH3)2]+ + 6 OH- ->[T] CO3^2- + 4 Ag v + 8 NH3 + 4 H2O}$",
            steps: [
              "W metanalu atom węgla ma stopień utlenienia $0$ i w nadmiarze odczynnika Tollensa utlenia się najpierw do mrówczanu (+II), a następnie do $\\ce{CO3^2-}$ (+IV), oddając łącznie $4\\text{ elektrony}$.",
              "Stąd $1\\text{ mol}\\,\\ce{HCHO}$ redukuje aż $4\\text{ mole}$ jonów $\\ce{[Ag(NH3)2]+}$ do metalicznego srebra (w przeciwieństwie do etanalu, który daje tylko $2\\text{ mole}\\,\\ce{Ag}$).",
              "Liczba moli srebra: $n(\\ce{Ag}) = 4 \\cdot 0{,}050 = 0{,}20\\text{ mol}$, więc masa wynosi $m(\\ce{Ag}) = 0{,}20 \\cdot 108 = 21{,}6\\text{ g}$.",
            ],
            finalAnswer:
              "Maksymalna masa wydzielonego srebra wynosi <strong>$21{,}6\\text{ g}$</strong> ($0{,}20\\text{ mol}\\,\\ce{Ag}$).",
          },
        ],
        keyTakeaways: [
          "W równaniach prób Tollensa i Trommera w środowisku zasadowym zapisuj jako produkt anion karboksylanowy $\\ce{R-COO-}$, nigdy niezdysocjowany kwas $\\ce{R-COOH}$.",
          "Aldehydy i ketony ulegają addycji nukleofilowej ($A_N$), np. z $\\ce{HCN}$ tworzą cyjanohydryny, a z alkoholami hemiacetale.",
          "Aldehyd po redukcji ($\\ce{H2 / Ni}$, $\\ce{NaBH4}$) daje alkohol I-rzędowy, a keton — alkohol II-rzędowy.",
          "Kwas mrówkowy ($\\ce{HCOOH}$) oraz mrówczany zawierają fragment $\\ce{-CHO}$ i również dają dodatnie próby Tollensa i Trommera.",
          "Próba jodoformowa ($\\ce{I2 / NaOH}$) daje żółty osad $\\ce{CHI3}$ wyłącznie dla związków z ugrupowaniem $\\ce{CH3-CO-}$ lub $\\ce{CH3-CH(OH)-}$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Zapisanie równania próby Trommera w postaci: CH₃CHO + 2 Cu(OH)₂ → CH₃COOH + Cu₂O + 2 H₂O.",
            correctAnswer:
              "W środowisku zasadowym próby Trommera (nadmiar $\\ce{OH-}$) kwas octowy nie może istnieć w formie niezdysocjowanej, dlatego poprawnym produktem jest <strong>anion octanowy</strong>: $\\ce{CH3CHO + 2 Cu(OH)2 + OH- ->[T] CH3COO- + Cu2O v + 3 H2O}$.",
            examinerReason:
              "Częsty błąd w zapisie jonowym — w środowisku alkalicznym powstaje sól karboksylanowa, a nie wolny kwas karboksylowy.",
          },
          {
            wrongAnswer:
              "Próba Trommera dla aldehydu zachodzi w temperaturze pokojowej natychmiast po dodaniu Cu(OH)₂.",
            correctAnswer:
              "Na zimno aldehyd nie strąca $\\ce{Cu2O}$ — probówkę z zawiesiną $\\ce{Cu(OH)2}$ i aldehydem <strong>należy ogrzać</strong> (w odróżnieniu od roztwarzania $\\ce{Cu(OH)2}$ przez glicerol lub próby biuretowej, które zachodzą na zimno).",
            examinerReason:
              "Pominięcie warunku ogrzewania w opisie przebiegu próby Trommera lub Tollensa.",
          },
          {
            wrongAnswer:
              "Próba Tollensa pozwala odróżnić etanal od kwasu mrówkowego, ponieważ kwasy karboksylowe nie mają właściwości redukujących.",
            correctAnswer:
              "<strong>Kwas mrówkowy ($\\ce{HCOOH}$)</strong> zawiera w swojej budowie ugrupowanie $\\ce{-CHO}$, dzięki czemu jako jedyny kwas monokarboksylowy daje <strong>pozytywną próbę Tollensa i Trommera</strong> (w celu odróżnienia od etanalu należy użyć np. $\\ce{NaHCO3}$ lub próby jodoformowej).",
            examinerReason:
              "Automatyczne traktowanie wszystkich kwasów karboksylowych jako odpornych na łagodne utleniacze z pominięciem wyjątkowej budowy HCOOH.",
          },
          {
            wrongAnswer:
              "Każdy aldehyd daje żółty osad w próbie jodoformowej z I₂ i NaOH.",
            correctAnswer:
              "Spośród aldehydów dodatnią próbę jodoformową daje wyłącznie <strong>etanal ($\\ce{CH3CHO}$)</strong>, gdyż tylko on posiada grupę metylową sąsiadującą z grupą karbonylową ($\\ce{CH3-CO-}$); propanal czy metanal nie tworzą $\\ce{CHI3}$.",
            examinerReason:
              "Mylenie próby jodoformowej (specyficznej dla fragmentu CH₃CO−) z ogólną próbą na aldehydy.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m9-l3-tf",
            type: "tf",
            statement:
              "Katalityczne uwodornienie (H₂, Ni) związku karbonylowego o wzorze C₄H₈O doprowadziło do powstania alkoholu, który w próbie Lucasa na zimno nie reaguje, a po łagodnym utlenieniu daje z powrotem ten sam związek C₄H₈O; wyjściowym związkiem mógł być butanal.",
            isTrue: true,
            explanation:
              "Prawda — tylko aldehyd (butanal lub metylopropanal) redukuje się do alkoholu I-rzędowego, który nie reaguje na zimno z odczynnikiem Lucasa; keton (butanon) dałby alkohol II-rzędowy (butan-2-ol), który reaguje w próbie Lucasa po ogrzaniu/kilku minutach.",
          },
          {
            id: "chem-m9-l3-tf-2",
            type: "tf",
            statement:
              "Reakcja addycji nukleofilowej HCN do propanonu przebiega szybciej niż do propanalu, ponieważ dwie grupy metylowe ułatwiają atak anionu CN⁻ na węgiel karbonylowy.",
            isTrue: false,
            explanation:
              "Fałsz — dwie grupy alkilowe w ketonie zmniejszają dodatni ładunek cząstkowy na węglu karbonylowym (efekt +I) oraz tworzą większą przeszkodę steryczną, dlatego ketony są mniej reaktywne w addycji nukleofilowej niż aldehydy.",
          },
          {
            id: "chem-m9-l3-mcq",
            type: "mcq",
            question:
              "Która para izomerów ulegnie rozróżnieniu w próbie jodoformowej (I₂ w obecności NaOH), dając żółty osad CHI₃ tylko w jednej z probówek?",
            options: [
              "Pentan-2-on i pentan-3-on",
              "Propanal i metylopropanal",
              "Etanal i propanon",
              "Butan-2-ol i propanon",
            ],
            correctIndex: 0,
            explanation:
              "Pentan-2-on zawiera grupę metylokarbonylową CH₃−CO− i daje żółty osad CHI₃, natomiast symetryczny pentan-3-on (CH₃CH₂−CO−CH₂CH₃) nie ma tego fragmentu i nie daje jodoformu. W pozostałych parach albo żaden związek (propanal/metylopropanal), albo oba dają wynik pozytywny.",
          },
          {
            id: "chem-m9-l3-open",
            type: "open-rubric",
            operationalVerb: "Zapisz i opisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz w formie jonowej skróconej równanie reakcji propanalu w próbie Trommera (w środowisku zasadowym, podczas ogrzewania) oraz podaj dwie obserwacje towarzyszące tej reakcji.",
            modelAnswer:
              "Równanie: $\\ce{CH3CH2CHO + 2 Cu(OH)2 + OH- ->[T] CH3CH2COO- + Cu2O v + 3 H2O}$. Obserwacje: <strong>niebieski galaretowaty osad wodorotlenku miedzi(II) zanika</strong> i w probówce wytrąca się <strong>ceglastoczerwony osad tlenku miedzi(I) ($\\ce{Cu2O}$)</strong>.",
            rubricChecklist: [
              "poprawnie zbilansowano równanie z jonem OH⁻ po stronie substratów i anionem propanianowym CH₃CH₂COO⁻ po stronie produktów",
              "wskazano zanik/rozpuszczenie niebieskiego osadu Cu(OH)₂",
              "wskazano wytrącenie ceglastoczerwonego osadu Cu₂O",
            ],
          },
          {
            id: "chem-m9-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Zapisz i nazwij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz równanie reakcji etanalu z cyjanowodorem (HCN) oraz podaj pełne równanie hydrolizy kwasowej otrzymanego produktu (w obecności H₂O i H⁺) z utworzeniem odpowiedniego hydroksykwasu.",
            modelAnswer:
              "Etap 1 (addycja $A_N$): $\\ce{CH3CHO + HCN -> CH3CH(OH)CN}$ (cyjanohydryna etanalu / 2-hydroksypropanonitryl). Etap 2 (hydroliza grupy nitrylowej): $\\ce{CH3CH(OH)CN + 2 H2O + H+ -> CH3CH(OH)COOH + NH4+}$. Otrzymanym produktem jest <strong>kwas 2-hydroksypropanowy (kwas mlekowy)</strong>.",
            rubricChecklist: [
              "zapisano poprawne równanie addycji HCN do etanalu z utworzeniem cyjanohydryny",
              "zapisano zbilansowane równanie hydrolizy grupy −CN do −COOH z utworzeniem jonu NH₄⁺",
              "poprawnie nazwano końcowy hydroksykwas (kwas mlekowy / kwas 2-hydroksypropanowy)",
            ],
          },
          {
            id: "chem-m9-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Masz dwie nieoznakowane probówki zawierające wodne roztwory: kwasu mrówkowego (HCOOH) oraz metanalu (HCHO). Wyjaśnij, dlaczego nie można ich odróżnić próbą Tollensa, a następnie zaprojektuj doświadczenie z użyciem jednego odczynnika pozwalające je rozróżnić.",
            modelAnswer:
              "Oba związki dają pozytywną próbę Tollensa (lustro srebrowe), ponieważ zarówno metanal, jak i kwas mrówkowy zawierają w cząsteczce <strong>ugrupowanie $\\ce{-CHO}$ o właściwościach redukujących</strong>. Odczynnik różnicujący: <strong>wodny roztwór wodorowęglanu sodu $\\ce{NaHCO3}$</strong>. Obserwacje: w probówce z kwasem mrówkowym <strong>wydzielają się pęcherzyki bezbarwnego gazu ($\\ce{CO2}$), natomiast w probówce z metanalem brak zmian</strong>.",
            rubricChecklist: [
              "wyjaśniono pozytywną próbę Tollensa dla obu związków obecnością ugrupowania −CHO",
              "wskazano NaHCO₃(aq) (lub inny odpowiedni wskaźnik pH / Na₂CO₃) jako odczynnik rozróżniający",
              "opisano wydzielanie gazu dla HCOOH oraz brak zmian w probówce kontrolnej z HCHO",
            ],
          },
        ],
        audioSummaryScript:
          "Aldehydy i ketony łączy grupa karbonylowa, ale różni obecność atomu wodoru przy węglu karbonylowym w aldehydach. Dlatego aldehydy łatwo utleniają się na gorąco w próbie Tollensa do lustra srebrowego oraz w próbie Trommera do ceglastoczerwonego osadu tlenku miedzi jeden. Pamiętaj o ważnym szczególe w równaniach: obie próby biegną w roztworze zasadowym, więc produktem jest anion karboksylanowy, a nie wolny kwas. Podczas redukcji wodorem aldehyd daje alkohol pierwszorzędowy, a keton drugorzędowy. Jeśli chcesz odróżnić keton metylowy od innego ketonu, zastosuj próbę jodoformową z jodem w zasadzie, dającą żółty osad.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2022 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2022-maj-f2015",
            taskHint:
              "Próba Trommera/Tollensa, odróżnianie izomerów karbonylowych",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2018 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2018-maj-f2015",
            taskHint: "Redukcja aldehydów i ketonów oraz bilans prób redukcyjnych",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m9-l4",
        title:
          "Kwasy karboksylowe (moc — efekt indukcyjny), estry (estryfikacja Fischera, hydroliza), tłuszcze, mydła i hydroksykwasy (aspiryna)",
        estimatedMinutes: 21,
        examWeightLabel: "Klasyk CKE • 4–6 pkt",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem4-czesc-1-estry-estryfikacja-fischera-izotop-18o-i-hydroliza-kwasowa-oraz-zasadowa",
        relatedChapter: {
          label:
            "Estry: estryfikacja Fischera, izotop ¹⁸O i hydroliza kwasowa oraz zasadowa",
          href: "/theory/chemia/chem4-czesc-1-estry-estryfikacja-fischera-izotop-18o-i-hydroliza-kwasowa-oraz-zasadowa",
        },
        summary:
          "Efekt indukcyjny (−I fluorowców vs +I alkilów) na Ka kwasów karboksylowych, estryfikacja Fischera z dowodem izotopowym ¹⁸O i przesuwaniem równowagi, hydroliza kwasowa vs nieodwracalne zmydlanie, liczba jodowa i utwardzanie tłuszczów, mydła w wodzie twardej oraz synteza aspiryny.",
        coreExplanation: [
          "<strong>Moc kwasów karboksylowych</strong> ($K_a \\approx 10^{-5}$) przewyższa moc kwasu węglowego, dlatego wypierają one $\\ce{CO2}$ z $\\ce{NaHCO3}$ i $\\ce{Na2CO3}$. O wartości $K_a$ decyduje <strong>efekt indukcyjny</strong> podstawników przy łańcuchu węglowym: elektroujemne podstawniki elektronoakceptorowe (efekt <strong>$-I$</strong>, np. $\\ce{-F}$, $\\ce{-Cl}$, $\\ce{-Br}$) przyciągają elektrony wzdłuż wiązań $\\sigma$, polaryzują wiązanie $\\ce{O-H}$ i rozpraszają ładunek ujemny anionu karboksylanowego $\\ce{RCOO-}$, <strong>zwiększając moc kwasu</strong>. Wpływ $-I$ rośnie wraz z elektroujemnością ($\\ce{F > Cl > Br}$), liczbą podstawników ($\\ce{CCl3COOH > CHCl2COOH > CH2ClCOOH > CH3COOH}$) oraz bliskością grupy $\\ce{-COOH}$ (kwas 2-chlorobutanowy jest wyraźnie mocniejszy od 4-chlorobutanowego). Grupy alkilowe mają słaby efekt $+I$, więc obniżają moc ($\\ce{HCOOH > CH3COOH > CH3CH2COOH}$).",
          "<strong>Estryfikacja Fischera</strong> kwasu karboksylowego z alkoholem wobec katalizatora kwasowego (stężony $\\ce{H2SO4}$) jest reakcją odwracalną o małej entalpii ($\\Delta H \\approx 0$), która ustala stan równowagi. Badania ze znakowaniem izotopowym <strong>$\\ce{^{18}O}$</strong> wykazały, że w trakcie reakcji pęka wiązanie między węglem acylowym a tlenem kwasu: <strong>grupa $\\ce{-OH}$ w powstającej cząsteczce wody pochodzi z kwasu karboksylowego</strong>, a znakowany tlen $\\ce{^{18}O}$ z alkoholu ($\\ce{R'-^{18}OH}$) zostaje włączony do cząsteczki estru ($\\ce{R-CO-^{18}OR'}$). Aby przesunąć równowagę w prawo (reguła przekory), stosuje się duży nadmiar jednego z substratów (zwykle tańszego alkoholu) albo usuwa wodę lub lotny ester z układu. Odpowiednio <strong>hydroliza kwasowa</strong> estru jest procesem odwracalnym, natomiast <strong>hydroliza zasadowa (zmydlanie)</strong> z $\\ce{NaOH}$ lub $\\ce{KOH}$ przebiega praktycznie nieodwracalnie do końca, bo powstający kwas jest stale usuwany ze stanu równowagi w postaci trwałego anionu $\\ce{RCOO-}$. $$[Estryfikacja z izotopem ¹⁸O oraz nieodwracalna hydroliza zasadowa | Równowaga vs zmydlanie]\\ce{R-COOH + H-^{18}O-R' <=> [\\ce{H2SO4}] R-CO-^{18}OR' + H2O} \\qquad \\ce{R-COOR' + OH- ->[T] R-COO- + R'-OH}$$",
          "<strong>Tłuszcze</strong> to triestry glicerolu (propano-1,2,3-triolu) i wyższych kwasów karboksylowych: tłuszcze stałe zawierają głównie reszty nasycone (kwas palmitynowy $\\ce{C15H31COOH}$, stearynowy $\\ce{C17H35COOH}$), a ciekłe oleje roślinne — nienasycone (kwas oleinowy $\\ce{C17H33COOH}$ o konfiguracji <em>cis</em>, linolowy, linolenowy). Stopień nienasycenia tłuszczu wyraża <strong>liczba jodowa</strong> (liczba gramów $\\ce{I2}$ przyłączona do $100\\text{ g}$ tłuszczu); oleje odbarwiają $\\ce{Br2(aq)}$ i w obecności katalizatora niklowego poddaje się je katalitycznemu uwodornieniu (<strong>utwardzanie tłuszczów</strong> do margaryn). Zmydlanie tłuszczu wodorotlenkiem sodu daje glicerol i <strong>mydła sodowe</strong> ($\\ce{RCOONa}$), których roztwory mają odczyn zasadowy (hydroliza $\\ce{RCOO- + H2O <=> RCOOH + OH-}$), a w wodzie twardej reagują z jonami $\\ce{Ca^2+}$ oraz $\\ce{Mg^2+}$, strącając szary, nierozpuszczalny osad mydeł wapniowo-magnezowych ($\\ce{2 C17H35COO- + Ca^2+ -> (C17H35COO)2Ca v}$).",
          "Wśród <strong>hydroksykwasów</strong> egzamin CKE szczególnie często bada dwufunkcyjność <strong>kwasu mlekowego</strong> (kwasu 2-hydroksypropanowego — chiralny, występuje w konfiguracjach D i L, może tworzyć cykliczny laktyd lub polilaktyd) oraz <strong>kwasu salicylowego</strong> (kwasu 2-hydroksybenzoesowego). Ponieważ kwas salicylowy ma jednocześnie grupę karboksylową $\\ce{-COOH}$ i fenolową grupę $\\ce{-OH}$, może reagować dwojako: w estryfikacji grupy fenolowej z bezwodnikiem octowym powstaje <strong>kwas acetylosalicylowy (aspiryna)</strong> — związek ten nadal pieni się z $\\ce{NaHCO3}$, ale <strong>nie daje już fioletowego zabarwienia z $\\ce{FeCl3}$</strong>; natomiast estryfikacja grupy karboksylowej metanolem daje salicylan metylu, który zachowuje wolny fenolowy $\\ce{-OH}$ i barwi $\\ce{FeCl3}$ na fioletowo. $$[Synteza aspiryny z kwasu salicylowego | Estryfikacja fenolowej grupy −OH]\\ce{HO-C6H4-COOH + (CH3CO)2O ->[\\ce{H+}] CH3COO-C6H4-COOH + CH3COOH}$$",
        ],
        comparisonMatrix: {
          title: "Zestawienie reakcji estrów, tłuszczów, mydeł i pochodnych kwasu salicylowego",
          headers: [
            "Proces lub układ",
            "Warunki i odczynniki",
            "Odwracalność / mechanizm",
            "Produkty i obserwacje CKE",
          ],
          rows: [
            [
              "Hydroliza kwasowa estru",
              "H₂O, kat. H⁺ (np. H₂SO₄ rozc.), T",
              "Reakcja odwracalna (równowaga)",
              "Kwas karboksylowy RCOOH + alkohol R'OH",
            ],
            [
              "Hydroliza zasadowa (zmydlanie)",
              "Wodny roztwór NaOH lub KOH, T",
              "Praktycznie nieodwracalna",
              "Anion karboksylanowy RCOO⁻ + alkohol R'OH (lub glicerol z tłuszczu)",
            ],
            [
              "Utwardzanie tłuszczu ciekłego",
              "H₂ (gaz), katalizator Ni, podwyższone p, T",
              "Addycja H₂ do wiązań C=C",
              "Przejście oleju w stały tłuszcz nasycony (spadek liczby jodowej)",
            ],
            [
              "Mydło sodowe w wodzie twardej",
              "Woda zawierająca jony Ca²⁺ i Mg²⁺",
              "Strącanie trudno rozpuszczalnej soli",
              "Biały/szary kłaczkowaty osad (RCOO)₂Ca ↓ / (RCOO)₂Mg ↓; brak piany",
            ],
            [
              "Kwas salicylowy vs aspiryna",
              "Roztwór FeCl₃(aq) i NaHCO₃(aq)",
              "Kompleksowanie Fe³⁺ przez fenolowy −OH",
              "Oba pienią się z NaHCO₃; tylko kwas salicylowy daje fiolet z FeCl₃",
            ],
          ],
          caption:
            "Reakcja z NaHCO₃ testuje obecność grupy −COOH, a próba z FeCl₃ wykrywa wolną fenolową grupę −OH.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Odróżnianie kwasu salicylowego od kwasu acetylosalicylowego (aspiryny)",
          scenario:
            "Do dwóch probówek wsypano po niewielkiej ilości białych kryształów: kwasu salicylowego (1) i aspiryny (2), rozpuszczono je w wodzie/etanolu, a następnie do obu probówek wkroplono wodny roztwór chlorku żelaza(III) FeCl₃.",
          researchProblem:
            "Wykazanie obecności lub zablokowania fenolowej grupy hydroksylowej w kwasie salicylowym i kwasie acetylosalicylowym za pomocą reakcji z chlorkiem żelaza(III).",
          hypothesis:
            "Kwas salicylowy zawierający wolną fenolową grupę hydroksylową tworzy z jonami żelaza(III) fioletowy kompleks, natomiast w kwasie acetylosalicylowym grupa ta jest zestryfikowana i nie daje fioletowego zabarwienia.",
          independentVariable:
            "Obecność wolnej fenolowej grupy −OH (kwas salicylowy) vs zestryfikowanej grupy −OCOCH₃ (aspiryna).",
          dependentVariable:
            "Pojawienie się intensywnego fioletowego zabarwienia po dodaniu roztworu FeCl₃.",
          controlSetup:
            "Równoległa próba z FeCl₃(aq) w rozpuszczalniku bez badanych substancji oraz próba z aspiryną (brak fioletu mimo obecności pierścienia benzenowego i grupy −COOH).",
          expectedConclusion:
            "Obserwacje: w probówce 1 pojawia się intensywne fioletowe zabarwienie, natomiast w probówce 2 brak fioletowego zabarwienia (roztwór zachowuje żółtą barwę FeCl₃). Wniosek: aspiryna nie zawiera wolnej fenolowej grupy −OH.",
        },
        workedExamples: [
          {
            title:
              "Przykład 1: Obliczanie wydajności estryfikacji ze stałej równowagi Kc",
            taskPrompt:
              "W temperaturze $T$ stała równowagi reakcji estryfikacji kwasu octowego etanolem wynosi $K_c = 4{,}0$. Do reaktora wprowadzono $1{,}0\\text{ mol}$ kwasu octowego i $2{,}0\\text{ mol}$ etanolu. Oblicz wydajność estryfikacji w stanie równowagi względem substratu w niedomiarze.",
            givenAndEquation:
              "$n_0(\\ce{CH3COOH}) = 1{,}0\\text{ mol}$, $n_0(\\ce{C2H5OH}) = 2{,}0\\text{ mol}$, $K_c = 4{,}0$. $\\ce{CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O}$",
            steps: [
              "Ponieważ w równaniu reakcji po obu stronach występuje jednakowa liczba moli składników ($2\\text{ mole} \\to 2\\text{ mole}$), objętość $V$ w wyrażeniu na $K_c$ skraca się: $K_c = \\frac{n_{\\text{ester}} \\cdot n_{\\text{H2O}}}{n_{\\text{kwas}} \\cdot n_{\\text{alk}}}$.",
              "Niech przereaguje $x\\text{ moli}$ kwasu octowego. W stanie równowagi mamy: $n_{\\text{ester}} = x$, $n_{\\text{H2O}} = x$, $n_{\\text{kwas}} = 1 - x$, $n_{\\text{alk}} = 2 - x$.",
              "Podstawiamy do równania: $\\frac{x^2}{(1 - x)(2 - x)} = 4 \\implies x^2 = 4(2 - 3x + x^2) \\implies 3x^2 - 12x + 8 = 0$. Rozwiązanie mniejsze od $1$: $x = \\frac{12 - \\sqrt{144 - 96}}{6} = \\frac{12 - 6{,}928}{6} \\approx 0{,}845\\text{ mol}$.",
            ],
            finalAnswer:
              "Wydajność estryfikacji (stopień przereagowania kwasu octowego) wzrosła dzięki nadmiarowi etanolu do <strong>$84{,}5\\%$</strong> (w stosunku stechiometrycznym $1:1$ wynosiłaby $66{,}7\\%$).",
          },
          {
            title:
              "Przykład 2: Utwardzanie i zmydlanie ciekłego tłuszczu roślinnego (trioleinianu glicerolu)",
            taskPrompt:
              "Próbkę czystego trioleinianu glicerolu ($M = 884\\text{ g/mol}$, wzór $\\ce{C57H104O6}$) o masie $44{,}2\\text{ g}$ poddano całkowitemu zmydleniu na gorąco za pomocą $\\ce{NaOH_{(aq)}}$. Oblicz minimalną liczbę moli $\\ce{NaOH}$ zużytego w reakcji oraz masę wodoru potrzebną do całkowitego utwardzenia takiej samej próbki tego tłuszczu.",
            givenAndEquation:
              "$n(\\text{trioleina}) = \\frac{44{,}2\\text{ g}}{884\\text{ g/mol}} = 0{,}050\\text{ mol}$; każda z 3 reszt kwasu oleinowego ($\\ce{C17H33COOH}$) zawiera jedno wiązanie podwójne $\\ce{C=C}$ i jedną grupę estrową.",
            steps: [
              "Zmydlenie $1\\text{ mola}$ triestru glicerolu wymaga $3\\text{ moli}\\,\\ce{NaOH}$, zatem $n(\\ce{NaOH}) = 3 \\cdot 0{,}050 = 0{,}15\\text{ mol}$.",
              "W jednej cząsteczce trioleinianu znajdują się trzy wiązania $\\ce{C=C}$, więc całkowite uwodornienie $1\\text{ mola}$ tłuszczu pochłania $3\\text{ mole}\\,\\ce{H2}$.",
              "Liczba moli i masa wodoru: $n(\\ce{H2}) = 3 \\cdot 0{,}050 = 0{,}15\\text{ mol}$, czyli $m(\\ce{H2}) = 0{,}15 \\cdot 2{,}0 = 0{,}30\\text{ g}$.",
            ],
            finalAnswer:
              "Do zmydlenia potrzeba <strong>$0{,}15\\text{ mol}\\,\\ce{NaOH}$</strong>, a do całkowitego utwardzenia <strong>$0{,}30\\text{ g}\\,\\ce{H2}$</strong>.",
          },
        ],
        keyTakeaways: [
          "Moc kwasów rośnie po wprowadzeniu podstawników $-I$ ($\\ce{F, Cl, Br}$) blisko grupy $\\ce{-COOH}$ i maleje wraz z efektem $+I$ grup alkilowych.",
          "W estryfikacji Fischera grupa $\\ce{-OH}$ pochodzi z kwasu karboksylowego, a atom $\\ce{H}$ z grupy hydroksylowej alkoholu (dowód izotopowy z $\\ce{^{18}O}$).",
          "Hydroliza zasadowa estrów (zmydlanie) jest praktycznie nieodwracalna, w przeciwieństwie do odwracalnej hydrolizy kwasowej.",
          "Mydła sodowe mają odczyn zasadowy i w wodzie twardej strącają nierozpuszczalne osady z jonami $\\ce{Ca^2+}$ i $\\ce{Mg^2+}$.",
          "Kwas salicylowy ma fenolową grupę $\\ce{-OH}$ (reaguje z $\\ce{FeCl3}$); po estryfikacji do aspiryny traci fenolowy $\\ce{-OH}$ i nie daje fioletu z $\\ce{FeCl3}$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W estryfikacji kwasu octowego etanolem znakowanym ¹⁸O izotop ¹⁸O trafia do powstającej wody (H₂¹⁸O).",
            correctAnswer:
              "W estryfikacji Fischera tlen $^{18}\\text{O}$ z alkoholu pozostaje w <strong>cząsteczce estru</strong> ($\\ce{CH3CO^{18}OC2H5}$), a do wody przechodzi grupa $\\ce{-OH}$ z <strong>kwasu karboksylowego</strong>.",
            examinerReason:
              "Błędne założenie, że alkohol oddaje grupę −OH, a kwas sam proton H⁺ (analogia do reakcji nieorganicznej kwas + wodorotlenek).",
          },
          {
            wrongAnswer:
              "Kwas acetylosalicylowy (aspiryna) barwi roztwór FeCl₃ na fioletowo, ponieważ zawiera pierścień benzenowy i grupę estrową.",
            correctAnswer:
              "Fioletowe zabarwienie z $\\ce{FeCl3}$ daje <strong>wolna fenolowa grupa $\\ce{-OH}$</strong> obecna w kwasie salicylowym; w aspirynie jest ona zablokowana w postaci ugrupowania estrowego <strong>$\\ce{-OCOCH3}$</strong>, więc próba z $\\ce{FeCl3}$ jest negatywna.",
            examinerReason:
              "Mylenie reakcji charakterystycznej dla fenoli z obecnością samego pierścienia benzenowego w aspirynie.",
          },
          {
            wrongAnswer:
              "Kwas 4-chlorobutanowy jest mocniejszym kwasem niż kwas 2-chlorobutanowy, ponieważ atom chloru leży dalej od grupy −COOH i nie przeszkadza sterycznie.",
            correctAnswer:
              "Efekt indukcyjny $-I$ słabnie gwałtownie wraz z liczbą wiązań $\\sigma$ dzielących podstawnik od grupy $\\ce{-COOH}$, dlatego <strong>kwas 2-chlorobutanowy</strong> jest znacznie mocniejszy niż kwas 4-chlorobutanowy.",
            examinerReason:
              "Odwrócenie zależności efektu indukcyjnego od odległości podstawnika elektroujemnego od centrum kwasowego.",
          },
          {
            wrongAnswer:
              "Roztwór mydła sodowego (stearynianu sodu) w wodzie destylowanej ma odczyn obojętny, a w twardej wodzie mydło rozpuszcza się lepiej.",
            correctAnswer:
              "Stearynian sodu ulega hydrolizie anionowej dając <strong>odczyn zasadowy</strong> ($\\text{pH} \\gt 7$), a z jonami $\\ce{Ca^2+}$ i $\\ce{Mg^2+}$ w wodzie twardej strąca <strong>nierozpuszczalny osad mydeł wapniowych i magnezowych</strong>.",
            examinerReason:
              "Pominięcie hydrolizy soli słabego kwasu wyższego i mocnej zasady oraz reakcji strąceniowej w wodzie twardej.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m9-l4-tf",
            type: "tf",
            statement:
              "Wodne roztwory kwasów o jednakowym stężeniu molowym ustawione według rosnącego pH tworzą szereg: CCl₃COOH < CH₂ClCOOH < CH₃COOH.",
            isTrue: true,
            explanation:
              "Prawda — im więcej atomów chloru (−I), tym mocniejszy kwas (większe Ka, większe [H⁺] i niższe pH). Zatem kwas trichlorooctowy ma najniższe pH, a octowy najwyższe.",
          },
          {
            id: "chem-m9-l4-tf-2",
            type: "tf",
            statement:
              "Salicylan metylu (ester kwasu salicylowego i metanolu) daje fioletowe zabarwienie w reakcji z wodnym roztworem FeCl₃.",
            isTrue: true,
            explanation:
              "Prawda — w salicylanie metylu zestryfikowana została grupa karboksylowa (−COOCH₃), natomiast fenolowa grupa −OH pozostała wolna, dlatego związek nadal reaguje z FeCl₃ jak fenol.",
          },
          {
            id: "chem-m9-l4-mcq",
            type: "mcq",
            question:
              "Które równanie poprawnie przedstawia hydrolizę zasadową propanianu metylu na gorąco w nadmiarze NaOH(aq)?",
            options: [
              "CH₃CH₂COOCH₃ + NaOH → CH₃CH₂COONa + CH₃OH",
              "CH₃CH₂COOCH₃ + NaOH → CH₃CH₂COOH + CH₃ONa",
              "CH₃CH₂COOCH₃ + H₂O → CH₃CH₂COOH + CH₃OH",
              "CH₃CH₂COOCH₃ + 2 NaOH → CH₃CH₂CH₂ONa + Na₂CO₃",
            ],
            correctIndex: 0,
            explanation:
              "W hydrolizie zasadowej estru powstaje sól sodowa kwasu karboksylowego (propanian sodu) oraz odpowiedni alkohol (metanol). Metanolan sodu nie może istnieć w roztworze wodnym.",
          },
          {
            id: "chem-m9-l4-open",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zaprojektuj doświadczenie odróżniające wodny roztwór kwasu mrówkowego (HCOOH) od wodnego roztworu kwasu octowego (CH₃COOH). Podaj odczynnik, warunki i obserwacje w obu probówkach oraz wyjaśnij przyczynę różnicy.",
            modelAnswer:
              "Należy dodać do obu probówek amoniakalny roztwór tlenku srebra(I) $\\ce{[Ag(NH3)2]+}$ (próba Tollensa) i ogrzać (lub świeży $\\ce{Cu(OH)2}$ i ogrzać). W probówce z kwasem mrówkowym pojawia się <strong>srebrne lustro</strong> (lub ceglastoczerwony osad $\\ce{Cu2O}$), natomiast w probówce z kwasem octowym <strong>nie ma zmian</strong>. Kwas mrówkowy jako jedyny kwas monokarboksylowy zawiera w swojej budowie <strong>ugrupowanie $\\ce{-CHO}$ o właściwościach redukujących</strong>.",
            rubricChecklist: [
              "wskazano odczynnik Tollensa lub Trommera wraz z warunkiem ogrzewania (ewentualnie zakwaszony KMnO₄)",
              "opisano pozytywną obserwację dla HCOOH oraz brak reakcji dla CH₃COOH",
              "wskazano obecność ugrupowania aldehydowego −CHO w cząsteczce HCOOH jako przyczynę właściwości redukujących",
            ],
          },
          {
            id: "chem-m9-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, odwołując się do położenia równowagi chemicznej, dlaczego hydroliza zasadowa octanu etylu (z NaOH) przebiega znacznie wydajniej niż jego hydroliza kwasowa (w obecności H₂SO₄).",
            modelAnswer:
              "Hydroliza kwasowa estru jest reakcją odwracalną, ponieważ oba produkty (kwas octowy i etanol) mogą ponownie ulegać estryfikacji, ustalając równowagę. W <strong>hydrolizie zasadowej</strong> powstający kwas octowy reaguje natychmiast i praktycznie nieodwracalnie z jonami $\\ce{OH-}$, tworząc <strong>trwały anion octanowy $\\ce{CH3COO-}$</strong>, który nie ulega już estryfikacji z alkoholem — ciągłe usuwanie kwasu ze strefy reakcji <strong>przesuwa równowagę w prawo aż do całkowitego przereagowania estru</strong>.",
            rubricChecklist: [
              "wskazano odwracalność hydrolizy kwasowej (ponowna estryfikacja produktów)",
              "opisano nieodwracalne wiązanie produktu kwasowego przez OH⁻ w trwałą sól/anion karboksylanowy RCOO⁻",
              "powiązano usunięcie produktu z przesunięciem równowagi w prawo zgodnie z regułą Le Chateliera",
            ],
          },
          {
            id: "chem-m9-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Zapisz i opisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij spadek zdolności pieniącej mydła sodowego (np. palmitynianu sodu C₁₅H₃₁COONa) po dodaniu go do wody twardej zawierającej jony Ca²⁺ oraz napisz w formie jonowej skróconej równanie zachodzącej reakcji.",
            modelAnswer:
              "Jony $\\ce{Ca^2+}$ obecne w wodzie twardej reagują z anionami palmitynianowymi mydła, wytrącając <strong>trudno rozpuszczalny osad palmitynianu wapnia</strong>, przez co jony $\\ce{C15H31COO-}$ znikają z roztworu i tracą zdolność obniżania napięcia powierzchniowego oraz emulgowania tłuszczu. Równanie jonowe skrócone: $\\ce{2 C15H31COO- + Ca^2+ -> (C15H31COO)2Ca v}$.",
            rubricChecklist: [
              "wskazano wytrącenie trudno rozpuszczalnej soli wapniowej wyższego kwasu karboksylowego",
              "powiązano ubytek wolnych anionów RCOO⁻ ze spadkiem zdolności myjących/pieniących",
              "zapisano poprawne równanie jonowe skrócone z współczynnikiem 2 przy anionie palmitynianowym",
            ],
          },
        ],
        audioSummaryScript:
          "Moc kwasów karboksylowych zależy od efektu indukcyjnego. Podstawniki przyciągające elektrony, takie jak chlor czy fluor, stabilizują anion i zwiększają moc kwasu, natomiast grupy alkilowe ją obniżają. Wyjątkowy jest kwas mrówkowy, bo zawiera fragment aldehydowy i jako jedyny daje pozytywne próby Tollensa i Trommera. W estryfikacji Fischera kwas oddaje grupę hydroksylową, a alkohol wodór, co udowodniono izotopem tlenu osiemnaście. Hydroliza zasadowa estrów, czyli zmydlanie, jest nieodwracalna i daje mydła z tłuszczów. Pamiętaj też o hydroksykwasach: z kwasu salicylowego powstaje aspiryna, która nie reaguje już z chlorkiem żelaza trzy.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Moc kwasów karboksylowych, estryfikacja i hydroliza zasadowa",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2020 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2020-maj-f2015",
            taskHint: "Tłuszcze, mydła i synteza kwasu acetylosalicylowego",
          },
        ],
      }),
    ],
  },
  {
    id: "chem-mod-10",
    title: "Moduł 10: Związki Azotowe, Białka, Cukry, Polimery i Próby CKE",
    isFreePreview: false,
    lessons: [
      makeChemLesson({
        id: "chem-m10-l1",
        title:
          "Aminy alifatyczne i aromatyczne (anilina — zasadowość, HNO₂), amidy i mocznik",
        estimatedMinutes: 19,
        examWeightLabel: "Pewniak CKE • 3–4 pkt",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem4-czesc-3-aminy-zasadowosc-rzadowosc-i-sole-alkiloamoniowe",
        relatedChapter: {
          label: "Aminy: zasadowość, rzędowość i sole alkiloamoniowe",
          href: "/theory/chemia/chem4-czesc-3-aminy-zasadowosc-rzadowosc-i-sole-alkiloamoniowe",
        },
        summary:
          "Rzędowość amin vs alkoholi, szereg zasadowości Kb w wodzie (2° > 1° > NH₃ > anilina), sole alkiloamoniowe i wypieranie aminy zasadą, reakcje z HNO₂ (N₂↑ vs sole diazoniowe), obojętność amidów oraz synteza i hydroliza mocznika.",
        coreExplanation: [
          "Rzędowość amin określa liczba podstawników węglowodorowych połączonych bezpośrednio z <strong>atomem azotu</strong> ($\\ce{R-NH2}$ to amina I-rzędowa, $\\ce{R2NH}$ — II-rzędowa, $\\ce{R3N}$ — III-rzędowa). Dzięki wolnej parze elektronowej azotu aminy działają jak zasady Brønsteda: w wodzie przyjmują proton ($\\ce{R-NH2 + H2O <=> R-NH3+ + OH-}$), dając odczyn zasadowy, a z mocnymi kwasami tworzą bezwonne, dobrze rozpuszczalne w wodzie <strong>sole alkiloamoniowe</strong> (np. $\\ce{CH3NH3+Cl-}$), z których mocniejsza zasada ($\\ce{NaOH}$) z powrotem uwalnia wolną aminę ($\\ce{CH3NH3+ + OH- -> CH3NH2 ^ + H2O}$). W roztworze wodnym wartość stałej zasadowości $K_b$ zmienia się w szeregu <strong>$2^\\circ \\gt 1^\\circ \\gt \\ce{NH3} \\gt \\text{anilina}$</strong> (np. $\\ce{(CH3)2NH > CH3NH2 > NH3 > C6H5NH2}$): grupy alkilowe wywierają efekt indukcyjny $+I$ zwiększający gęstość elektronową na azocie i stabilizujący kation alkiloamoniowy (aminy $3^\\circ$ są w wodzie nieco słabsze od $2^\\circ$ przez słabszą hydratację kationu $\\ce{R3NH+}$).",
          "Przeciwnie zachowuje się <strong>anilina ($\\ce{C6H5NH2}$)</strong>: wolna para elektronowa atomu azotu ulega <strong>delokalizacji (sprzężeniu $+M$)</strong> w układ elektronów $\\pi$ pierścienia benzenowego, przez co jej dostępność do przyłączenia protonu drastycznie spada. Dlatego anilina jest bardzo słabą zasadą ($K_b \\approx 4{,}3 \\cdot 10^{-10}$, słabszą od $\\ce{NH3}$) — słabo rozpuszcza się w wodzie i <strong>nie barwi fenoloftaleiny na malinowo</strong>, jednak w mocnym kwasie $\\ce{HCl}$ roztwarza się całkowicie z utworzeniem soli jonowej ($\\ce{C6H5NH3+Cl-}$), z której dodatek $\\ce{NaOH}$ ponownie strąca kropelki nierozpuszczalnej, oleistej aniliny. Ponadto sprzężenie z pierścieniem silnie aktywuje pozycje <em>orto</em> i <em>para</em> na substytucję elektrofilową: anilina z wodą bromową bez katalizatora daje biały osad 2,4,6-tribromoaniliny. $$[Zasadowość aniliny vs aminy alifatycznej i reakcja soli aniliniowej z NaOH | Równowaga Brønsteda]\\ce{C6H5NH2 + HCl(aq) -> C6H5NH3+Cl-(aq)} \\qquad \\ce{C6H5NH3+ + OH- -> C6H5NH2 v + H2O}$$",
          "Reakcja z kwasem azotowym(III) ($\\ce{HNO2}$, wytwarzanym <em>in situ</em> z $\\ce{NaNO2 + HCl}$) jednoznacznie odróżnia aminy I-rzędowe alifatyczne od aromatycznych. <strong>Amina I-rzędowa alifatyczna</strong> reaguje z wydzieleniem pęcherzyków bezbarwnego gazu <strong>$\\ce{N2}$</strong> nawet na zimno i przechodzi w odpowiedni alkohol, podczas gdy <strong>anilina w temperaturze $0\\text{–}5\\text{ }^\\circ\\text{C}$</strong> tworzy stosunkowo trwałą <strong>sól diazoniową ($\\ce{[C6H5N2]+Cl-}$)</strong> bez wydzielania gazu (dopiero po ogrzaniu powyżej $5\\text{ }^\\circ\\text{C}$ sól rozkłada się z wydzieleniem $\\ce{N2}$ do fenolu). Aminy II-rzędowe dają z $\\ce{HNO2}$ żółte, oleiste $N$-nitrozoaminy. $$[Amina I° alifatyczna vs anilina z kwasem azotowym(III) | Różnica obserwacji w 0–5 °C]\\ce{R-NH2 + HNO2 -> R-OH + N2 ^ + H2O} \\qquad \\ce{C6H5NH2 + HNO2 + HCl ->[0\\text{–}5\\,^\\circ\\text{C}] [C6H5N2]+Cl- + 2 H2O}$$",
          "W <strong>amidach ($\\ce{R-CONH2}$)</strong> wolna para elektronowa atomu azotu jest silnie sprzężona z elektroujemną grupą karbonylową $\\ce{C=O}$, co całkowicie znosi właściwości zasadowe — amidy mają odczyn <strong>obojętny</strong> i nie tworzą trwałych soli z rozcieńczonymi kwasami. Na gorąco ulegają hydrolizie: w kwasie do kwasu karboksylowego i jonu $\\ce{NH4+}$, a w zasadzie do anionu karboksylanowego i gazowego amoniaku $\\ce{NH3 ^}$ (niebieszczenie zwilżonego papierka uniwersalnego). Najważniejszym amidem maturalnym jest <strong>mocznik ($\\ce{CO(NH2)2}$)</strong> — diamid kwasu węglowego otrzymywany z $\\ce{CO2}$ i $\\ce{NH3}$ pod wysokim ciśnieniem i temperaturą: nie wykazuje zasadowości w wodzie, z $\\ce{HNO2}$ uwalnia mieszaninę gazów $\\ce{N2}$ i $\\ce{CO2}$, hydrolizuje do węglanu amonu, a podczas ogrzewania powyżej temperatury topnienia kondensuje z wydzieleniem $\\ce{NH3}$ do <strong>biuretu</strong> dającego fiolet z $\\ce{Cu(OH)2}$.",
        ],
        comparisonMatrix: {
          title: "Porównanie właściwości amin alifatycznych, aniliny, amidów i mocznika",
          headers: [
            "Związek azotowy",
            "Zasadowość ($K_b$ i odczyn w $\\ce{H2O}$)",
            "Reakcja z HCl(aq) i z NaOH(aq) na gorąco",
            "Reakcja z HNO₂ (NaNO₂ + HCl, 0–5 °C)",
          ],
          rows: [
            [
              "Dimetyloamina (CH₃)₂NH (II°)",
              "Najwyższa w szeregu ($K_b \\approx 5{,}4 \\cdot 10^{-4}$); pH > 7",
              "Roztwarza się w HCl; nie hydrolizuje w NaOH",
              "Brak N₂ ↑; tworzy żółtą N-nitrozoaminę",
            ],
            [
              "Metyloamina CH₃NH₂ (I°)",
              "Silniejsza od NH₃ ($K_b \\approx 4{,}4 \\cdot 10^{-4}$); pH > 7",
              "Tworzy rozpuszczalny chlorek metyloamoniowy",
              "Natychmiastowe wydzielanie N₂ ↑ + powstaje metanol",
            ],
            [
              "Anilina C₆H₅NH₂ (I° arom.)",
              "Bardzo słaba ($K_b \\approx 4{,}3 \\cdot 10^{-10}$); nie barwi fenoloftaleiny",
              "Roztwarza się w HCl do C₆H₅NH₃⁺Cl⁻; z NaOH wytrąca anilinę",
              "Tworzy roztwór chlorku benzenodiazoniowego (brak gazu w 0–5 °C)",
            ],
            [
              "Acetamid CH₃CONH₂ / Mocznik CO(NH₂)₂",
              "Praktycznie obojętny (sprzężenie z C=O)",
              "Hydroliza w HCl do NH₄⁺; hydroliza w NaOH(T) uwalnia NH₃ ↑",
              "Mocznik wydziela N₂ ↑ i CO₂ ↑; acetamid bardzo wolno N₂ ↑",
            ],
          ],
          caption:
            "Rzędowość aminy wyznacza wyłącznie liczba wiązań C–N przy atomie azotu, niezależnie od rzędowości grupy alkilowej.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Odróżnianie etyloaminy (amin I° alifatycznej) od aniliny w reakcji z HNO₂",
          scenario:
            "W dwóch probówkach umieszczonych w łaźni lodowej (0–5 °C) znajdują się wodne roztwory chlorowodorków: etyloamoniowego (1) oraz fenyloamoniowego/aniliniowego (2) w nadmiarze HCl. Do obu probówek wkroplono schłodzony roztwór azotanu(III) sodu NaNO₂.",
          researchProblem:
            "Porównanie trwałości jonów diazoniowych pochodzących od aminy I-rzędowej alifatycznej (etyloaminy) oraz aromatycznej (aniliny) w temperaturze 0–5 °C.",
          hypothesis:
            "Amina I-rzędowa alifatyczna w reakcji z kwasem azotowym(III) w 0–5 °C natychmiast uwalnia gazowy azot, podczas gdy anilina tworzy trwałą w niskiej temperaturze sól diazoniową bez wydzielania pęcherzyków gazu.",
          independentVariable:
            "Rodzaj podstawnika połączonego z grupą aminową (alkilowa etylowa vs aromatyczna fenylowa).",
          dependentVariable:
            "Wydzielanie pęcherzyków bezbarwnego gazu (N₂) w temperaturze 0–5 °C bezpośrednio po dodaniu NaNO₂.",
          controlSetup:
            "Probówka 2 z aniliną i kwasem azotowym(III) utrzymywana w tej samej temperaturze 0–5 °C (dopiero ogrzanie probówki 2 powoduje wtórny rozpad soli diazoniowej).",
          expectedConclusion:
            "Obserwacje: w probówce 1 obserwuje się intensywne wydzielanie pęcherzyków bezbarwnego gazu; w probówce 2 w 0–5 °C brak wydzielania gazu (powstaje klarowny żółtawy roztwór). Wniosek: kation benzenodiazoniowy jest stabilizowany sprzężeniem z pierścieniem aromatycznym.",
        },
        workedExamples: [
          {
            title:
              "Przykład 1: Szeregowanie wodnych roztworów związków azotowych według rosnącego pH",
            taskPrompt:
              "Ułóż równomolowe wodne roztwory ($c = 0{,}1\\text{ mol/dm}^3$) następujących substancji w kolejności wzrastającego pH: chlorek metyloamoniowy ($\\ce{CH3NH3Cl}$), acetamid ($\\ce{CH3CONH2}$), anilina ($\\ce{C6H5NH2}$), dimetyloamina ($\\ce{(CH3)2NH}$), amoniak ($\\ce{NH3}$).",
            givenAndEquation:
              "$\\ce{CH3NH3+ + H2O <=> CH3NH2 + H3O+}$ (pH < 7); $\\ce{CH3CONH2}$ (pH $\\approx$ 7); $K_b(\\text{anilina}) \\lt K_b(\\ce{NH3}) \\lt K_b(\\ce{(CH3)2NH})$",
            steps: [
              "Chlorek metyloamoniowy jest solą słabej zasady i mocnego kwasu HCl — kation $\\ce{CH3NH3+}$ ulega hydrolizie kwasowej, dlatego ma najniższe $\\text{pH} \\lt 7$.",
              "Acetamid ma charakter obojętny w wodzie ($\\text{pH} \\approx 7$), ponieważ wolna para elektronowa azotu jest zdelokalizowana na tlen karbonylowy.",
              "Wśród zasad Brønsteda ($\\text{pH} \\gt 7$) najsłabsza jest anilina (sprzężenie pary z pierścieniem), silniejszy jest amoniak, a najsilniejsza dimetyloamina dzięki dwóm grupom metylowym ($+I$).",
            ],
            finalAnswer:
              "Kolejność rosnącego pH: <strong>$\\ce{CH3NH3Cl} \\lt \\ce{CH3CONH2} \\lt \\ce{C6H5NH2} \\lt \\ce{NH3} \\lt \\ce{(CH3)2NH}$</strong>.",
          },
          {
            title:
              "Przykład 2: Ustalenie wzoru aminy I-rzędowej na podstawie reakcji z HNO₂",
            taskPrompt:
              "Próbkę czystej alifatycznej aminy I-rzędowej o masie $2{,}25\\text{ g}$ poddano ilościowej reakcji z nadmiarem kwasu azotowego(III), uzyskując $1{,}12\\text{ dm}^3$ gazowego azotu (odmierzono w warunkach normalnych, $V_m = 22{,}4\\text{ dm}^3/\\text{mol}$). Wyznacz masę molową i wzór półstrukturalny aminy.",
            givenAndEquation:
              "$m = 2{,}25\\text{ g}$, $V(\\ce{N2}) = 1{,}12\\text{ dm}^3$. $\\ce{R-NH2 + HNO2 -> R-OH + N2 ^ + H2O}$",
            steps: [
              "Obliczamy liczbę moli wydzielonego azotu: $n(\\ce{N2}) = \\frac{1{,}12\\text{ dm}^3}{22{,}4\\text{ dm}^3/\\text{mol}} = 0{,}050\\text{ mol}$.",
              "Ze stechiometrii $1:1$ liczba moli aminy wynosi $n(\\text{amina}) = 0{,}050\\text{ mol}$, skąd $M = \\frac{2{,}25\\text{ g}}{0{,}050\\text{ mol}} = 45\\text{ g/mol}$.",
              "Dla wzoru ogólnego $\\ce{C_n H_{2n+3} N}$ otrzymujemy $14n + 17 = 45 \\implies 14n = 28 \\implies n = 2$, co jednoznacznie wskazuje na etyloaminę.",
            ],
            finalAnswer:
              "Masa molowa wynosi <strong>$45\\text{ g/mol}$</strong>, a szukaną aminą jest <strong>etyloamina ($\\ce{CH3CH2NH2}$)</strong>.",
          },
        ],
        keyTakeaways: [
          "Szereg zasadowości w wodzie: amina II° alifatyczna > amina I° alifatyczna > amoniak > anilina > amid (acetamid i mocznik są obojętne).",
          "Rzędowość aminy zależy od liczby grup węglowodorowych przy atomie azotu ($\\ce{(CH3)3CNH2}$ to amina I-rzędowa!).",
          "Anilina rozpuszcza się w wodnym HCl (tworzy sól jonową $\\ce{C6H5NH3+Cl-}$), lecz nie zmienia barwy fenoloftaleiny w wodzie.",
          "Amina I° alifatyczna z $\\ce{HNO2}$ wydziela $\\ce{N2 ^}$ natychmiast, a anilina w $0\\text{–}5\\text{ }^\\circ\\text{C}$ tworzy chlorek benzenodiazoniowy.",
          "Hydroliza zasadowa amidu lub mocznika na gorąco uwalnia gazowy amoniak ($\\ce{NH3 ^}$), natomiast hydroliza kwasowa daje jon $\\ce{NH4+}$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Związek (CH₃)₃C−NH₂ jest aminą III-rzędową, ponieważ przy atomie węgla znajdują się trzy grupy metylowe.",
            correctAnswer:
              "Związek $\\ce{(CH3)3C-NH2}$ (<em>tert</em>-butyloamina) jest <strong>aminą I-rzędową</strong>, gdyż atom azotu połączony jest tylko z jednym atomem węgla (ma dwie grupy $\\ce{N-H}$).",
            examinerReason:
              "Przenoszenie reguły rzędowości alkoholi (liczonej dla atomu węgla) na aminy (gdzie liczy się podstawienie przy azocie).",
          },
          {
            wrongAnswer:
              "Acetamid (CH₃CONH₂) wykazuje właściwości zasadowe zbliżone do etyloaminy i reaguje z wodnym HCl w temperaturze pokojowej jak zasada.",
            correctAnswer:
              "W amidach <strong>sprzężenie wolnej pary azotu z grupą karbonylową $\\ce{C=O}$</strong> znosi zasadowość — acetamid ma <strong>odczyn obojętny</strong> i nie tworzy trwałej soli z rozcieńczonym HCl.",
            examinerReason:
              "Nieuwzględnienie silnego efektu mezomerycznego grupy karbonylowej w amidach.",
          },
          {
            wrongAnswer:
              "Trimetyloamina (CH₃)₃N jest w wodzie znacznie silniejszą zasadą niż dimetyloamina (CH₃)₂NH, ponieważ ma trzy grupy metylowe +I.",
            correctAnswer:
              "W roztworze wodnym <strong>dimetyloamina (amina II°) jest silniejszą zasadą</strong> niż trimetyloamina ($3^\\circ$), gdyż kation $\\ce{(CH3)2NH2+}$ tworzy więcej wiązań wodorowych z wodą (silniejsza hydratacja) niż kation $\\ce{(CH3)3NH+}$.",
            examinerReason:
              "Uwzględnianie wyłącznie efektu indukcyjnego bez wpływu solwatacji wodnej na stabilizację kationów amoniowych.",
          },
          {
            wrongAnswer:
              "Anilina nie reaguje z kwasami nieorganicznymi, ponieważ nie zmienia barwy papierka wskaźnikowego ani fenoloftaleiny w wodzie.",
            correctAnswer:
              "Anilina ma zbyt niskie $K_b$, by silnie podnieść pH czystej wody wobec fenoloftaleiny, ale reaguje ilościowo z <strong>mocnymi kwasami (np. $\\ce{HCl}$)</strong>, tworząc rozpuszczalną sól <strong>chlorek fenyloamoniowy $\\ce{C6H5NH3+Cl-}$</strong>.",
            examinerReason:
              "Utożsamianie braku zmiany barwy fenoloftaleiny z całkowitym brakiem właściwości zasadowych wobec mocnych kwasów.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m10-l1-tf",
            type: "tf",
            statement:
              "Wodne roztwory etyloaminy, amoniaku i aniliny o takim samym stężeniu molowym uporządkowane według rosnącego pH tworzą szereg: anilina < amoniak < etyloamina.",
            isTrue: true,
            explanation:
              "Prawda — anilina jest najsłabszą zasadą (najniższe pH), amoniak ma pośrednią moc, a etyloamina dzięki efektowi +I grupy etylowej jest najmocniejszą zasadą z tej trójki (najwyższe pH).",
          },
          {
            id: "chem-m10-l1-tf-2",
            type: "tf",
            statement:
              "Mocznik CO(NH₂)₂ w reakcji z kwasem azotowym(III) uwalnia gazowy amoniak oraz tlenek węgla(II).",
            isTrue: false,
            explanation:
              "Fałsz — mocznik z HNO₂ reaguje utleniająco-redukująco z wydzieleniem bezbarwnego azotu (N₂) i tlenku węgla(IV) (CO₂): CO(NH₂)₂ + 2 HNO₂ → CO₂↑ + 2 N₂↑ + 3 H₂O. Amoniak wydziela się dopiero podczas hydrolizy zasadowej mocznika.",
          },
          {
            id: "chem-m10-l1-mcq",
            type: "mcq",
            question:
              "Do roztworu chlorku fenyloamoniowego (aniliniowego, C₆H₅NH₃⁺Cl⁻) dodano nadmiar wodnego roztworu NaOH. Co zaobserwowano i dlaczego?",
            options: [
              "Roztwór mętnieje wskutek wydzielenia słabo rozpuszczalnej w wodzie ciekłej aniliny (C₆H₅NH₂).",
              "Wydzielają się pęcherzyki bezbarwnego gazu N₂.",
              "Roztwór barwi się na fioletowo wskutek powstania fenolanu.",
              "Nie zachodzą żadne widoczne zmiany, ponieważ sole amin są trwalsze od NaOH.",
            ],
            correctIndex: 0,
            explanation:
              "Mocna zasada (OH⁻) odbiera proton od słabego kwasu sprzężonego C₆H₅NH₃⁺, odtwarzając słabo rozpuszczalną w wodzie oleistą anilinę (zmętnienie/kropelki).",
          },
          {
            id: "chem-m10-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, odwołując się do struktury elektronowej cząsteczek, dlaczego metyloamina jest mocniejszą zasadą Brønsteda niż amoniak, natomiast anilina jest zasadą znacznie słabszą od amoniaku.",
            modelAnswer:
              "W metyloaminie grupa metylowa wywiera <strong>efekt indukcyjny $+I$</strong> (zwiększa gęstość elektronową na atomie azotu), co ułatwia wiązanie protonu $\\ce{H+}$ i stabilizuje kation metyloamoniowy. W anilinie <strong>wolna para elektronowa azotu ulega sprzężeniu (delokalizacji) z elektronami $\\pi$ pierścienia benzenowego</strong>, przez co jej dostępność do przyłączenia protonu gwałtownie maleje.",
            rubricChecklist: [
              "wskazano efekt indukcyjny +I grupy metylowej zwiększający gęstość elektronową na azocie w metyloaminie",
              "wskazano sprzężenie/delokalizację wolnej pary elektronowej azotu z pierścieniem benzenowym w anilinie",
              "powiązano dostępność wolnej pary elektronowej (lub stabilność kationu) ze zdolnością przyłączania protonu H⁺",
            ],
          },
          {
            id: "chem-m10-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zaprojektuj jednoetapowe doświadczenie pozwalające odróżnić wodny roztwór chlorku metyloamoniowego (CH₃NH₃Cl) od wodnego roztworu acetamidu (CH₃CONH₂) za pomocą roztworu NaOH w temperaturze pokojowej oraz po ogrzaniu. Podaj obserwacje i zapisz oba równania reakcji w formie jonowej skróconej.",
            modelAnswer:
              "Po dodaniu $\\ce{NaOH_{(aq)}}$ w <strong>temperaturze pokojowej</strong> w probówce z chlorkiem metyloamoniowym natychmiast wydziela się gaz o rybim zapachu (<strong>metyloamina $\\ce{CH3NH2}$</strong>), podczas gdy z acetamidem na zimno nie widać zmian. Dopiero po <strong>ogrzaniu</strong> probówki z acetamidem wydziela się gazowy <strong>amoniak $\\ce{NH3}$</strong> (niebieszczący zwilżony papierek uniwersalny). Równania: $\\ce{CH3NH3+ + OH- -> CH3NH2 ^ + H2O}$ oraz $\\ce{CH3CONH2 + OH- ->[T] CH3COO- + NH3 ^}$.",
            rubricChecklist: [
              "rozróżniono natychmiastowe wydzielanie metyloaminy na zimno od hydrolizy acetamidu wymagającej ogrzewania",
              "wskazano wyraźne obserwacje dla obu probówek (gaz o charakterystycznym zapachu / zmiana barwy zwilżonego papierka)",
              "zapisano oba poprawne równania w formie jonowej skróconej",
            ],
          },
          {
            id: "chem-m10-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Zapisz i oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Napisz równanie reakcji hydrolizy mocznika CO(NH₂)₂ w obecności rozcieńczonego kwasu solnego na gorąco (do produktów jonowych i gazowych) oraz oblicz objętość wydzielonego gazu (warunki normalne) z 6,0 g mocznika (M = 60 g/mol) przy 100% wydajności.",
            modelAnswer:
              "Równanie hydrolizy kwasowej: $\\ce{CO(NH2)2 + 2 H+ + H2O ->[T] 2 NH4+ + CO2 ^}$. Liczba moli mocznika: $n = \\frac{6{,}0\\text{ g}}{60\\text{ g/mol}} = 0{,}10\\text{ mol}$. Wydziela się wyłącznie $0{,}10\\text{ mol}\\,\\ce{CO2}$ (amoniak zostaje związany jako nielotny kation $\\ce{NH4+}$), więc objętość gazu wynosi <strong>$V(\\ce{CO2}) = 0{,}10 \\cdot 22{,}4 = 2{,}24\\text{ dm}^3$</strong>.",
            rubricChecklist: [
              "zapisano poprawne równanie hydrolizy kwasowej mocznika z produktem NH₄⁺ oraz CO₂↑",
              "poprawnie zauważono, że gazem wydzielającym się w środowisku kwasowym jest wyłącznie CO₂",
              "obliczono prawidłowo liczbę moli mocznika (0,10 mol) i objętość CO₂ (2,24 dm³)",
            ],
          },
        ],
        audioSummaryScript:
          "Zapamiętaj różnicę między aminą, aniliną i amidem. Rzędowość aminy liczymy po liczbie grup przy atomie azotu, nie przy węglu. Metyloamina jest mocniejszą zasadą niż amoniak, bo grupa metylowa pcha elektrony na azot. Anilina jest znacznie słabsza od amoniaku, bo jej wolna para ucieka w sprzężenie z pierścieniem benzenowym — nie barwi fenoloftaleiny, ale rozpuszcza się w kwasie solnym do soli i strąca biały osad z wodą bromową. Natomiast w amidach i moczniku sprzężenie z grupą karbonylową całkowicie znosi zasadowość, więc amidy są obojętne, a z zasadą na gorąco uwalniają amoniak.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint: "Zasadowość amin, reakcja aniliny z HCl i NaOH",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2017 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2017-maj-f2015",
            taskHint: "Aminy, amidy oraz rozróżnianie związków azotowych",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m10-l2",
        title:
          "Aminokwasy (D/L, zwitterjony, pI), peptydy i białka (wiązanie peptydowe, struktury I–IV, denaturacja, biuretowa/ksantoproteinowa)",
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 3–5 pkt",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem4-czesc-7-aminokwasy-jon-obojnaczy-punkt-izoelektryczny-pi-i-elektroforeza",
        relatedChapter: {
          label:
            "Aminokwasy: jon obojnaczy, punkt izoelektryczny pI i elektroforeza",
          href: "/theory/chemia/chem4-czesc-7-aminokwasy-jon-obojnaczy-punkt-izoelektryczny-pi-i-elektroforeza",
        },
        summary:
          "Konfiguracja D/L α-aminokwasów, równowagi jonowe i obliczanie punktu izoelektrycznego pI (aminokwasy obojętne, kwasowe i zasadowe) z kierunkiem migracji w elektroforezie, płaskie wiązanie peptydowe i liczba izomerów, struktury I–IV, wysalanie vs denaturacja oraz próba biuretowa i ksantoproteinowa.",
        coreExplanation: [
          "Wszystkie białkowe $\\alpha$-aminokwasy (z wyjątkiem achiralnej glicyny) mają asymetryczny atom węgla $\\alpha$ i w białkach organizmów żywych występują w <strong>szeregu L</strong> — w projekcji Fischera z grupą $\\ce{-COOH}$ na górze grupa $\\ce{-NH2}$ znajduje się po <strong>lewej stronie</strong> (w szeregu D — po prawej). W stanie stałym i w wodzie przy $\\text{pH} \\approx \\text{pI}$ dominuje <strong>jon obojnaczy (zwitterjon)</strong> $\\ce{H3N+-CH(R)-COO-}$, powstały przez wewnętrzne przeniesienie protonu. Oddziaływania elektrostatyczne między zwitterjonami nadają aminokwasom bardzo wysoką temperaturę topnienia (z rozkładem) oraz dobrą rozpuszczalność w wodzie przy braku rozpuszczalności w rozpuszczalnikach niepolarnych.",
          "Zależnie od pH aminokwas przyjmuje postać <strong>kationu</strong> (w środowisku silnie kwasowym $\\text{pH} \\lt \\text{pI}$, migracja w <strong>elektroforezie do ujemnej katody $\\ominus$</strong>) albo <strong>anionu</strong> (w środowisku silnie zasadowym $\\text{pH} \\gt \\text{pI}$, migracja do <strong>dodatniej anody $\\oplus$</strong>). W <strong>punkcie izoelektrycznym ($\\text{pI}$)</strong> stężenie formy obojętnej jest maksymalne, wypadkowy ładunek wynosi zero, aminokwas nie porusza się w polu elektrycznym i wykazuje najniższą rozpuszczalność. Wartość $\\text{pI}$ oblicza się jako średnią arytmetyczną dwóch wartości $\\text{p}K_a$ otaczających formę o ładunku całkowitym $0$: dla aminokwasów obojętnych $\\text{pI} = \\frac{\\text{p}K_{a1} + \\text{p}K_{a2}}{2} \\approx 5{,}5\\text{–}6{,}2$; dla aminokwasów kwasowych (Glu, Asp) uśredniamy dwie najniższe wartości ($\\text{pI} \\approx 2{,}8\\text{–}3{,}2$), a dla zasadowych (Lys, Arg) — dwie najwyższe ($\\text{pI} \\approx 9{,}7\\text{–}10{,}8$). $$[Równowagi jonowe aminokwasu i wzór na pI | Katoda ⊖ (pH < pI) • Anoda ⊕ (pH > pI)]\\ce{H3N+-CH(R)-COOH} \\xrightleftharpoons[-\\ce{H+}]{+\\ce{H+}} \\ce{H3N+-CH(R)-COO-} \\xrightleftharpoons[-\\ce{H+}]{+\\ce{H+}} \\ce{H2N-CH(R)-COO-} \\qquad \\text{pI} = \\frac{\\text{p}K_{a,\\text{kation}} + \\text{p}K_{a,\\text{zwitterjon}}}{2}$$",
          "Kondensacja aminokwasów tworzy płaskie <strong>wiązanie peptydowe ($\\ce{-CO-NH-}$)</strong>, w którym sprzężenie pary elektronowej azotu z grupą $\\ce{C=O}$ nadaje wiązaniu $\\ce{C-N}$ częściowy charakter wiązania podwójnego i wymusza koplanarność ugrupowania (konfiguracja <em>trans</em>). Dwa różne aminokwasy A i B tworzą 2 izomeryczne dipeptydy (A–B i B–A, różne końce N i C), a trzy różne aminokwasy — $3! = 6$ tripeptydów (pamiętaj o odejmowaniu $(n-1) \\cdot 18\\text{ g/mol}$ wody przy obliczaniu masy molowej $n$-peptydu!). Struktura białka <strong>I-rzędowa</strong> to sekwencja aminokwasów (wiązania peptydowe), <strong>II-rzędowa</strong> ($\\alpha$-helisa, $\\beta$-harmonijka) jest stabilizowana wiązaniami wodorowymi szkieletu, <strong>III-rzędowa</strong> wynika z oddziaływań łańcuchów bocznych R (m.in. kowalencyjne mostki disiarczkowe $\\ce{-S-S-}$ cysteiny, wiązania jonowe i hydrofobowe), a <strong>IV-rzędowa</strong> to przestrzenny układ kilku podjednostek.",
          "<strong>Wysalanie białka</strong> (stężone roztwory soli metali lekkich, np. $\\ce{NaCl}$, $\\ce{(NH4)2SO4}$) polega na odwracalnej koagulacji wskutek odebrania otoczki hydratacyjnej — osad rozpuszcza się ponownie po rozcieńczeniu wodą. Natomiast <strong>denaturacja</strong> (wysoka temperatura, sole metali ciężkich $\\ce{Cu^2+}$, $\\ce{Pb^2+}$, $\\ce{Hg^2+}$, etanol, stężone kwasy i zasady) <strong>nieodwracalnie</strong> niszczy struktury II–IV-rzędowe, pozostawiając strukturę I-rzędową (wiązania peptydowe) nienaruszoną. Dwie próby charakterystyczne CKE: <strong>próba biuretowa</strong> (świeży $\\ce{Cu(OH)2}$ na zimno $\\to$ <strong>fioletowy roztwór</strong>) zachodzi wyłącznie dla cząsteczek z <strong>co najmniej dwoma wiązaniami peptydowymi</strong> (tripeptydy i białka — negatywna dla wolnych aminokwasów i dipeptydów!), a <strong>próba ksantoproteinowa</strong> (stężony $\\ce{HNO3}$ na gorąco $\\to$ <strong>żółty osad</strong> pogłębiający barwę do pomarańczowej w $\\ce{NH3}$/$\\ce{NaOH}$) wykrywa reszty aminokwasów aromatycznych (Tyr, Trp, Phe).",
        ],
        comparisonMatrix: {
          title: "Porównanie reakcji charakterystycznych peptydów i białek oraz metod ich wytrącania",
          headers: [
            "Badany obiekt / odczynnik",
            "Liczba wiązań peptydowych",
            "Próba biuretowa (Cu(OH)₂, zimno)",
            "Próba ksantoproteinowa (stęż. HNO₃, T)",
          ],
          rows: [
            [
              "Wolny aminokwas aromatyczny (np. tyrozyna)",
              "0 wiązań peptydowych",
              "Negatywna (brak fioletu; powstaje niebieski chelat)",
              "Pozytywna (żółte zabarwienie — nitrowanie pierścienia)",
            ],
            [
              "Dipeptyd alifatyczny (np. Gly–Ala)",
              "1 wiązanie peptydowe",
              "Negatywna (za mało wiązań peptydowych!)",
              "Negatywna (brak pierścienia aromatycznego)",
            ],
            [
              "Tripeptyd zawierający Phe (np. Gly–Ala–Phe)",
              "2 wiązania peptydowe",
              "Pozytywna (intensywnie fioletowy roztwór)",
              "Pozytywna (żółte zabarwienie od fenyloalaniny)",
            ],
            [
              "Białko jaja kurzego (albumina)",
              "Kilkadziesiąt/setki wiązań",
              "Pozytywna (fioletowy roztwór na zimno)",
              "Pozytywna (żółty osad zdenaturowanego białka)",
            ],
          ],
          caption:
            "Warunkiem pozytywnej próby biuretowej są co najmniej dwa wiązania peptydowe (minimum tripeptyd lub biuret).",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Odróżnianie odwracalnego wysalania od nieodwracalnej denaturacji białka",
          scenario:
            "Do dwóch probówek zawierających po 2 cm³ wodnego roztworu białka jaja kurzego dodano: do probówki 1 — nasycony roztwór chlorku sodu NaCl, a do probówki 2 — wodny roztwór azotanu(V) miedzi(II) Cu(NO₃)₂. Po wytrąceniu się osadów do obu probówek dolano dużą ilość wody destylowanej i wymieszano.",
          researchProblem:
            "Porównanie odwracalności koagulacji białka wywołanej solą metalu lekkiego (NaCl) oraz solą metalu ciężkiego (Cu(NO₃)₂).",
          hypothesis:
            "Osad białka wytrącony nasyconym roztworem NaCl rozpuszcza się ponownie po rozcieńczeniu wodą, natomiast osad powstały pod wpływem Cu(NO₃)₂ nie ulega ponownemu rozpuszczeniu.",
          independentVariable:
            "Rodzaj soli dodanej do roztworu białka (chlorek sodu vs azotan(V) miedzi(II)).",
          dependentVariable:
            "Zanik lub utrzymywanie się wytrąconego osadu białka po dolaniu nadmiaru wody destylowanej.",
          controlSetup:
            "Probówka 1 z białkiem i NaCl badana w identycznej temperaturze i przy takim samym rozcieńczeniu wodą jak probówka 2 z Cu(NO₃)₂.",
          expectedConclusion:
            "Obserwacje: w obu probówkach początkowo wytrąca się biały/niebieskawy osad; po dolaniu wody w probówce 1 osad zanika i roztwór staje się klarowny, natomiast w probówce 2 osad pozostaje nierozpuszczony. Wniosek: NaCl powoduje odwracalne wysalanie, a jony Cu²⁺ nieodwracalną denaturację.",
        },
        workedExamples: [
          {
            title:
              "Przykład 1: Obliczanie pI kwasu glutaminowego i lizyny oraz kierunek elektroforezy przy pH = 6,0",
            taskPrompt:
              "Dane są wartości $\\text{p}K_a$ jonizacji dla alaniny ($2{,}3$; $9{,}7$), kwasu glutaminowego ($2{,}2$; $4{,}3$; $9{,}7$) oraz lizyny ($2{,}2$; $9{,}0$; $10{,}5$). Oblicz punkt izoelektryczny $\\text{pI}$ każdego z tych trzech aminokwasów i określ kierunek ich migracji podczas elektroforezy w buforze o $\\text{pH} = 6{,}0$.",
            givenAndEquation:
              "$\\text{pI}$ = średnia dwóch stałych $\\text{p}K_a$ sąsiadujących z formą obojętną (ładunek $0$).",
            steps: [
              "Dla obojętnej alaniny forma zwitterjonowa leży między $\\text{p}K_{a1} = 2{,}3$ a $\\text{p}K_{a2} = 9{,}7$: $\\text{pI}(\\text{Ala}) = \\frac{2{,}3 + 9{,}7}{2} = 6{,}00$.",
              "Dla kwasowego kwasu glutaminowego (dwie grupy $\\ce{-COOH}$) forma obojętna (ładunek $+1-1=0$) leży między dwoma najniższymi stałymi: $\\text{pI}(\\text{Glu}) = \\frac{2{,}2 + 4{,}3}{2} = 3{,}25$.",
              "Dla zasadowej lizyny (dwie grupy $\\ce{-NH2}$) forma obojętna leży między dwoma najwyższymi stałymi: $\\text{pI}(\\text{Lys}) = \\frac{9{,}0 + 10{,}5}{2} = 9{,}75$.",
              "W buforze o $\\text{pH} = 6{,}0$: $\\text{pH} = \\text{pI}(\\text{Ala})$ (alanina stoi w miejscu), $\\text{pH} \\gt \\text{pI}(\\text{Glu})$ (Glu jest anionem $\\to$ anoda $\\oplus$), $\\text{pH} \\lt \\text{pI}(\\text{Lys})$ (Lys jest kationem $\\to$ katoda $\\ominus$).",
            ],
            finalAnswer:
              "<strong>$\\text{pI}(\\text{Ala}) = 6{,}00$</strong> (nie migruje); <strong>$\\text{pI}(\\text{Glu}) = 3{,}25$</strong> (migruje do anody $\\oplus$); <strong>$\\text{pI}(\\text{Lys}) = 9{,}75$</strong> (migruje do katody $\\ominus$).",
          },
          {
            title:
              "Przykład 2: Masa molowa i liczba izomerów konstytucyjnych tripeptydu",
            taskPrompt:
              "Z trzech różnych aminokwasów: glicyny ($M = 75\\text{ g/mol}$), alaniny ($M = 89\\text{ g/mol}$) oraz cysteiny ($M = 121\\text{ g/mol}$) otrzymano tripeptyd zawierający po jednej reszcie każdego z tych aminokwasów. Podaj liczbę możliwych izomerów konstytucyjnych takiego tripeptydu oraz oblicz jego masę molową.",
            givenAndEquation:
              "Kondensacja 3 aminokwasów tworzy 2 wiązania peptydowe i wydziela $2\\text{ mole}\\,\\ce{H2O}$ ($M_{\\ce{H2O}} = 18\\text{ g/mol}$).",
            steps: [
              "Trzy różne aminokwasy można ułożyć w kolejności od N-końca do C-końca na $3! = 3 \\cdot 2 \\cdot 1 = 6$ sposobów (np. Gly–Ala–Cys, Gly–Cys–Ala itd.).",
              "Suma mas molowych wolnych aminokwasów wynosi $75 + 89 + 121 = 285\\text{ g/mol}$.",
              "Odejmujemy masę dwóch odszczepionych cząsteczek wody: $M_{\\text{tripeptydu}} = 285 - 2 \\cdot 18 = 249\\text{ g/mol}$.",
            ],
            finalAnswer:
              "Można utworzyć <strong>6 izomerów konstytucyjnych</strong> tripeptydu, a masa molowa każdego z nich wynosi <strong>$249\\text{ g/mol}$</strong>.",
          },
        ],
        keyTakeaways: [
          "Przy $\\text{pH} \\lt \\text{pI}$ aminokwas ma ładunek dodatni (katoda $\\ominus$); przy $\\text{pH} \\gt \\text{pI}$ ma ładunek ujemny (anoda $\\oplus$); przy $\\text{pH} = \\text{pI}$ nie migruje.",
          "Wartość $\\text{pI}$ kwasowego aminokwasu (Glu, Asp) liczymy ze średniej dwóch niższych $\\text{p}K_a$, a zasadowego (Lys, Arg) — ze średniej dwóch wyższych $\\text{p}K_a$.",
          "Dwa różne aminokwasy (A, B) dają 2 dipeptydy (A–B, B–A), a trzy różne (A, B, C) dają 6 tripeptydów; przy $n$ aminokwasach odszczepia się $(n-1)\\,\\ce{H2O}$.",
          "Próba biuretowa ($\\ce{Cu(OH)2}$ na zimno $\\to$ fiolet) wymaga co najmniej 2 wiązań peptydowych (dodatnia od tripeptydów wzwyż, ujemna dla dipeptydów).",
          "Próba ksantoproteinowa (stęż. $\\ce{HNO3}$ na gorąco $\\to$ żółty osad) wykrywa aminokwasy z pierścieniami aromatycznymi; wysalanie jest odwracalne, a denaturacja nieodwracalna.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Glicyloglicyna (dipeptyd zawierający jedno wiązanie peptydowe) daje pozytywną próbę biuretową z Cu(OH)₂.",
            correctAnswer:
              "Do utworzenia fioletowego kompleksu z jonem $\\ce{Cu^2+}$ w próbie biuretowej wymagane są <strong>co najmniej dwa wiązania peptydowe</strong> w cząsteczce (tripeptyd lub dłuższy łańcuch); dipeptyd ma tylko jedno wiązanie peptydowe i <strong>nie daje fioletowej próby biuretowej</strong>.",
            examinerReason:
              "Przekonanie, że obecność jakiegokolwiek wiązania peptydowego wystarcza do próby biuretowej.",
          },
          {
            wrongAnswer:
              "Podczas denaturacji białka przez ogrzewanie lub alkohol dochodzi do zerwania wiązań peptydowych i powstania wolnych aminokwasów.",
            correctAnswer:
              "Denaturacja niszczy jedynie oddziaływania stabilizujące <strong>struktury II-, III- i IV-rzędowe</strong> (wiązania wodorowe, jonowe, hydrofobowe, mostki disiarczkowe), pozostawiając <strong>strukturę I-rzędową (wiązania peptydowe) nienaruszoną</strong> — hydroliza białka wymaga długiego gotowania z kwasem, zasadą lub enzymem.",
            examinerReason:
              "Mylenie nieodwracalnej denaturacji przestrzennej z chemiczną hydrolizą wiązań peptydowych.",
          },
          {
            wrongAnswer:
              "W punkcie izoelektrycznym pI = 6,0 w wodnym roztworze alaniny niemal wszystkie cząsteczki występują w formie niezjonizowanej CH₃CH(NH₂)COOH.",
            correctAnswer:
              "W punkcie izoelektrycznym $\\text{pI}$ aminokwas występuje w roztworze niemal wyłącznie jako <strong>jon obojnaczy (zwitterjon) $\\ce{CH3CH(NH3+)COO-}$</strong> o zerowym ładunku wypadkowym, a nie w postaci cząsteczki obojętnej bez ładunków.",
            examinerReason:
              "Utożsamianie zerowego ładunku całkowitego jonu obojnaczego z brakiem rozdzielenia ładunków w cząsteczce.",
          },
          {
            wrongAnswer:
              "Aby obliczyć punkt izoelektryczny kwasu asparaginowego (pKa1 = 2,0; pKaR = 3,9; pKa2 = 9,9), należy uśrednić skrajne stałe (2,0 + 9,9)/2.",
            correctAnswer:
              "Dla aminokwasu kwasowego forma o zerowym ładunku znajduje się między dwoma kwaśnymi odszczepieniami protonów, więc należy uśrednić <strong>dwie najniższe wartości $\\text{p}K_a$</strong>: $\\text{pI} = \\frac{2{,}0 + 3{,}9}{2} = 2{,}95$.",
            examinerReason:
              "Mechaniczne stosowanie wzoru dla aminokwasów obojętnych do aminokwasów z jonizującym łańcuchem bocznym.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m10-l2-tf",
            type: "tf",
            statement:
              "W roztworze buforowym o pH = 7,0 kwas asparaginowy (pI = 2,95) znajduje się głównie w formie anionu i w trakcie elektroforezy przemieszcza się w stronę anody (⊕).",
            isTrue: true,
            explanation:
              "Prawda — ponieważ pH roztworu (7,0) jest wyższe od punktu izoelektrycznego pI (2,95), środowisko jest dla tego aminokwasu zasadowe i oddaje on protony, przechodząc w ujemnie naładowany anion wędrujący ku dodatniej anodzie.",
          },
          {
            id: "chem-m10-l2-tf-2",
            type: "tf",
            statement:
              "W białkach stabilizację struktury III-rzędowej zapewniają między innymi kowalencyjne mostki disiarczkowe (−S−S−) powstające przez utlenienie grup tiolowych dwóch reszt cysteiny.",
            isTrue: true,
            explanation:
              "Prawda — utlenienie dwóch grup −SH sąsiednich reszt cysteiny w łańcuchu polipeptydowym tworzy silne wiązanie kowalencyjne −S−S− (cystynę), stabilizujące fałdowanie III-rzędowe (oraz niekiedy łączące łańcuchy IV-rzędowe).",
          },
          {
            id: "chem-m10-l2-mcq",
            type: "mcq",
            question:
              "Do roztworu białka jaja kurzego dodano najpierw stężonego roztworu NaCl (próbka 1), a do drugiej porcji — stężonego kwasu azotowego(V) i lekko ogrzano (próbka 2). Który opis poprawnie charakteryzuje oba procesy?",
            options: [
              "W próbce 1 zaszło odwracalne wysalanie (koagulacja bez utraty struktury przestrzennej), a w próbce 2 — nieodwracalna denaturacja z żółtym zabarwieniem (próba ksantoproteinowa).",
              "W obu próbkach zaszła całkowita hydroliza białka do wolnych aminokwasów.",
              "W próbce 1 białko uległo denaturacji, a w próbce 2 pojawiło się fioletowe zabarwienie próby biuretowej.",
              "W obu próbkach osad rozpuszcza się natychmiast po dolaniu dużej ilości wody destylowanej.",
            ],
            correctIndex: 0,
            explanation:
              "Sól metalu lekkiego (NaCl) powoduje odwracalne wysalanie białka (osad rozpuszcza się po rozcieńczeniu wodą), natomiast stężony HNO₃ denaturuje białko nieodwracalnie i nitruje pierścienie aromatyczne, dając żółte zabarwienie (próba ksantoproteinowa).",
          },
          {
            id: "chem-m10-l2-open",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Na podstawie równania równowagi jonowej napisz wzór półstrukturalny dominującej formy alaniny (CH₃−CH(NH₂)−COOH, pI = 6,0) w roztworze o pH = 2,0 oraz opisz kierunek jej migracji podczas elektroforezy (do katody czy do anody), uzasadniając odpowiedź.",
            modelAnswer:
              "Wzór dominującej formy przy $\\text{pH} = 2{,}0$: <strong>$\\ce{CH3-CH(NH3+)-COOH}$</strong> (forma kationowa). Ponieważ $\\text{pH} = 2{,}0 \\lt \\text{pI} = 6{,}0$, w środowisku o wysokim stężeniu jonów $\\ce{H+}$ grupa karboksylowa pozostaje niezdysocjowana ($\\ce{-COOH}$), a grupa aminowa jest sprotonowana ($\\ce{-NH3+}$); jon ma wypadkowy ładunek dodatni i migruje do <strong>ujemnie naładowanej katody ($\\ominus$)</strong>.",
            rubricChecklist: [
              "zapisano poprawny wzór kationu alaniny CH₃−CH(NH₃⁺)−COOH",
              "wskazano migrację w kierunku katody (elektrody ujemnej)",
              "powiązano wartość pH < pI (silnie kwasowe środowisko) z dodatnim ładunkiem wypadkowym jonu",
            ],
          },
          {
            id: "chem-m10-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i opisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Masz dwie probówki z wodnymi roztworami: tripeptydu Ala–Gly–Val oraz dipeptydu Ala–Gly. Zaprojektuj jednoetapowe doświadczenie w temperaturze pokojowej pozwalające je odróżnić. Podaj odczynnik, warunki i obserwacje w obu probówkach.",
            modelAnswer:
              "Odczynnik: <strong>świeżo strącona zawiesina wodorotlenku miedzi(II) $\\ce{Cu(OH)2}$</strong> w środowisku zasadowym w temperaturze pokojowej (próba biuretowa). Obserwacje: w probówce z tripeptydem Ala–Gly–Val pojawia się <strong>intensywnie fioletowy roztwór</strong>, natomiast w probówce z dipeptydem Ala–Gly <strong>nie obserwuje się fioletowego zabarwienia</strong> (roztwór staje się jasnoniebieski bez fioletowego kompleksu biuretowego).",
            rubricChecklist: [
              "wskazano świeżo strącony Cu(OH)₂ na zimno (próba biuretowa)",
              "opisano fioletowe zabarwienie dla tripeptydu (obecność 2 wiązań peptydowych)",
              "opisano brak fioletowego zabarwienia dla dipeptydu kontrolnego (tylko 1 wiązanie peptydowe)",
            ],
          },
          {
            id: "chem-m10-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Napisz i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij na podstawie struktury elektronowej wiązania peptydowego (−CO−NH−), dlaczego wszystkie 4 atomy tego ugrupowania (C, O, N, H) leżą w jednej płaszczyźnie, oraz napisz wzór półstrukturalny dipeptydu Ala–Gly (N-koniec po lewej).",
            modelAnswer:
              "Wolna para elektronowa atomu azotu ulega <strong>sprzężeniu (delokalizacji) z elektronami $\\pi$ grupy karbonylowej $\\ce{C=O}$</strong>, wskutek czego wiązanie $\\ce{C-N}$ zyskuje <strong>częściowy charakter wiązania podwójnego</strong>, co blokuje swobodną rotację wokół osi C–N i wymusza płaską geometrię ugrupowania peptydowego. Wzór dipeptydu Ala–Gly: <strong>$\\ce{H2N-CH(CH3)-CO-NH-CH2-COOH}$</strong>.",
            rubricChecklist: [
              "wskazano delokalizację wolnej pary elektronowej azotu na wiązanie C=O (częściowy charakter wiązania podwójnego C−N)",
              "powiązano częściowe wiązanie podwójne z zahamowaniem rotacji i płaskością układu",
              "zapisano poprawny wzór Ala–Gly z wolną grupą aminową przy alaninie i karboksylową przy glicynie",
            ],
          },
        ],
        audioSummaryScript:
          "Aminokwasy w wodzie tworzą jony obojnacze, dlatego świetnie rozpuszczają się w wodzie i topią się w wysokich temperaturach. W elektroforezie kierunek ruchu zależy od porównania pH roztworu z punktem izoelektrycznym. Gdy pH jest mniejsze od pI, powstaje kation i wędruje do ujemnej katody. Gdy pH przewyższa pI, tworzy się anion i idzie do dodatniej anody. Przy równym pH aminokwas stoi w miejscu. W białkach pamiętaj o dwóch testach: próba biuretowa z wodorotlenkiem miedzi na zimno daje fiolet dla co najmniej dwóch wiązań peptydowych, a próba ksantoproteinowa ze stężonym kwasem azotowym pięć daje żółte zabarwienie dla reszt aromatycznych.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Formy jonowe aminokwasów przy różnym pH, elektroforeza i dipeptydy",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2016 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2016-maj-f2015",
            taskHint: "Denaturacja, wysalanie oraz próba biuretowa i ksantoproteinowa",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m10-l3",
        title:
          "Sacharydy (Fischera/Hawortha, anomery α/β, cukry redukujące vs nieredukujące, próba jodowa) i polimery",
        estimatedMinutes: 22,
        examWeightLabel: "Pewniak CKE • 3–5 pkt",
        isFreePreview: false,
        figureId: "fig-chem-cyklizacja-glukozy-haworth-i-pi",
        relatedTheoryPath:
          "/theory/chemia/chem4-czesc-9-monosacharydy-aldozy-ketozy-wzory-hawortha-mutarotacja-i-epimeryzacja",
        relatedChapter: {
          label:
            "Monosacharydy: aldozy, ketozy, wzory Hawortha, mutarotacja i epimeryzacja",
          href: "/theory/chemia/chem4-czesc-9-monosacharydy-aldozy-ketozy-wzory-hawortha-mutarotacja-i-epimeryzacja",
        },
        summary:
          "Monosacharydy (D/L aldozy vs ketozy, konwersja Fischera do Hawortha α/β i mutarotacja), epimeryzacja enodiolowa fruktozy w zasadzie vs woda bromowa, disacharydy redukujące i nieredukujące (maltoza, celobioza, laktoza vs sacharoza), skrobia vs celuloza oraz polimery addycyjne i kondensacyjne.",
        coreExplanation: [
          "Monosacharydy dzielimy na <strong>aldozy</strong> (z grupą $\\ce{-CHO}$, np. D-glukoza, D-galaktoza, D-ryboza) i <strong>ketozy</strong> (z grupą $\\ce{C=O}$ przy C2, np. D-fruktoza). O przynależności do szeregu <strong>D lub L</strong> decyduje konfiguracja przedostatniego (najbardziej oddalonego od grupy karbonylowej) asymetrycznego atomu węgla w projekcji Fischera (w D-heksozach przy C5 grupa $\\ce{-OH}$ leży po prawej). W wodzie łańcuch ulega wewnątrzcząsteczkowej addycji grupy $\\ce{-OH}$ przy C5 (lub C4) do grupy $\\ce{C=O}$, tworząc cykliczny <strong>hemiacetal</strong>: 6-członową <strong>piranozę</strong> (D-glukopiranoza) albo 5-członową <strong>furanozę</strong> (D-fruktofuranoza). Przy zamianie wzoru Fischera na <strong>wzór Hawortha</strong> grupy z <em>prawej</em> strony rysujemy <strong>w dół</strong>, a z <em>lewej</em> — <strong>w górę</strong> (w D-heksozach grupa $\\ce{-CH2OH}$ przy C5 jest skierowana <strong>w górę</strong>). Przy nowym asymetrycznym <strong>węglu anomerycznym</strong> (C1 w aldozach, C2 w ketozach) grupa $\\ce{-OH}$ skierowana <strong>w dół</strong> (<em>trans</em> względem $\\ce{-CH2OH}$) oznacza <strong>anomer $\\alpha$</strong>, a skierowana <strong>w górę</strong> (<em>cis</em>) — <strong>anomer $\\beta$</strong>. W roztworze ustala się równowaga między $\\alpha$-anomerem, formą łańcuchową i $\\beta$-anomerem (<strong>mutarotacja</strong>).",
          "Obecność wolnej grupy hemiacetalowej pozwala pierścieniowi otwierać się w roztworze zasadowym, dlatego glukoza oraz disacharydy <strong>maltoza</strong> ($\\alpha$-1,4), <strong>celobioza</strong> ($\\beta$-1,4) i <strong>laktoza</strong> ($\\beta$-1,4) redukują odczynniki Tollensa i Trommera (<strong>cukry redukujące</strong>). Co bardzo ważne w kluczu CKE: <strong>fruktoza również daje pozytywne próby Tollensa i Trommera</strong>! W środowisku zasadowym obu tych prób ulega ona odwracalnej <strong>izomeryzacji (epimeryzacji) przez pośredni enodiol</strong> do glukozy i mannozy, które mają grupę aldehydową. Natomiast w <strong>sacharozie</strong> wiązanie $\\alpha$-1,2-$\\beta$-glikozydowe blokuje oba węgle anomeryczne (C1 glukozy i C2 fruktozy) — brak wolnego hemiacetalu czyni sacharozę <strong>cukrem nieredukującym</strong> (dopiero kwasowa hydroliza uwalnia redukującą mieszaninę równomolową glukozy i fruktozy). Aby odróżnić aldozę (glukozę) od ketozy (fruktozy), stosuje się <strong>wodę bromową ($\\ce{Br2_{(aq)}}$)</strong> w środowisku słabo kwaśnym/obojętnym, gdzie nie zachodzi przemiana enodiolowa: $\\ce{Br2}$ utlenia wyłącznie glukozę do kwasu D-glukonowego, nie reagując z fruktozą. $$[Utlenianie aldozy wodą bromową vs kwasowa hydroliza sacharozy | Odróżnianie glukozy od fruktozy]\\ce{C5H11O5-CHO + Br2 + H2O -> C5H11O5-COOH + 2 HBr} \\qquad \\ce{C12H22O11 + H2O ->[\\ce{H+}] C6H12O6\\;(glukoza) + C6H12O6\\;(fruktoza)}$$",
          "Polisacharydy <strong>skrobia</strong> i <strong>celuloza</strong> są polikondensatami D-glukozy o identycznym wzorze przybliżonym $(C_6H_{10}O_5)_n$, lecz zupełnie innych właściwościach wynikających z geometrii wiązań glikozydowych. <strong>Skrobia</strong> składa się z reszt $\\alpha$-D-glukopiranozy: nierozgałęzionej, spiralnej <strong>amylozy</strong> (wiązania $\\alpha$-1,4) i rozgałęzionej <strong>amylopektyny</strong> (wiązania $\\alpha$-1,4 oraz $\\alpha$-1,6). Spirala amylozy zamyka cząsteczki jodu z płynu Lugola ($\\ce{I2}$ w $\\ce{KI}$), dając <strong>ciemnogranatowe zabarwienie (próba jodowa)</strong>, które znika po ogrzaniu (rozwinięcie helisy) i wraca po ochłodzeniu. <strong>Celuloza</strong> zbudowana jest z liniowych łańcuchów $\\beta$-D-glukozy połączonych wiązaniami <strong>$\\beta$-1,4-glikozydowymi</strong>, co tworzy sztywne włókna wzmocnione wiązaniami wodorowymi, nierozpuszczalne w wodzie, niedające próby jodowej i nietrawione przez enzymy amylolityczne człowieka.",
          "W zadaniach z <strong>polimerów</strong> kluczowe jest bezbłędne rozróżnienie dwóch mechanizmów syntezy. <strong>Polimeryzacja addycyjna</strong> polega na otwarciu wiązań wielokrotnych $\\pi$ monomerów nienasyconych bez żadnych produktów ubocznych (skład elementarny polimeru i monomeru są identyczne, np. <strong>PE</strong> z etenu, <strong>PP</strong> z propenu, <strong>PVC</strong> z chloroetenu, <strong>PTFE/teflon</strong> z tetrafluoroetenu). <strong>Polikondensacja</strong> polega na reakcji grup funkcyjnych monomerów dwufunkcyjnych z odszczepieniem drobnocząsteczkowego produktu ubocznego (zwykle wody $\\ce{H2O}$): tak powstają poliamidy (np. <strong>nylon-6,6</strong> z heksano-1,6-diaminy i kwasu heksanodiowego) oraz poliestry (np. <strong>PET</strong> z etano-1,2-diolu i kwasu tereftalowego). $$[Polimeryzacja PVC vs polikondensacja poliamidu nylon-6,6 | Addycja vs kondensacja]\\ce{n CH2=CHCl -> -(-CH2-CHCl-)_n-} \\qquad \\ce{n H2N-(CH2)6-NH2 + n HOOC-(CH2)4-COOH -> -(-NH-(CH2)6-NH-CO-(CH2)4-CO-)_n- + 2n H2O}$$",
        ],
        comparisonMatrix: {
          title: "Klasyfikacja sacharydów i wyniki obowiązkowych testów CKE",
          headers: [
            "Sacharyd",
            "Budowa / wiązanie glikozydowe",
            "Próba Trommera i Tollensa (T)",
            "Woda bromowa Br₂(aq) i płyn Lugola",
          ],
          rows: [
            [
              "D-glukoza",
              "Aldoheksoza (wolny hemiacetal przy C1)",
              "Pozytywna (lustro Ag / ceglasty Cu₂O ↓)",
              "Odbarwia Br₂(aq) → kwas glukonowy; Lugol: brak zmian",
            ],
            [
              "D-fruktoza",
              "Ketoheksoza (enodiol w zasadzie!)",
              "Pozytywna (epimeryzacja w OH⁻ do glukozy/mannozy)",
              "Nie odbarwia Br₂(aq) (brak reakcji); Lugol: brak zmian",
            ],
            [
              "Maltoza / Laktoza",
              "Disacharydy (α-1,4 / β-1,4) — wolny C1",
              "Pozytywna (cukry redukujące)",
              "Brak wyraźnej reakcji z Lugolem",
            ],
            [
              "Sacharoza",
              "Disacharyd (α-1,2-β) — oba węgle anomeryczne zajęte",
              "Negatywna na gorąco (na zimno tylko szafir!)",
              "Nie odbarwia Br₂(aq); po hydrolizie H⁺ staje się redukująca",
            ],
            [
              "Skrobia vs Celuloza",
              "Polisacharydy: α-1,4/α-1,6 vs β-1,4",
              "Negatywna (praktycznie nieredukujące)",
              "Płyn Lugola: skrobia = ciemnogranatowa; celuloza = brak zmian",
            ],
          ],
          caption:
            "Wszystkie wielohydroksylowe sacharydy (nawet sacharoza) tworzą szafirowy roztwór z Cu(OH)₂ na zimno, ale tylko cukry redukujące strącają Cu₂O po ogrzaniu.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Odróżnianie glukozy (aldozy) od fruktozy (ketozy) wodą bromową",
          scenario:
            "W dwóch nieoznakowanych probówkach znajdują się wodne roztwory glukozy (1) oraz fruktozy (2). Do obu probówek dodano po kilka kropel pomarańczowobrunatnej wody bromowej Br₂(aq) w temperaturze pokojowej i lekko wstrząśnięto.",
          researchProblem:
            "Możliwość wykorzystania łagodnego utleniacza (wody bromowej) do odróżnienia aldoheksozy (glukozy) od izomerycznej ketoheksozy (fruktozy).",
          hypothesis:
            "Woda bromowa w temperaturze pokojowej utlenia grupę aldehydową glukozy do karboksylowej z odbarwieniem roztworu, natomiast nie reaguje z grupą ketonową fruktozy.",
          independentVariable:
            "Rodzaj grupy karbonylowej w badanym monosacharydzie (aldoza glukoza vs ketoza fruktoza).",
          dependentVariable:
            "Odbarwienie pomarańczowobrunatnej wody bromowej oraz spadek pH roztworu w wyniku powstawania HBr.",
          controlSetup:
            "Probówka 2 z roztworem fruktozy i taką samą objętością wody bromowej w temperaturze pokojowej.",
          expectedConclusion:
            "Obserwacje: w probówce 1 roztwór wody bromowej odbarwia się (staje się bezbarwny), natomiast w probówce 2 zabarwienie wody bromowej utrzymuje się bez zmian. Wniosek: woda bromowa jednoznacznie odróżnia glukozę od fruktozy, czego nie potrafi próba Trommera ani Tollensa.",
        },
        workedExamples: [
          {
            title:
              "Przykład 1: Stopień polimeryzacji i bilans masy w polikondensacji PET",
            taskPrompt:
              "Politereftalan etylenu (PET) otrzymano z kwasu tereftalowego ($M = 166\\text{ g/mol}$) oraz etano-1,2-diolu ($M = 62\\text{ g/mol}$). Oblicz średnią liczbę powtarzalnych merów $n$ w łańcuchu PET o średniej masie molowej $\\overline{M} = 38\\,418\\text{ g/mol}$ (uwzględnij grupy końcowe $-\\text{H}$ i $-\\text{OH}$ albo oblicz masę pojedynczego meru).",
            givenAndEquation:
              "$\\ce{n HOOC-C6H4-COOH + n HO-CH2CH2-OH -> H-[-OOC-C6H4-COOCH2CH2-]_n-OH + (2n-1) H2O}$",
            steps: [
              "Wyznaczamy masę molową jednego powtarzalnego meru $-\\text{OOC}-\\text{C}_6\\text{H}_4-\\text{COOCH}_2\\text{CH}_2-$ (od sumy mas obu monomerów odejmujemy $2\\text{ mole}\\,\\ce{H2O}$, czyli $2 \\cdot 18 = 36\\text{ g/mol}$): $M_{\\text{meru}} = 166 + 62 - 36 = 192\\text{ g/mol}$.",
              "Uwzględniając końcową cząsteczkę wody ($18\\text{ g/mol}$) dla pełnego bilansu łańcucha: $\\overline{M} = 192n + 18 = 38\\,418\\text{ g/mol}$.",
              "Rozwiązujemy równanie: $192n = 38\\,400 \\implies n = \\frac{38\\,400}{192} = 200$.",
            ],
            finalAnswer:
              "Średni stopień polikondensacji (liczba merów w łańcuchu PET) wynosi <strong>$n = 200$</strong> ($M_{\\text{meru}} = 192\\text{ g/mol}$).",
          },
          {
            title:
              "Przykład 2: Identyfikacja czterech sacharydów (glukoza, fruktoza, sacharoza, skrobia)",
            taskPrompt:
              "Cztery probówki zawierają wodne roztwory: glukozy, fruktozy, sacharozy i skrobi. Przedstaw najkrótszy ciąg trzech prób pozwalający zidentyfikować zawartość każdej probówki.",
            givenAndEquation:
              "Test 1: płyn Lugola ($\\ce{I2}$/KI). Test 2: próba Trommera ($\\ce{Cu(OH)2}$, $T$). Test 3: woda bromowa ($\\ce{Br2(aq)}$).",
            steps: [
              "Do świeżych próbek ze wszystkich probówek dodajemy kroplę płynu Lugola: ciemnogranatowe zabarwienie pojawia się wyłącznie w probówce ze <strong>skrobią</strong>.",
              "Z pozostałymi trzema roztworami wykonujemy próbę Trommera na gorąco: jedynym roztworem nie dającym ceglastoczerwonego osadu $\\ce{Cu2O}$ jest nieredukująca <strong>sacharoza</strong>.",
              "Dwa pozostałe cukry redukujące (glukoza i fruktoza) badamy wodą bromową: odbarwienie zachodzi wyłącznie z <strong>glukozą</strong>, a z <strong>fruktozą</strong> brak zmian.",
            ],
            finalAnswer:
              "Płyn Lugola wykrywa <strong>skrobię</strong>, próba Trommera wyklucza <strong>sacharozę</strong>, a woda bromowa rozdziela <strong>glukozę</strong> (odbarwia) od <strong>fruktozy</strong> (brak reakcji).",
          },
        ],
        keyTakeaways: [
          "W szeregu D we wzorze Hawortha grupa $\\ce{-CH2OH}$ przy C5 jest u góry; anomer $\\alpha$ ma anomeryczną grupę $\\ce{-OH}$ w dół (<em>trans</em>), a anomer $\\beta$ — w górę (<em>cis</em>).",
          "Glukoza, fruktoza (przez epimeryzację enodiolową w $\\ce{OH-}$), maltoza, celobioza i laktoza to cukry redukujące; sacharoza ($\\alpha$-1,2-$\\beta$), skrobia i celuloza są nieredukujące.",
          "Woda bromowa ($\\ce{Br2/H2O}$) odróżnia aldozę (glukoza odbarwia) od ketozy (fruktoza nie reaguje).",
          "Skrobia ma wiązania $\\alpha$-1,4/$\\alpha$-1,6 i barwi się od jodu na ciemnogranatowo (odwracalnie względem temperatury); celuloza ma wiązania $\\beta$-1,4 i nie barwi się od jodu.",
          "Polimeryzacja addycyjna nie tworzy produktów ubocznych (PE, PVC, PTFE), natomiast polikondensacja (PET, nylon-6,6) odszczepia małą cząsteczkę (np. $\\ce{H2O}$).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Fruktoza jako ketoza nie daje pozytywnej próby Trommera ani Tollensa, więc próba Trommera odróżnia glukozę od fruktozy.",
            correctAnswer:
              "W środowisku zasadowym prób Trommera i Tollensa fruktoza ulega <strong>epimeryzacji (izomeryzacji enodiolowej)</strong> do glukozy i mannozy, dając wynik pozytywny (ceglasty osad $\\ce{Cu2O}$ / lustro $\\ce{Ag}$); glukozę od fruktozy odróżnia się <strong>wodą bromową ($\\ce{Br2/H2O}$)</strong>.",
            examinerReason:
              "Traktowanie ketoz jako całkowicie nieredukujących w środowisku zasadowym obu klasycznych prób.",
          },
          {
            wrongAnswer:
              "W roztworze sacharozy z gorącym Cu(OH)₂ po chwili wytrąca się ceglastoczerwony osad Cu₂O.",
            correctAnswer:
              "Sacharoza na zimno z $\\ce{Cu(OH)2}$ tworzy <strong>szafirowy roztwór</strong> (ma sąsiednie grupy $\\ce{-OH}$), ale nawet po ogrzaniu <strong>nie strąca $\\ce{Cu2O}$</strong>, bo nie ma wolnej grupy hemiacetalowej i nie jest cukrem redukującym (dopiero po wcześniejszej hydrolizie kwasowej).",
            examinerReason:
              "Pomylenie tworzenia szafirowego kompleksu na zimno (cechy polioli i sacharydów) z redukcją Cu(OH)₂ do Cu₂O na gorąco.",
          },
          {
            wrongAnswer:
              "W polikondensacji 100 moli kwasu tereftalowego i 100 moli glikolu etylenowego masa otrzymanego polimeru PET jest równa sumie mas obu substratów.",
            correctAnswer:
              "W przeciwieństwie do polimeryzacji addycyjnej, w trakcie polikondensacji odszczepia się <strong>drobnocząsteczkowy produkt uboczny ($\\ce{H2O}$)</strong>, dlatego masa polimeru jest mniejsza o masę wydzielonej wody ($\\approx 2n\\,\\text{moli}\\,\\ce{H2O}$).",
            examinerReason:
              "Nieuwzględnienie ubytku masy na odszczepianą wodę w obliczeniach stechiometrycznych polikondensacji.",
          },
          {
            wrongAnswer:
              "Przewód pokarmowy człowieka bez problemu trawi celulozę, ponieważ podobnie jak skrobia składa się ona wyłącznie z cząsteczek D-glukozy.",
            correctAnswer:
              "O strawności decyduje geometria wiązania glikozydowego: enzymy człowieka (amylazy) hydrolizują wyłącznie <strong>wiązania $\\alpha$-glikozydowe skrobi</strong>, natomiast nie rozpoznają przestrzennych <strong>wiązań $\\beta$-1,4-glikozydowych celulozy</strong>.",
            examinerReason:
              "Ignorowanie roli konfiguracji α vs β przy węglu anomerycznym C1 w polisacharydach.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m10-l3-tf",
            type: "tf",
            statement:
              "Ogrzanie wodnego roztworu skrobi z kilkoma kroplami płynu Lugola powoduje zanik ciemnogranatowego zabarwienia, które powraca po ponownym ochłodzeniu roztworu.",
            isTrue: true,
            explanation:
              "Prawda — podczas ogrzewania helikalna struktura amylozy rozluźnia się i cząsteczki jodu opuszczają jej wnętrze (odbarwienie), a po ostudzeniu helisa odtwarza się i ponownie wiąże jod na ciemnogranatowo.",
          },
          {
            id: "chem-m10-l3-tf-2",
            type: "tf",
            statement:
              "Polimeryzacja tetrafluoroetenu do poli(tetrafluoroetenu) (PTFE, teflonu) jest przykładem reakcji polikondensacji przebiegającej z wydzieleniem gazowego fluorowodoru HF.",
            isTrue: false,
            explanation:
              "Fałsz — tetrafluoroeten (CF₂=CF₂) posiada wiązanie podwójne C=C i ulega polimeryzacji addycyjnej (rodnikowej) bez jakichkolwiek produktów ubocznych: n CF₂=CF₂ → −(−CF₂−CF₂−)ₙ−.",
          },
          {
            id: "chem-m10-l3-mcq",
            type: "mcq",
            question:
              "Która para monomerów tworzy w reakcji polikondensacji politereftalan etylenu (PET)?",
            options: [
              "Etano-1,2-diol oraz kwas benzeno-1,4-dikarboksylowy (tereftalowy)",
              "Eten oraz benzen wobec katalizatora kwasowego",
              "Heksano-1,6-diamina oraz kwas heksanodiowy",
              "Propano-1,2,3-triol oraz kwas stearynowy",
            ],
            correctIndex: 0,
            explanation:
              "PET to poliester otrzymywany w polikondensacji glikolu etylenowego (etano-1,2-diolu) z kwasem tereftalowym (benzeno-1,4-dikarboksylowym) z wydzieleniem wody. Heksano-1,6-diamina i kwas heksanodiowy tworzą poliamid (nylon-6,6).",
          },
          {
            id: "chem-m10-l3-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij na podstawie budowy wiązania glikozydowego, dlaczego maltoza wykazuje właściwości redukujące w próbie Tollensa, natomiast sacharoza takich właściwości nie posiada.",
            modelAnswer:
              "W cząsteczce maltozy dwie reszty glukozy połączone są wiązaniem $\\alpha$-1,4-glikozydowym, dzięki czemu drugi pierścień zachowuje <strong>wolną grupę hemiacetalową ($\\ce{-OH}$ przy węglu anomerycznym C1)</strong>, która może otworzyć się do wolnej grupy aldehydowej w środowisku zasadowym. W sacharozie <strong>wiązanie $\\alpha$-1,2-$\\beta$-glikozydowe łączy oba węgle anomeryczne</strong> (C1 glukozy i C2 fruktozy), przez co brak jest wolnej grupy hemiacetalowej i pierścienie nie mogą przejść w formę redukującą.",
            rubricChecklist: [
              "wskazano obecność wolnej grupy hemiacetalowej (wolnego węgla anomerycznego C1) w cząsteczce maltozy",
              "wskazano związanie obu węgli anomerycznych (wiązanie 1,2-glikozydowe) w cząsteczce sacharozy",
              "powiązano obecność/brak grupy hemiacetalowej z możliwością otwarcia pierścienia do formy redukującej (karbonylowej)",
            ],
          },
          {
            id: "chem-m10-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij i opisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Roztwór sacharozy podzielono na dwie probówki: do probówki 1 dodano od razu świeżego Cu(OH)₂ i ogrzano, a do probówki 2 najpierw dodano kilka kropel HCl(aq), ogrzano przez 3 minuty, następnie zobojętniono nadmiarem NaOH(aq), dodano Cu(OH)₂ i ponownie ogrzano. Opisz obserwacje w obu probówkach i wyjaśnij różnicę.",
            modelAnswer:
              "W probówce 1 na zimno powstaje szafirowy roztwór, a po ogrzaniu <strong>nie powstaje ceglastoczerwony osad $\\ce{Cu2O}$</strong>. W probówce 2 po ogrzaniu z $\\ce{Cu(OH)2}$ wytrąca się <strong>ceglastoczerwony osad $\\ce{Cu2O}$</strong>. Wyjaśnienie: kwas solny w probówce 2 przeprowadził <strong>hydrolizę wiązania glikozydowego sacharozy</strong>, uwalniając mieszaninę <strong>glukozy i fruktozy</strong> — oba te monosacharydy są cukrami redukującymi w próbie Trommera (zobojętnienie NaOH jest konieczne do uzyskania środowiska zasadowego).",
            rubricChecklist: [
              "opisano brak ceglastego osadu Cu₂O w probówce 1 oraz wytrącenie Cu₂O w probówce 2",
              "wskazano hydrolizę kwasową sacharozy do glukozy i fruktozy jako przyczynę zmiany",
              "wskazano właściwości redukujące uwolnionych monosacharydów (oraz rolę zobojętnienia NaOH)",
            ],
          },
          {
            id: "chem-m10-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Zapisz i określ",
            pointsLabel: "0–2 pkt",
            prompt:
              "Określ, czy wiązania przy węglu anomerycznym C1 w cząsteczce β-D-glukopiranozy skierowane są w górę czy w dół we wzorze Hawortha (dla grupy −OH i dla −H), oraz napisz równanie reakcji powstawania poliamidu nylon-6,6 z odpowiednich monomerów.",
            modelAnswer:
              "W $\\beta$-D-glukopiranozie grupa $\\ce{-CH2OH}$ przy C5 skierowana jest w górę, a dla anomeru $\\beta$ anomeryczna grupa <strong>$\\ce{-OH}$ przy C1 jest także skierowana w górę</strong> (<em>cis</em>), natomiast atom <strong>$-\\text{H}$ w dół</strong>. Równanie polikondensacji nylonu-6,6: $\\ce{n H2N-(CH2)6-NH2 + n HOOC-(CH2)4-COOH -> -(-NH-(CH2)6-NH-CO-(CH2)4-CO-)_n- + 2n H2O}$.",
            rubricChecklist: [
              "poprawnie określono położenie −OH (w górę) i −H (w dół) przy C1 w anomerze β-D-glukopiranozy",
              "użyto właściwych monomerów: heksano-1,6-diaminy i kwasu heksanodiowego",
              "zapisano zbilansowane równanie polikondensacji z wydzieleniem wody (2n H₂O lub (2n−1) H₂O)",
            ],
          },
        ],
        audioSummaryScript:
          "W zamkniętym pierścieniu glukozy we wzorze Hawortha szukasz węgla anomerycznego pierwszego. Gdy grupa hydroksylowa przy nim jest skierowana w dół, masz anomer alfa, a gdy w górę, anomer beta. Glukoza, fruktoza, maltoza i laktoza są redukujące w próbach Tollensa i Trommera, ale sacharoza ma zablokowane oba węgle anomeryczne i nie redukuje. Glukozę od fruktozy odróżnisz wodą bromową, która reaguje tylko z glukozą. Skrobia ma wiązania alfa i daje granatową próbę jodową, celuloza ma wiązania beta. Pamiętaj też o polimerach: polietylen powstaje przez addycję bez produktów ubocznych, a nylon i PET przez polikondensację z wydzieleniem wody.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Wzory Hawortha cukrów, sacharydy redukujące oraz polimery kondensacyjne",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Cyklizacja monosacharydów, odróżnianie glukozy od fruktozy i sacharozy",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m10-l4",
        title:
          "Wielka mapa prób charakterystycznych i wieloetapowych ciągów przemian organicznych i nieorganicznych CKE",
        estimatedMinutes: 22,
        examWeightLabel: "Pewniak CKE • 5–8 pkt",
        isFreePreview: false,
        figureId: "fig-chem-szlak-syntez-organicznych",
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-2-alkohole-fenole-aldehydy-i-ketony-proby-analityczne",
        relatedChapter: {
          label:
            "Alkohole, fenole, aldehydy i ketony — analityczne próby charakterystyczne",
          href: "/theory/chemia/chem3-czesc-2-alkohole-fenole-aldehydy-i-ketony-proby-analityczne",
        },
        summary:
          "Kompletny algorytm rozwiązywania wieloetapowych ciągów przemian organicznych i nieorganicznych CKE (bilans węgla, kontrola rozpuszczalnika i wydajności etapowej) oraz wielka mapa decyzyjna prób jakościowych (probówka 1 vs probówka 2).",
        coreExplanation: [
          "Rozwiązywanie wieloetapowego <strong>ciągu przemian CKE</strong> ($\\text{A} \\to \\text{B} \\to \\text{C} \\to \\text{D}$) rozpocznij zawsze od <strong>bilansu liczby atomów węgla</strong> i identyfikacji warunków nad strzałką. Gdy szkielet węglowy wydłuża się o $1\\text{ atom C}$, najczęstszym szlakiem jest substytucja halogenoalkanu cyjankiem potasu ($\\ce{R-X + KCN -> R-CN + KX}$) z następną hydrolizą kwasową do kwasu ($\\ce{R-COOH}$) lub redukcją do aminy ($\\ce{R-CH2NH2}$). Gdy szkielet skraca się o $1\\text{ atom C}$, szukaj dekarboksylacji soli sodowej kwasu z wodorotlenkiem sodu w obecności tlenku wapnia ($\\ce{R-COONa + NaOH ->[\\ce{CaO, T}] R-H + Na2CO3}$). Klasycznym pomostem nieorganiczno-organicznym CKE jest karbidowy szlak acetylenowy: $\\ce{CaCO3 ->[T] CaO ->[+\\ce{3 C},\\;T] CaC2 ->[+\\ce{2 H2O}] C2H2}$, z którego przez trimeryzację ($\\ce{3 C2H2 -> C6H6}$) wchodzi się w chemię aromatyczną albo przez hydratację Kuczerowa ($\\ce{H2O / Hg^2+, H+}$) w etanal. $$[Wydłużanie i skracanie łańcucha oraz pomost karbidowy CKE | Algorytm bilansu C]\\ce{R-Br ->[\\ce{KCN}] R-CN ->[\\ce{H3O+}] R-COOH} \\qquad \\ce{R-COONa + NaOH ->[\\ce{CaO, T}] R-H + Na2CO3} \\qquad \\ce{CaC2 + 2 H2O -> C2H2 ^ + Ca(OH)2}$$",
          "Przy identycznym szkielecie węglowym o kierunku przemiany decyduje <strong>rozpuszczalnik i katalizator</strong>: halogenoalkan z <strong>$\\ce{KOH_{(aq)}}$</strong> daje alkohol (substytucja $S_N$), natomiast z <strong>$\\ce{KOH}$ w etanolu na gorąco</strong> — alken (eliminacja $E$, reguła Zajcewa). W związkach aromatycznych (np. toluen, etylobenzen) brom lub chlor z <strong>$\\ce{FeCl3}$ / $\\ce{FeBr3}$</strong> wprowadza halogen do pierścienia (izomery <em>orto</em> i <em>para</em>, $S_E$), podczas gdy światło <strong>$h\\nu$</strong> i wysoka temperatura kierują podstawnik do łańcucha bocznego ($S_R$, dając np. $\\ce{C6H5CH2Cl}$). Łańcuch boczny dowolnego alkilobenzenu (o ile przy węglu benzylowym jest przynajmniej jeden atom $\\ce{H}$) utlenia się zakwaszonym $\\ce{KMnO4}$ na gorąco aż do grupy karboksylowej <strong>kwasu benzoesowego ($\\ce{C6H5COOH}$)</strong>.",
          "W <strong>wielkiej mapie identyfikacji jakościowej</strong> każdy odczynnik wyklucza całe grupy związków naraz: (1) <strong>$\\ce{NaHCO3_{(aq)}}$</strong> wydziela pęcherzyki $\\ce{CO2 ^}$ wyłącznie z kwasami karboksylowymi (brak reakcji z fenolem i alkoholami); (2) <strong>$\\ce{FeCl3_{(aq)}}$</strong> daje fioletowy kompleks tylko z fenolami i kwasem salicylowym (ale nie z aspiryną i nie z alkoholem benzylowym!); (3) <strong>$\\ce{Br2_{(aq)}}$ na zimno</strong> odbarwiają alkeny i alkiny (addycja bez $\\ce{HBr}$), fenol i anilina (biały osad $S_E$ + $\\ce{HBr}$) oraz aldozy (glukoza, bez reakcji z fruktozą); (4) <strong>świeży $\\ce{Cu(OH)2}$ na zimno</strong> daje szafirowy roztwór z poliolami i sacharydami, a fioletowy z peptydami ($\\ge 2$ wiązania peptydowe); po <strong>ogrzaniu</strong> strąca ceglastoczerwony osad $\\ce{Cu2O}$ z aldehydami, $\\ce{HCOOH}$ i cukrami redukującymi.",
          "W zadaniach łączonych z chemią <strong>nieorganiczną</strong> pamiętaj o czterech pewniakach obserwacyjnych CKE: <strong>amfoteryczność wodorotlenków</strong> $\\ce{Al(OH)3}$, $\\ce{Zn(OH)2}$ i $\\ce{Cr(OH)3}$ (białe/szarozielone osady roztwarzające się zarówno w $\\ce{HCl}$, jak i w nadmiarze $\\ce{NaOH}$ do kompleksów $\\ce{[Al(OH)4]-}$, $\\ce{[Zn(OH)4]^2-}$, w przeciwieństwie do nierozpuszczalnych w nadmiarze zasady $\\ce{Mg(OH)2}$ i $\\ce{Fe(OH)3}$), rozróżnienie <strong>$\\ce{Fe^2+}$</strong> (jasnozielony roztwór, odbarwia $\\ce{KMnO4/H+}$) od <strong>$\\ce{Fe^3+}$</strong> (brunatny osad z $\\ce{OH-}$, krwistoczerwony kompleks $\\ce{[Fe(SCN)]^2+}$ z $\\ce{KSCN}$), równowaga kwasowo-zasadowa chromianów ($\\ce{2 CrO4^2- (żółty) + 2 H+ <=> Cr2O7^2- (pomarańczowy) + H2O}$) oraz zależne od pH barwy produktów redukcji $\\ce{MnO4-}$ (bezbarwny $\\ce{Mn^2+}$ w kwasie, brunatny osad $\\ce{MnO2}$ w obojętnym, zielony $\\ce{MnO4^2-}$ w stężonej zasadzie). W zadaniach obliczeniowych na końcu ciągu przemian wydajność całkowita jest iloczynem wydajności kolejnych etapów: $W_{\\text{całk}} = W_1 \\cdot W_2 \\cdot \\ldots \\cdot W_k$.",
        ],
        comparisonMatrix: {
          title: "Wielka matryca decyzyjna prób charakterystycznych CKE (Organiczna + Nieorganiczna)",
          headers: [
            "Odczynnik i warunki",
            "Związki / jony reagujące pozytywnie",
            "Obserwacja w probówce pozytywnej",
            "Probówka kontrolna (pułapka CKE)",
          ],
          rows: [
            [
              "NaHCO₃(aq), temp. pokojowa",
              "Kwasy karboksylowe (RCOOH, aspiryna, HCOOH)",
              "Burzliwe wydzielanie pęcherzyków bezbarwnego gazu CO₂ ↑",
              "Fenol, alkohole, aminy, estry, aldehydy: brak zmian",
            ],
            [
              "FeCl₃(aq), temp. pokojowa",
              "Fenole, krezole, kwas salicylowy, salicylan metylu",
              "Intensywne fioletowe zabarwienie roztworu",
              "Aspiryna, alkohol benzylowy, cykloheksanol: brak fioletu",
            ],
            [
              "Świeży Cu(OH)₂ — zimno vs ogrzewanie",
              "Zimno: poliole (szafir), białka ≥3 aa (fiolet); Gorąco: RCHO, HCOOH, cukry redukujące",
              "Zimno: klarowny szafirowy/fioletowy roztwór; Gorąco: ceglasty osad Cu₂O ↓",
              "Sacharoza na gorąco nie strąca Cu₂O; ketony nie strącają Cu₂O",
            ],
            [
              "Br₂(aq), temp. pokojowa",
              "Alkeny/alkiny; fenol/anilina; aldozy (glukoza)",
              "Odbarwienie wody bromowej (+ biały osad tylko dla fenolu/aniliny)",
              "Alkan, benzen (brak katalizatora), fruktoza, ketony: brak odbarwienia",
            ],
            [
              "NaOH(aq) kroplami do nadmiaru",
              "Kationy amfoteryczne: Al³⁺, Zn²⁺, Cr³⁺",
              "Wytrącenie osadu, następnie całkowite roztworzenie w nadmiarze NaOH",
              "Mg²⁺, Fe³⁺, Cu²⁺: osad pozostaje nieroztworzony w nadmiarze NaOH",
            ],
          ],
          caption:
            "W każdym opisie doświadczenia CKE podaj jawnie obserwacje zarówno dla probówki z reakcją, jak i dla probówki kontrolnej bez zmian.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Rozróżnienie roztworu kwasu mrówkowego od kwasu octowego w dwustopniowej próbie z Cu(OH)₂",
          scenario:
            "W dwóch nieoznakowanych probówkach znajdują się 10-procentowe wodne roztwory kwasu mrówkowego (1) oraz kwasu octowego (2). Do obu probówek dodano świeżo strącony niebieski osad Cu(OH)₂, obserwowano zmiany na zimno, a następnie obie probówki ogrzano we wrzącej łaźni wodnej.",
          researchProblem:
            "Wpływ obecności ugrupowania aldehydowego w kwasie mrówkowym na zachowanie wobec świeżo strąconego Cu(OH)₂ podczas ogrzewania.",
          hypothesis:
            "Oba kwasy karboksylowe roztwarzają na zimno wodorotlenek miedzi(II) z utworzeniem niebieskiego roztworu soli, lecz tylko kwas mrówkowy po ogrzaniu redukuje jony miedzi(II) do ceglastoczerwonego tlenku miedzi(I).",
          independentVariable:
            "Obecność ugrupowania redukującego −CHO w cząsteczce kwasu (HCOOH vs CH₃COOH).",
          dependentVariable:
            "Wytrącenie ceglastoczerwonego osadu Cu₂O podczas ogrzewania roztworu powstałego na zimno.",
          controlSetup:
            "Probówka 2 z kwasem octowym i świeżym Cu(OH)₂ poddana identycznemu mieszaniu na zimno oraz ogrzewaniu przez ten sam czas.",
          expectedConclusion:
            "Obserwacje: na zimno w obu probówkach niebieski osad roztwarza się, tworząc klarowne jasnoniebieskie roztwory; po ogrzaniu tylko w probówce 1 wytrąca się ceglastoczerwony osad, a w probówce 2 brak osadu. Wniosek: HCOOH wykazuje zarówno właściwości kwasowe (zobojętnianie na zimno), jak i redukujące (redukcja Cu²⁺ na gorąco).",
        },
        workedExamples: [
          {
            title:
              "Przykład 1: Czteroetapowy ciąg przemian nieorganiczno-organicznych z bilansem wydajności",
            taskPrompt:
              "Przeprowadzono ciąg przemian: $\\ce{CaC2 ->[+2 H2O] A ->[kat.,\\;T] B ->[CH3Cl,\\;AlCl3] C ->[KMnO4,\\;H+,\\;T] D}$. Zidentyfikuj związki A, B, C i D oraz oblicz masę końcowego produktu D ($M = 122\\text{ g/mol}$), jeżeli użyto $128\\text{ g}$ czystego węgliku wapnia ($M = 64\\text{ g/mol}$), a wydajności kolejnych czterech etapów wyniosły odpowiednio $90\\%$, $50\\%$, $80\\%$ i $75\\%$.",
            givenAndEquation:
              "$n(\\ce{CaC2}) = \\frac{128}{64} = 2{,}00\\text{ mol}$. $\\ce{CaC2 + 2 H2O -> C2H2 ^ + Ca(OH)2}$; $\\ce{3 C2H2 -> C6H6}$; $\\ce{C6H6 + CH3Cl ->[AlCl3] C6H5CH3 + HCl}$; $\\ce{C6H5CH3 ->[KMnO4/H+,\\;T] C6H5COOH}$",
            steps: [
              "Identyfikujemy produkty: A to etyn ($\\ce{C2H2}$), B to benzen ($\\ce{C6H6}$, trimeryzacja 3 moli etynu daje 1 mol benzenu!), C to toluen ($\\ce{C6H5CH3}$), a D to kwas benzoesowy ($\\ce{C6H5COOH}$).",
              "Uwaga na stechiometrię etapu 2: $3\\text{ mole}\\,\\ce{C2H2} \\to 1\\text{ mol}\\,\\ce{C6H6} \\to 1\\text{ mol}\\,\\ce{C6H5CH3} \\to 1\\text{ mol}\\,\\ce{C6H5COOH}$. Z $2{,}00\\text{ mol}\\,\\ce{CaC2}$ teoretycznie powstaje $n_{\\text{teor}}(\\text{D}) = \\frac{2{,}00}{3}\\text{ mol}$.",
              "Uwzględniamy wydajność całkowitą: $W_{\\text{całk}} = 0{,}90 \\cdot 0{,}50 \\cdot 0{,}80 \\cdot 0{,}75 = 0{,}27$ ($27\\%$).",
              "Rzeczywista liczba moli i masa produktu D: $n_{\\text{rzecz}}(\\text{D}) = \\frac{2{,}00}{3} \\cdot 0{,}27 = 0{,}18\\text{ mol}$, skąd $m(\\text{D}) = 0{,}18 \\cdot 122 = 21{,}96\\text{ g}$ (ok. $22{,}0\\text{ g}$).",
            ],
            finalAnswer:
              "A: <strong>etyn</strong>, B: <strong>benzen</strong>, C: <strong>toluen</strong>, D: <strong>kwas benzoesowy</strong>; masa otrzymanego kwasu wynosi <strong>$21{,}96\\text{ g}$</strong>.",
          },
          {
            title:
              "Przykład 2: Identyfikacja 4 nieznanych próbek w jednym schemacie decyzyjnym CKE",
            taskPrompt:
              "Cztery nieoznakowane probówki zawierają wodne roztwory lub ciecze: propan-1-ol, kwas propanowy, fenol oraz propanal. Podaj minimalną sekwencję trzech prób z użyciem trzech odczynników ($\\ce{NaHCO3(aq)}$, $\\ce{FeCl3(aq)}$, odczynnik Tollensa), która jednoznacznie rozpozna wszystkie cztery probówki.",
            givenAndEquation:
              "Kolejność eliminacji: $\\ce{NaHCO3}$ $\\to$ kwas; $\\ce{FeCl3}$ $\\to$ fenol; $\\ce{[Ag(NH3)2]+}$ ($T$) $\\to$ aldehyd vs alkohol.",
            steps: [
              "Próba 1 ($\\ce{NaHCO3(aq)}$ na zimno): burzliwe wydzielanie $\\ce{CO2 ^}$ wskazuje wyłącznie <strong>kwas propanowy</strong> (pozostałe 3 probówki bez zmian).",
              "Próba 2 ($\\ce{FeCl3(aq)}$ na zimno do pozostałych trzech próbek): intensywne fioletowe zabarwienie pojawia się wyłącznie dla <strong>fenolu</strong>.",
              "Próba 3 (odczynnik Tollensa na gorąco do ostatnich dwóch próbek): srebrne lustro osadza się w probówce z <strong>propanalem</strong>, a w probówce z <strong>propan-1-olem</strong> nie obserwuje się zmian.",
            ],
            finalAnswer:
              "Kolejno identyfikujemy: <strong>kwas propanowy</strong> ($\\ce{NaHCO3}$), <strong>fenol</strong> ($\\ce{FeCl3}$), <strong>propanal</strong> (lustro Ag w próbie Tollensa) oraz <strong>propan-1-ol</strong> (brak reakcji we wszystkich trzech testach).",
          },
        ],
        keyTakeaways: [
          "W schematach syntez najpierw policz atomy węgla: przyrost o +1 C daje szlak $\\ce{R-X -> R-CN -> R-COOH}$, a ubytek −1 C daje dekarboksylacja $\\ce{R-COONa + NaOH}$.",
          "Pamiętaj o roli rozpuszczalnika i katalizatora: $\\ce{KOH/H2O}$ daje alkohol ($S_N$), $\\ce{KOH/etanol}$ na gorąco daje alken ($E$); $\\ce{Cl2/FeCl3}$ atakuje pierścień, a $\\ce{Cl2/h\\nu}$ łańcuch boczny.",
          "Tylko kwasy karboksylowe pienią się z $\\ce{NaHCO3}$; fenol i alkohole nie uwalniają $\\ce{CO2}$ z wodorowęglanu.",
          "W wieloetapowej syntezie wydajność całkowita jest iloczynem wydajności etapów ($W_{\\text{całk}} = W_1 \\cdot W_2 \\cdot \\ldots$), a w trimeryzacji $3\\,\\ce{C2H2 -> C6H6}$ stosunek molowy wynosi $3:1$.",
          "W każdym opisie doświadczenia CKE podaj obserwację dla OBU probówek (pozytywnej i kontrolnej bez zmian) oraz dokładne warunki procesu.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W zadaniu na odróżnienie propanalu od propanonu napisanie wyłącznie: „W probówce z propanalem wytrąca się ceglastoczerwony osad Cu₂O”.",
            correctAnswer:
              "Należy opisać <strong>obie probówki</strong>: „W probówce z propanalem niebieski osad $\\ce{Cu(OH)2}$ zanika i pojawia się ceglastoczerwony osad $\\ce{Cu2O}$, natomiast w probówce z propanonem <strong>nie obserwuje się ceglastoczerwonego osadu</strong> (zawartość pozostaje niebieska lub po silnym ogrzaniu czernieje)”.",
            examinerReason:
              "Zgodnie z zasadami oceniania CKE brak opisania wyniku w probówce kontrolnej skutkuje utratą punktu za obserwacje.",
          },
          {
            wrongAnswer:
              "Hydroliza halogenoalkanu (np. CH₃CH₂Cl) z KOH w roztworze etanolowym na gorąco daje alkohol (etanol).",
            correctAnswer:
              "Z KOH w <strong>roztworze wodnym</strong> zachodzi substytucja do alkoholu, natomiast KOH w <strong>roztworze alkoholowym (etanolowym) na gorąco</strong> wywołuje eliminację HCl z utworzeniem alkenu (etenu).",
            examinerReason:
              "Pominięcie roli rozpuszczalnika (woda vs alkohol) przy strzałce z KOH/NaOH w ciągach przemian organicznych.",
          },
          {
            wrongAnswer:
              "W dwuetapowej syntezie o wydajnościach etapów 80% i 70% całkowita wydajność procesu wynosi średnio 75%.",
            correctAnswer:
              "Wydajności kolejnych etapów się <strong>mnoży, a nie uśrednia</strong>: $W_{\\text{całk}} = 0{,}80 \\cdot 0{,}70 = 0{,}56$ (czyli <strong>$56\\%$</strong>).",
            examinerReason:
              "Obliczanie średniej arytmetycznej wydajności etapowych zamiast ich iloczynu w wieloetapowym schemacie syntezy.",
          },
          {
            wrongAnswer:
              "Reakcja toluenu z chlorem w obecności światła (hν) prowadzi głównie do powstania mieszaniny o-chlorotoluenu i p-chlorotoluenu.",
            correctAnswer:
              "W obecności światła $h\\nu$ zachodzi rodnikowa substytucja w <strong>łańcuchu bocznym</strong> (powstaje chlorek benzylu $\\ce{C6H5CH2Cl}$); podstawienie w pierścieniu (<em>orto</em>/<em>para</em>) wymaga katalizatora kwasu Lewisa (<strong>$\\ce{FeCl3}$ bez dostępu światła</strong>).",
            examinerReason:
              "Pomylenie warunków substytucji elektrofilowej w pierścieniu (FeCl₃) z substytucją rodnikową w grupie metylowej (hν).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m10-l4-tf",
            type: "tf",
            statement:
              "Ogrzewanie 2-chlorobutanu z alkoholowym roztworem KOH prowadzi głównie do powstania butan-2-olu w wyniku reakcji substytucji nukleofilowej.",
            isTrue: false,
            explanation:
              "Fałsz — alkoholowy (etanolowy) roztwór KOH na gorąco powoduje reakcję eliminacji (dehydrohalogenowania) z utworzeniem głównie but-2-enu (reguła Zajcewa); alkohol powstaje przy użyciu wodnego roztworu KOH/NaOH.",
          },
          {
            id: "chem-m10-l4-tf-2",
            type: "tf",
            statement:
              "Zakwaszenie żółtego roztworu chromianu(VI) potasu K₂CrO₄ powoduje przesunięcie równowagi w stronę pomarańczowych jonów dichromianowych(VI) Cr₂O₇²⁻ bez zmiany stopnia utlenienia chromu.",
            isTrue: true,
            explanation:
              "Prawda — reakcja 2 CrO₄²⁻ + 2 H⁺ ⇌ Cr₂O₇²⁻ + H₂O jest odwracalną reakcją kwasowo-zasadową (kondensacji), w której chrom zachowuje stopień utlenienia +VI po obu stronach równania.",
          },
          {
            id: "chem-m10-l4-mcq",
            type: "mcq",
            question:
              "W czterech probówkach znajdują się wodne roztwory lub ciekłe próbki: glicerolu, kwasu octowego, fenolu oraz etanalu. Który pojedynczy odczynnik pozwala bezpośrednio po jego dodaniu w temperaturze pokojowej zidentyfikować wyłącznie kwas octowy spośród pozostałych trzech próbek?",
            options: [
              "Wodorowęglan sodu NaHCO₃(aq) — burzliwe wydzielanie CO₂ zachodzi wyłącznie z kwasem octowym",
              "Chlorek żelaza(III) FeCl₃ — fioletowy roztwór powstaje wyłącznie z kwasem octowym",
              "Woda bromowa Br₂(aq) — biały osad powstaje wyłącznie z kwasem octowym",
              "Metaliczny sód Na — wodór wydziela się wyłącznie z kwasem octowym",
            ],
            correctIndex: 0,
            explanation:
              "Z podanej czwórki tylko kwas octowy jest mocniejszy od H₂CO₃ i wypiera CO₂ z NaHCO₃ (fenol, glicerol i etanal nie pienią się z NaHCO₃). FeCl₃ wykryje fenol, Br₂(aq) strąci osad z fenolem i odbarwi się z etanalem, a sód reaguje z trzema pierwszymi.",
          },
          {
            id: "chem-m10-l4-open",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–3 pkt",
            prompt:
              "Masz dwie nieoznakowane probówki z wodnymi roztworami soli: AlCl₃ oraz MgCl₂. Zaprojektuj jednoetapowe doświadczenie z użyciem jednego odczynnika dodawanego kroplami aż do nadmiaru, które pozwoli je odróżnić. Podaj odczynnik, obserwacje w obu probówkach oraz zapisz równania reakcji zachodzące w probówce z AlCl₃ (formy jonowe skrócone).",
            modelAnswer:
              "Odczynnik: <strong>wodny roztwór $\\ce{NaOH}$</strong> (dodawany kroplami do nadmiaru). Obserwacje: w obu probówkach początkowo wytrącają się białe, galaretowate osady; po dodaniu nadmiaru $\\ce{NaOH}$ <strong>biały osad w probówce z $\\ce{AlCl3}$ całkowicie się roztwarza</strong> (klarowny roztwór), natomiast w probówce z $\\ce{MgCl2}$ <strong>biały osad pozostaje nieroztworzony</strong>. Równania dla $\\ce{AlCl3}$: $\\ce{Al^3+ + 3 OH- -> Al(OH)3 v}$ oraz $\\ce{Al(OH)3 + OH- -> [Al(OH)4]-}$.",
            rubricChecklist: [
              "wskazano roztwór NaOH (lub KOH) dodawany aż do nadmiaru",
              "opisano wytrącenie białych osadów w obu probówkach i roztworzenie osadu w nadmiarze zasady tylko dla AlCl₃",
              "zapisano oba poprawne równania jonowe skrócone: strącenia Al(OH)₃ i utworzenia kompleksu [Al(OH)₄]⁻",
            ],
          },
          {
            id: "chem-m10-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Zidentyfikuj i zapisz",
            pointsLabel: "0–3 pkt",
            prompt:
              "Dany jest ciąg przemian z wydłużeniem łańcucha węglowego: bromoetan →(KCN) A →(H₂O, H⁺) B →(CH₃OH, H₂SO₄, T) C. Podaj nazwy systematyczne związków A, B i C oraz zapisz równanie reakcji przemiany B w C.",
            modelAnswer:
              "A: <strong>propanonitryl</strong> ($\\ce{CH3CH2CN}$); B: <strong>kwas propanowy</strong> ($\\ce{CH3CH2COOH}$); C: <strong>propanian metylu</strong> ($\\ce{CH3CH2COOCH3}$). Równanie reakcji B $\\to$ C (estryfikacja Fischera): $\\ce{CH3CH2COOH + CH3OH <=>[\\ce{H2SO4 (stęż.)},\\;T] CH3CH2COOCH3 + H2O}$.",
            rubricChecklist: [
              "poprawnie uwzględniono przyrost o 1 atom węgla (A = propanonitryl, B = kwas propanowy)",
              "poprawnie zidentyfikowano ester C jako propanian metylu",
              "zapisano zbilansowane i odwracalne równanie estryfikacji z H₂O po stronie produktów",
            ],
          },
          {
            id: "chem-m10-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "W dwóch probówkach znajdują się wodne roztwory siarczanu(VI) żelaza(II) FeSO₄ oraz siarczanu(VI) żelaza(III) Fe₂(SO₄)₃. Zaprojektuj doświadczenie z użyciem zakwaszonego roztworu KMnO₄ lub roztworu KSCN, opisując obserwacje w obu probówkach i zapisując równanie jonowe skrócone dla reakcji pozytywnej.",
            modelAnswer:
              "Przy użyciu <strong>roztworu tiocyjanianu potasu $\\ce{KSCN}$</strong>: w probówce z $\\ce{Fe2(SO4)3}$ pojawia się intensywne <strong>krwistoczerwone zabarwienie</strong>, natomiast w probówce z $\\ce{FeSO4}$ nie obserwuje się krwistoczerwonego zabarwienia. Równanie jonowe (uproszczony zapis kompleksu CKE): $\\ce{Fe^3+ + SCN- -> [Fe(SCN)]^2+}$ (alternatywnie z $\\ce{KMnO4/H+}$: fioletowy roztwór odbarwia się tylko z $\\ce{Fe^2+}$, wg $\\ce{MnO4- + 5 Fe^2+ + 8 H+ -> Mn^2+ + 5 Fe^3+ + 4 H2O}$).",
            rubricChecklist: [
              "wskazano jednoznaczny odczynnik (KSCN(aq) lub zakwaszony KMnO₄(aq))",
              "opisano precyzyjnie obserwacje dla obu probówek (pozytywną oraz brak zmiany w probówce kontrolnej)",
              "zapisano poprawne i zbilansowane równanie jonowe skrócone dla wybranego testu",
            ],
          },
        ],
        audioSummaryScript:
          "W wieloetapowych schematach maturalnych patrz najpierw na liczbę atomów węgla oraz rozpuszczalnik nad strzałką. Wodorotlenek potasu w wodzie zamienia halogenek w alkohol, ale w etanolu na gorąco daje alken. Gdy przybywa jeden węgiel, szukaj cyjanku potasu i hydrolizy do kwasu. W doświadczeniach odróżniających pamiętaj o czterech pewniakach: wodorowęglan sodu pieni się tylko z kwasami karboksylowymi, chlorek żelaza trzy barwi na fioletowo fenole, wodorotlenek miedzi dwa na zimno daje szafir z poliolami i fiolet z białkami, a na gorąco ceglasty osad z aldehydami. Zawsze opisuj obserwację w obu probówkach, także tam, gdzie nic się nie zmienia.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Wieloetapowy szlak syntez organicznych oraz projektowanie doświadczeń",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2022 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2022-maj-f2015",
            taskHint: "Ciągi przemian aromatycznych i identyfikacja osadów amfoterycznych",
          },
        ],
      }),
    ],
  },
];
