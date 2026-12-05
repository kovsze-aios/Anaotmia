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

export const CHEM_MODULY_7_8: SportNotesModule[] = [
  {
    id: "chem-mod-7",
    title: "Moduł 7: Reakcje Redoks i Elektrochemia",
    isFreePreview: false,
    lessons: [
      makeChemLesson({
        id: "chem-m7-l1",
        title:
          "Stopnie utlenienia (nieorganiczne i organiczne), utleniacz/reduktor, dysproporcjonowanie i synproporcjonowanie",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 2–4 pkt w każdym arkuszu",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-9-reakcje-redoks-stopnie-utlenienia-dysproporcjonowanie-i-bilans",
        relatedChapter: {
          label: "Reakcje redoks, stopnie utlenienia i bilans (Chemia 2)",
          href: "/theory/chemia/chem2-czesc-9-reakcje-redoks-stopnie-utlenienia-dysproporcjonowanie-i-bilans",
        },
        summary:
          "Reguły wyznaczania stopni utlenienia w związkach nieorganicznych (nadtlenki, wodorki metali, wiązania S–S) i cząsteczkach organicznych metodą elektroujemności wiązań oraz rozpoznawanie ról redoks, dysproporcjonowania i synproporcjonowania.",
        coreExplanation: [
          "<strong>Stopień utlenienia (SU)</strong> jest formalnym ładunkiem atomu w drobinie przy założeniu czysto jonowego podziału wszystkich par wiążących na korzyść atomu o wyższej elektroujemności (Paulina). W związkach nieorganicznych stosujemy hierarchię reguł: pierwiastki wolne mają <strong>0</strong>, fluor zawsze <strong>−I</strong>, metale 1. grupy <strong>+I</strong>, 2. grupy <strong>+II</strong>, wodór zwykle <strong>+I</strong> (wyjątek: wodorki metali, np. $\\ce{NaH}$, $\\ce{CaH2}$, gdzie H ma <strong>−I</strong>), a tlen zwykle <strong>−II</strong> (wyjątki: nadtlenki $\\ce{H2O2}$, $\\ce{Na2O2}$ z O na <strong>−I</strong>, ponadtlenek $\\ce{KO2}$ z O na <strong>−1/2</strong> oraz $\\ce{OF2}$ z O na <strong>+II</strong>). Dla anionów o wiązaniach homoatomowych (np. $\\ce{S2O3^2-}$, $\\ce{S4O6^2-}$) średni SU siarki może być ułamkowy lub różny dla atomu centralnego i skrajnego, co w CKE opisuje się oddzielnie dla każdego atomu lub jako wartość średnią.",
          "W chemii organicznej każdy atom węgla rozlicza się indywidualnie na podstawie <strong>wiązanych sąsiadów</strong>: wiązanie C–C daje wkład <strong>0</strong>, każde wiązanie z atomem mniej elektroujemnym (np. C–H) daje <strong>−1</strong> dla atomu C, a każde wiązanie z atomem bardziej elektroujemnym (O, N, X, S) daje <strong>+1</strong> dla atomu C. Pozwala to bezbłędnie śledzić utlenianie alkoholi do aldehydów/ketonów i kwasów karboksylowych, bez błędu uśredniania po całej cząsteczce. $$[Stopnie utlenienia węgla w szeregu utleniania | metoda podziału wiązań]\\underset{\\text{SU(C) = } -\\text{IV}}{\\ce{CH4}} \\longrightarrow \\underset{-\\text{II}}{\\ce{CH3OH}} \\longrightarrow \\underset{0}{\\ce{HCHO}} \\longrightarrow \\underset{+\\text{II}}{\\ce{HCOOH}} \\longrightarrow \\underset{+\\text{IV}}{\\ce{CO2}}$$",
          "<strong>Utleniacz</strong> przyjmuje elektrony i ulega <strong>redukcji</strong> (jego SU maleje), natomiast <strong>reduktor</strong> oddaje elektrony i ulega <strong>utlenieniu</strong> (jego SU rośnie). W zadaniach CKE kluczowe jest odróżnienie definicji drobiny pełniącej funkcję utleniacza (cały jon lub cząsteczka, np. $\\ce{MnO4-}$ albo $\\ce{H2O2}$) od atomu pierwiastka zmieniającego stopień utlenienia (np. atom Mn na +VII). Szczególnymi typami reakcji redoks są <strong>dysproporcjonowanie</strong> (ten sam pierwiastek z jednego pośredniego SU jednocześnie rośnie i maleje, tworząc dwa różne produkty) oraz <strong>synproporcjonowanie</strong> (ten sam pierwiastek z dwóch różnych SU — niższego i wyższego — przechodzi w jeden wspólny stopień utlenienia). $$[Dysproporcjonowanie i synproporcjonowanie | kluczowe schematy CKE]\\ce{Cl2^0 + 2 OH- -> Cl^{-I}- + Cl^{+I}O- + H2O} \\qquad | \\qquad \\ce{2 H2S^{-II} + S^{+IV}O2 -> 3 S^0 v + 2 H2O}$$",
        ],
        keyTakeaways: [
          "W nadtlenkach (H₂O₂, Na₂O₂, BaO₂) tlen ma stopień utlenienia −I, a w wodorkach metali (NaH, LiAlH₄) wodór ma −I.",
          "Stopień utlenienia atomu węgla w związkach organicznych wyznaczaj lokalnie dla każdego atomu C osobno (C–H: −1, C–C: 0, C–O/N/X: +1).",
          "Utleniacz ulega redukcji (SU spada), reduktor ulega utlenieniu (SU rośnie); w dysproporcjonowaniu ta sama drobina jest jednocześnie utleniaczem i reduktorem.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W tiosiarczanie sodu Na₂S₂O₃ oba atomy siarki mają identyczny stopień utlenienia +II, dlatego w reakcji z kwasem nie dochodzi do dysproporcjonowania.",
            correctAnswer:
              "Średni stopień utlenienia siarki w jonie S₂O₃²⁻ wynosi +II, ale strukturalnie atom centralny ma +VI (lub +IV według konwencji), a siarka tiolowa −II; w środowisku kwasowym jon ulega dysproporcjonowaniu do S⁰ i SO₂ (+IV).",
            examinerReason:
              "Mylenie średniego stopnia utlenienia ze stopniami indywidualnymi nierównocennych atomów prowadzi do błędnej interpretacji reakcji rozkładu tiosiarczanu.",
          },
          {
            wrongAnswer:
              "W reakcji rozkładu termicznego CaCO₃ → CaO + CO₂ wapń nie zmienia stopnia utlenienia, ale węgiel utlenia się do CO₂.",
            correctAnswer:
              "Rozkład węglanu wapnia nie jest reakcją redoks — w CaCO₃ oraz w CO₂ węgiel ma ten sam stopień utlenienia +IV, a tlen w obu produktach zachowuje −II.",
            examinerReason:
              "Częsty błąd w zadaniach selekcyjnych („wskaż reakcję redoks”): utożsamianie każdej reakcji z wydzieleniem gazu lub rozkładem termicznym z procesem utleniania-redukcji.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m7-l1-tf",
            type: "tf",
            statement:
              "W cząsteczce kwasu octowego (CH₃COOH) stopień utlenienia atomu węgla grupy metylowej wynosi −III, a atomu węgla grupy karboksylowej +III.",
            isTrue: true,
            explanation:
              "Prawda — węgiel grupy CH₃ tworzy trzy wiązania C–H (−3) i jedno C–C (0), więc SU = −III; węgiel grupy COOH ma trzy wiązania z atomami tlenu (+3) i jedno C–C (0), czyli SU = +III.",
          },
          {
            id: "chem-m7-l1-mcq",
            type: "mcq",
            question:
              "Które z poniższych równań przedstawia reakcję synproporcjonowania?",
            options: [
              "2 H₂O₂ → 2 H₂O + O₂",
              "IO₃⁻ + 5 I⁻ + 6 H⁺ → 3 I₂ + 3 H₂O",
              "3 NO₂ + H₂O → 2 HNO₃ + NO",
              "2 KMnO₄ + 5 H₂O₂ + 3 H₂SO₄ → K₂SO₄ + 2 MnSO₄ + 5 O₂ + 8 H₂O",
            ],
            correctIndex: 1,
            explanation:
              "W reakcji IO₃⁻ (+V) z I⁻ (−I) jod z dwóch różnych stopni utlenienia przechodzi w jeden wspólny stopień 0 w cząsteczce I₂ — jest to klasyczne synproporcjonowanie (rozkład H₂O₂ i reakcja NO₂ z wodą to dysproporcjonowanie, a reakcja KMnO₄ z H₂O₂ to klasyczny redoks między dwoma różnymi pierwiastkami).",
          },
          {
            id: "chem-m7-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyznacz i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyznacz stopnie utlenienia atomów węgla C-1 (przy grupie −OH) i C-2 w cząsteczce propan-1-olu (CH₃CH₂CH₂OH) oraz określ, jaką funkcję (utleniacza czy reduktora) pełni ten alkohol podczas reakcji z zakwaszonym roztworem KMnO₄.",
            modelAnswer:
              "W propan-1-olu atom C-1 (z grupą −OH) tworzy jedno wiązanie C–O (+1), dwa wiązania C–H (−2) oraz jedno C–C (0), więc jego stopień utlenienia wynosi −I; atom C-2 ma dwa wiązania C–H (−2) i dwa C–C (0), zatem jego stopień utlenienia wynosi −II. Podczas reakcji z KMnO₄ atom C-1 ulega utlenieniu do kwasu karboksylowego (SU wzrasta z −I do +III), wobec czego propan-1-ol pełni funkcję reduktora.",
            rubricChecklist: [
              "podano poprawny stopień utlenienia C-1 równy −I oraz C-2 równy −II",
              "wskazano wzrost stopnia utlenienia atomu C-1 podczas utleniania do aldehydu/kwasu karboksylowego",
              "jednoznacznie określono propan-1-ol jako reduktor",
            ],
          },
        ],
        audioSummaryScript:
          "Stopnie utlenienia w związkach nieorganicznych wyznaczasz hierarchicznie, pamiętając o klasycznych pułapkach maturalnych: tlen w nadtlenkach ma minus jeden, a wodór w wodorkach metali również minus jeden. W cząsteczkach organicznych nigdy nie uśredniaj węgla, lecz analizuj każdy atom węgla osobno na podstawie elektroujemności sąsiadów. Wiązanie węgiel-węgiel daje zero, węgiel-wodór minus jeden, a wiązanie z tlenem, azotem lub fluorowcem plus jeden. Zapamiętaj też różnicę między dysproporcjonowaniem, gdy jeden stopień utlenienia rozpada się na dwa różne, a synproporcjonowaniem, gdy dwa różne stopnie łączą się we wspólny produkt.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint: "Zad. 22: ustalanie stopni utlenienia technetu i analiza reakcji redoks",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint: "Zad. 6: rozkład nadtlenku wodoru jako reakcja dysproporcjonowania",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m7-l2",
        title:
          "Bilans jonowo-elektronowy redoks krok po kroku (KMnO₄, K₂Cr₂O₇, H₂O₂ w różnych środowiskach)",
        estimatedMinutes: 18,
        examWeightLabel: "Pewniak CKE • 2–3 pkt w każdym arkuszu",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-9-reakcje-redoks-stopnie-utlenienia-dysproporcjonowanie-i-bilans",
        relatedChapter: {
          label: "Reakcje redoks, stopnie utlenienia i bilans (Chemia 2)",
          href: "/theory/chemia/chem2-czesc-9-reakcje-redoks-stopnie-utlenienia-dysproporcjonowanie-i-bilans",
        },
        summary:
          "Algorytm bilansu połówkowego w środowisku kwasowym (H⁺/H₃O⁺, H₂O), zasadowym (OH⁻, H₂O) oraz obojętnym, produkty redukcji KMnO₄, K₂Cr₂O₇ i podwójna rola H₂O₂ wraz z zapisem równań jonowych i cząsteczkowych.",
        coreExplanation: [
          "W zadaniach CKE bilans <strong>jonowo-elektronowy (połówkowy)</strong> jest bezpieczniejszy od metody stopni utlenienia, ponieważ automatycznie wymusza poprawną stechiometrię jonów $\\ce{H+}$ (lub $\\ce{H3O+}$), $\\ce{OH-}$ i cząsteczek $\\ce{H2O}$. Procedura obejmuje cztery kroki: (1) rozbicie na półreakcję utleniania i redukcji z zachowaniem form jonowych mocnych elektrolitów, (2) zbilansowanie atomów innych niż O i H, (3) wyrównanie tlenu i wodoru zgodnie ze środowiskiem, (4) wyrównanie ładunku elektronami i zsumowanie po pomnożeniu przez najmniejszą wspólną wielokrotność elektronów.",
          "W <strong>środowisku kwasowym</strong> nadmiar tlenu po jednej stronie wiążemy jonami $\\ce{H+}$ (powstaje $\\ce{H2O}$), czyli brakujący tlen uzupełniamy wodą, a nadmiar wodoru — jonami $\\ce{H+}$. W <strong>środowisku zasadowym</strong> każdy brakujący atom tlenu uzupełniamy dwoma jonami $\\ce{OH-}$ po stronie niedoboru, dopisując jedną cząsteczkę $\\ce{H2O}$ po stronie przeciwnej (albo dodajemy $\\ce{H2O}$ po stronie o większej liczbie O i $\\ce{2 OH-}$ po przeciwnej). Manganian(VII) potasu ($\\ce{KMnO4}$) zachowuje się skrajnie zależnie od pH: w środowisku kwasowym odbarwia się do bezbarwnego/jasnoróżowego $\\ce{Mn^2+}$ (5 e⁻), w obojętnym wytrąca brunatny osad $\\ce{MnO2}$ (3 e⁻), a w silnie zasadowym daje szmaragdowozielony jon $\\ce{MnO4^2-}$ (1 e⁻). $$[Redukcja MnO₄⁻ w trzech środowiskach | zmiana barw CKE]\\begin{aligned} \\text{pH } \\lt 7:&\\quad \\ce{MnO4- + 8 H+ + 5 e- -> Mn^2+ + 4 H2O} \\\\ \\text{pH } \\approx 7:&\\quad \\ce{MnO4- + 2 H2O + 3 e- -> MnO2 v + 4 OH-} \\\\ \\text{pH } \\gt 7:&\\quad \\ce{MnO4- + e- -> MnO4^2-} \\end{aligned}$$",
          "Dichromian(VI) potasu ($\\ce{K2Cr2O7}$, pomarańczowy) w środowisku kwasowym redukuje się do zielonych jonów $\\ce{Cr^3+}$ (wymiana <strong>6 e⁻</strong> na jeden jon $\\ce{Cr2O7^2-}$!). W środowisku zasadowym jony $\\ce{Cr2O7^2-}$ przechodzą w żółte chromiany(VI) $\\ce{CrO4^2-}$ (bez zmiany SU), natomiast chrom(III) tworzy hydroksokompleks $\\ce{[Cr(OH)4]-}$ lub $\\ce{[Cr(OH)6]^3-}$, co często łączy się z działaniem utleniającym $\\ce{H2O2}$ (utlenianie $\\ce{Cr(III) -> CrO4^2-}$). $$[K₂Cr₂O₇ i podwójna rola H₂O₂ | pułapki CKE]\\ce{Cr2O7^2- + 14 H+ + 6 e- -> 2 Cr^3+ + 7 H2O} \\qquad | \\qquad \\ce{H2O2 -> O2 ^ + 2 H+ + 2 e-} \\;\\text{(jako reduktor)}$$",
          "Nadtlenek wodoru ($\\ce{H2O2}$, tlen na −I) pełni funkcję <strong>utleniacza</strong> wobec słabszych reduktorów (np. $\\ce{Fe^2+}$, $\\ce{I-}$, $\\ce{SO3^2-}$, $\\ce{Cr(OH)4-}$), redukując się do $\\ce{H2O}$ (lub $\\ce{OH-}$ w zasadzie), oraz funkcję <strong>reduktora</strong> wobec silnych utleniaczy ($\\ce{MnO4-}$, $\\ce{Cr2O7^2-}$ w kwasie, $\\ce{Cl2}$), kiedy zawsze wydziela się gazowy tlen $\\ce{O2}$ (SU rośnie z −I do 0). Podczas zapisu równania jonowego skróconego pamiętaj o wykreśleniu jonów obserwatorów ($\\ce{K+}$, $\\ce{Na+}$, $\\ce{SO4^2-}$) oraz o redukcji wspólnych $\\ce{H2O}$ i $\\ce{H+}/\\ce{OH-}$ po obu stronach strzałki.",
        ],
        keyTakeaways: [
          "KMnO₄ daje Mn²⁺ w kwasie (5 e⁻), brunatny osad MnO₂ w środowisku obojętnym (3 e⁻) i zielony MnO₄²⁻ w silnej zasadzie (1 e⁻).",
          "Jeden jon Cr₂O₇²⁻ przyjmuje 6 elektronów, przechodząc w dwa jony Cr³⁺ (barwa zmienia się z pomarańczowej na zieloną).",
          "Gdy H₂O₂ działa jako reduktor (np. wobec KMnO₄), produktem utlenienia jest zawsze bezbarwny gaz — tlen O₂.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W równaniu jonowym skróconym dla reakcji KMnO₄ z Na₂SO₃ w środowisku kwasowym zapisujemy: 2 MnO₄⁻ + 5 SO₃²⁻ + 3 H₂SO₄ → 2 Mn²⁺ + 5 SO₄²⁻ + 3 H₂O + 3 SO₄²⁻.",
            correctAnswer:
              "W zapisie jonowym skróconym wszystkie mocne elektrolity występują jako jony, a jony obserwatorów (K⁺, Na⁺, SO₄²⁻ z kwasu) pomija się: 2 MnO₄⁻ + 5 SO₃²⁻ + 6 H⁺ → 2 Mn²⁺ + 5 SO₄²⁻ + 3 H₂O.",
            examinerReason:
              "Pozostawienie niezdysocjowanego H₂SO₄ lub jonów K⁺/Na⁺ w równaniu jonowym skróconym skutkuje 0 pkt w kluczu CKE.",
          },
          {
            wrongAnswer:
              "W środowisku zasadowym reakcję Cr³⁺ z H₂O₂ bilansujemy za pomocą jonów H⁺ po stronie produktów, a na końcu zamieniamy je na H₂O.",
            correctAnswer:
              "W środowisku zasadowym w równaniu nie mogą występować wolne jony H⁺ — zarówno półreakcje, jak i równanie sumaryczne bilansujemy wyłącznie przy użyciu jonów OH⁻ oraz cząsteczek H₂O: 2 [Cr(OH)₄]⁻ + 3 H₂O₂ + 2 OH⁻ → 2 CrO₄²⁻ + 8 H₂O.",
            examinerReason:
              "Obecność jonów H⁺ w równaniu opisującym reakcję w roztworze alkalicznym jest błędem merytorycznym dyskwalifikującym odpowiedź.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m7-l2-tf",
            type: "tf",
            statement:
              "W środowisku obojętnym podczas redukcji jonów MnO₄⁻ za pomocą siarczanu(IV) sodu wytrąca się brunatny osad MnO₂, a pH roztworu spada wskutek powstawania jonów H⁺.",
            isTrue: false,
            explanation:
              "Fałsz — redukcja MnO₄⁻ w środowisku obojętnym (MnO₄⁻ + 2 H₂O + 3 e⁻ → MnO₂ + 4 OH⁻) generuje jony wodorotlenkowe OH⁻, dlatego pH roztworu rośnie (odczyn staje się zasadowy).",
          },
          {
            id: "chem-m7-l2-mcq",
            type: "mcq",
            question:
              "Ile moli elektronów wymienia się podczas całkowitej redukcji 1 mola jonów Cr₂O₇²⁻ w reakcji z jonami I⁻ w środowisku kwasowym (produkty: Cr³⁺ i I₂)?",
            options: [
              "3 mole elektronów",
              "6 moli elektronów",
              "2 mole elektronów",
              "12 moli elektronów",
            ],
            correctIndex: 1,
            explanation:
              "W jonie Cr₂O₇²⁻ znajdują się dwa atomy chromu na +VI stopniu utlenienia. Każdy z nich przyjmuje 3 elektrony, przechodząc w Cr³⁺, więc na 1 mol Cr₂O₇²⁻ przypada łącznie 2 × 3 = 6 moli elektronów (utleniających 6 moli I⁻ do 3 moli I₂).",
          },
          {
            id: "chem-m7-l2-open",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Napisz w formie jonowej skróconej równania obu procesów połówkowych (utleniania i redukcji) oraz równanie sumaryczne reakcji jonów MnO₄⁻ z nadtlenkiem wodoru H₂O₂ w środowisku zakwaszonym kwasem siarkowym(VI).",
            modelAnswer:
              "Utlenianie: H₂O₂ → O₂ + 2 H⁺ + 2 e⁻ (×5). Redukcja: MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (×2). Równanie sumaryczne: 2 MnO₄⁻ + 5 H₂O₂ + 6 H⁺ → 2 Mn²⁺ + 5 O₂ + 8 H₂O.",
            rubricChecklist: [
              "poprawne równanie półreakcji utleniania H₂O₂ do O₂ z uwzględnieniem 2 H⁺ i 2 e⁻",
              "poprawne równanie półreakcji redukcji MnO₄⁻ do Mn²⁺ z udziałem 8 H⁺ i 5 e⁻",
              "prawidłowo zbilansowane równanie sumaryczne bez nadmiarowych jonów H⁺ po prawej stronie i bez jonów obserwatorów",
            ],
          },
        ],
        audioSummaryScript:
          "Bilans jonowo-elektronowy zawsze zaczynaj od określenia środowiska reakcji. W środowisku kwasowym brakujący tlen uzupełniasz cząsteczkami wody, a wodór jonami wodorowymi. W środowisku zasadowym używasz wyłącznie jonów wodorotlenowych oraz wody, nigdy nie zostawiaj tam jonów wodorowych. Pamiętaj o trójcy produktów manganianu siedem potasu: bezbarwny kation manganu dwa plus w kwasie, brunatny tlenek manganu cztery w wodzie obojętnej i zielony anion manganianowy sześć w silnej zasadzie. Z kolei nadtlenek wodoru w reakcji z silniejszym utleniaczem sam staje się reduktorem i wydziela czysty tlen.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint: "Zad. 21: jonowy bilans redoks utleniania tiosiarczanu za pomocą chloru",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2015 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2015-maj-f2015",
            taskHint: "Zad. 23: reakcja KMnO₄ z kwasem szczawiowym w środowisku kwasowym",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m7-l3",
        title:
          "Szereg napięciowy metali, reakcje z kwasami nieutleniającymi i utleniającymi (HNO₃, H₂SO₄ stęż.)",
        estimatedMinutes: 16,
        examWeightLabel: "Pewniak CKE • 2–3 pkt w części nieorganicznej",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-3-elektrochemia-szereg-napieciowy-ogniwa-i-korozja",
        relatedChapter: {
          label: "Szereg napięciowy metali, ogniwa i korozja (Chemia 2)",
          href: "/theory/chemia/chem2-czesc-3-elektrochemia-szereg-napieciowy-ogniwa-i-korozja",
        },
        summary:
          "Przewidywanie kierunku reakcji wypierania metali z soli na podstawie standardowych potencjałów E°, rozróżnianie kwasów nieutleniających (HCl, H₂SO₄ rozc.) od utleniających (HNO₃ stęż./rozc., H₂SO₄ stęż.) oraz zjawisko pasywacji.",
        coreExplanation: [
          "<strong>Szereg napięciowy metali</strong> porządkuje układy redoks $\\ce{M^{n+}/M}$ według rosnącego standardowego potencjału redukcji $E^\\circ$. Im niższy (bardziej ujemny) potencjał $E^\\circ$ ma metal, tym silniejszym jest <strong>reduktorem</strong> i tym łatwiej oddaje elektrony. Zasada przewidywania reakcji brzmi: <strong>metal o niższym potencjale $E^\\circ$ wypiera z roztworu soli jony metalu o wyższym potencjale $E^\\circ$</strong> (np. płytka Zn wrzucona do roztworu $\\ce{CuSO4}$ roztwarza się, pokrywając nalotem miedzi, bo $E^\\circ_{\\ce{Zn^2+/Zn}} = -0{,}76\\text{ V} \\lt E^\\circ_{\\ce{Cu^2+/Cu}} = +0{,}34\\text{ V}$). Uwaga na metale bardzo aktywne (np. Na, K, Ca): w roztworze wodnym reagują one gwałtownie przede wszystkim z wodą, wypierając wodór i strącając wodorotlenek drugiego metalu zamiast czystego metalu.",
          "<strong>Kwasy nieutleniające</strong> ($\\ce{HCl}$, $\\ce{HBr}$, rozcieńczony $\\ce{H2SO4}$, $\\ce{CH3COOH}$) utleniają metale wyłącznie za pomocą jonów $\\ce{H3O+}$ ($E^\\circ_{\\ce{2H+/H2}} = 0{,}00\\text{ V}$). Dlatego reagują z nimi <strong>tylko metale o potencjale $E^\\circ \\lt 0\\text{ V}$</strong> (leżące przed wodorem, np. Mg, Zn, Fe, Al), a produktem gazowym jest zawsze wodór $\\ce{H2}$. Żelazo z kwasem solnym przechodzi wyłącznie na <strong>+II</strong> stopień utlenienia ($\\ce{FeCl2}$), a metale szlachetne i półszlachetne (Cu, Ag, Hg, Au, Pt) z takimi kwasami nie reagują.",
          "<strong>Kwasy utleniające</strong> — azotowy(V) $\\ce{HNO3}$ oraz stężony siarkowy(VI) $\\ce{H2SO4}$ na gorąco — zawierają znacznie silniejszy utleniacz niż jon $\\ce{H3O+}$ (anion $\\ce{NO3-}$ lub cząsteczka $\\ce{H2SO4}$). Reagują one także z metalami o $E^\\circ \\gt 0\\text{ V}$ (jak Cu, Ag, Hg — z wyjątkiem Au i Pt, które roztwarza dopiero woda królewska), lecz <strong>nigdy nie wydzielają wodoru</strong>. W reakcji ze stężonym $\\ce{HNO3}$ powstaje brunatny gaz $\\ce{NO2}$, z rozcieńczonym $\\ce{HNO3}$ bezbarwny $\\ce{NO}$ (utleniający się na powietrzu do $\\ce{NO2}$), a ze stężonym $\\ce{H2SO4}$ na gorąco drażniący $\\ce{SO2}$ (metale bardzo aktywne jak Zn czy Mg potrafią redukować rozcieńczony $\\ce{HNO3}$ nawet do $\\ce{NH4NO3}$ lub $\\ce{N2O}$, a $\\ce{H2SO4}$ do $\\ce{H2S}$). $$[Miedź z kwasami utleniającymi | brak wydzielania H₂]\\begin{aligned} \\ce{Cu + 4 HNO3(stęż.)} &\\ce{-> Cu(NO3)2 + 2 NO2 ^ + 2 H2O} \\\\ \\ce{3 Cu + 8 HNO3(rozc.)} &\\ce{-> 3 Cu(NO3)2 + 2 NO ^ + 4 H2O} \\\\ \\ce{Cu + 2 H2SO4(stęż.)} &\\ce{->[T] CuSO4 + SO2 ^ + 2 H2O} \\end{aligned}$$",
          "Kluczowym wyjątkiem maturalnym jest <strong>pasywacja</strong>: metale takie jak <strong>Al, Fe, Cr</strong> (oraz Ni) po zanurzeniu w <strong>stężonym $\\ce{HNO3}$ lub stężonym $\\ce{H2SO4}$ na zimno</strong> pokrywają się szczelną, nierozpuszczalną warstewką tlenków, która zatrzymuje reakcję. W rozcieńczonych kwasach lub po ogrzaniu w stężonym $\\ce{H2SO4}$ warstewka ulega zniszczeniu i metal roztwarza się z przejściem żelaza na +III stopień utlenienia.",
        ],
        keyTakeaways: [
          "Metal wypiera z roztworu soli jony innego metalu tylko wtedy, gdy ma od niego niższy potencjał standardowy E°.",
          "Metale o E° > 0 V (np. Cu, Ag) nie reagują z HCl ani z rozcieńczonym H₂SO₄, natomiast reagują z HNO₃ oraz ze stężonym H₂SO₄ na gorąco — bez wydzielania H₂.",
          "Al, Fe i Cr ulegają pasywacji w stężonym HNO₃ oraz stężonym H₂SO₄ na zimno; po ogrzaniu ze stężonym H₂SO₄ żelazo utlenia się do Fe³⁺.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Do roztworu CuSO₄ wrzucono kawałek metalicznego sodu, w wyniku czego na dnie naczynia osadziła się czysta miedź: 2 Na + CuSO₄ → Na₂SO₄ + Cu.",
            correctAnswer:
              "Sód w roztworze wodnym reaguje najpierw gwałtownie z wodą (2 Na + 2 H₂O → 2 NaOH + H₂), a powstające jony OH⁻ strącają niebieski osad Cu(OH)₂ — czysta miedź nie powstaje.",
            examinerReason:
              "Litowce i wapniowce o bardzo ujemnym potencjale wypierają w pierwszej kolejności wodór z wody, dlatego nie nadają się do redukcji kationów metali z roztworów wodnych.",
          },
          {
            wrongAnswer:
              "Żelazo reaguje z kwasem solnym z wydzieleniem wodoru, tworząc chlorek żelaza(III): 2 Fe + 6 HCl → 2 FeCl₃ + 3 H₂.",
            correctAnswer:
              "Jony H⁺ z HCl są zbyt słabym utleniaczem, aby utlenić żelazo do Fe³⁺; produktem reakcji jest chlorek żelaza(II): Fe + 2 HCl → FeCl₂ + H₂.",
            examinerReason:
              "E°(Fe³⁺/Fe²⁺) = +0,77 V przewyższa E°(2H⁺/H₂) = 0,00 V, więc jon wodorowy utlenia żelazo wyłącznie do Fe²⁺ (dopiero Cl₂ lub HNO₃ dają Fe³⁺).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m7-l3-tf",
            type: "tf",
            statement:
              "W temperaturze pokojowej płytka glinowa zanurzona w stężonym kwasie azotowym(V) nie ulega widocznemu roztwarzaniu z powodu pasywacji.",
            isTrue: true,
            explanation:
              "Prawda — Al, Fe oraz Cr pokrywają się w zimnym stężonym HNO₃ (i zimnym stężonym H₂SO₄) zwartą warstewką pasywnego tlenku, która chroni metal przed dalszym atakiem kwasu.",
          },
          {
            id: "chem-m7-l3-mcq",
            type: "mcq",
            question:
              "Do dwóch probówek z opiłkami srebra dolano: do probówki I — kwas solny (HCl), a do probówki II — stężony kwas azotowy(V) (HNO₃). Jakie obserwacje zanotowano?",
            options: [
              "W obu probówkach wydzielił się bezbarwny gaz (odpowiednio H₂ i NO).",
              "W probówce I brak objawów reakcji, a w probówce II roztworzenie srebra i wydzielenie brunatnego gazu.",
              "W probówce I wydzielił się wodór, a w probówce II srebro uległo pasywacji.",
              "W obu probówkach nie zaobserwowano żadnych zmian, ponieważ srebro jest metalem szlachetnym.",
            ],
            correctIndex: 1,
            explanation:
              "Srebro ma E° = +0,80 V (> 0 V), więc nie wypiera wodoru z kwasu nieutleniającego HCl (probówka I — brak zmian), natomiast reaguje ze stężonym HNO₃, dając rozpuszczalny AgNO₃ i brunatny gaz NO₂.",
          },
          {
            id: "chem-m7-l3-open",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Dany jest zbiór trzech metali: Mg, Fe, Cu (E° kolejno: −2,37 V; −0,44 V; +0,34 V). Zaproponuj jedno doświadczenie z użyciem wyłącznie jednego wodnego roztworu wybranego z {HCl, CuSO₄, FeSO₄}, które pozwoli jednoznacznie odróżnić żelazo od miedzi, oraz zapisz równanie zachodzącej reakcji w formie jonowej skróconej.",
            modelAnswer:
              "Do dwóch probówek z próbkami badanych metali dodajemy kwas solny HCl (lub roztwór CuSO₄). W probówce z żelazem wydzielają się pęcherzyki bezbarwnego gazu (H₂), a roztwór przyjmuje jasnozieloną barwę (Fe + 2 H⁺ → Fe²⁺ + H₂), natomiast w probówce z miedzią nie zachodzą żadne zmiany, ponieważ E°(Cu²⁺/Cu) > E°(2H⁺/H₂).",
            rubricChecklist: [
              "wskazano właściwy odczynnik różnicujący (HCl albo CuSO₄(aq))",
              "podano jednoznaczne obserwacje dla żelaza (wydzielanie gazu / zmiana barwy / nalot miedzi) oraz brak reakcji dla miedzi",
              "zapisano poprawne równanie jonowe skrócone (Fe + 2 H⁺ → Fe²⁺ + H₂ lub Fe + Cu²⁺ → Fe²⁺ + Cu)",
            ],
          },
        ],
        audioSummaryScript:
          "Szereg napięciowy metali działa według prostej zasady: metal o niższym potencjale standardowym jest silniejszym reduktorem i wypiera z soli jony metalu o wyższym potencjale. Wyjątkiem są bardzo aktywne metale pierwszej i drugiej grupy, które w wodzie najpierw wypierają wodór z samej wody. Pamiętaj o ostrym podziale kwasów. Kwasy nieutleniające, jak chlorowodorowy, reagują tylko z metalami o potencjale ujemnym i wydzielają wodór. Kwasy utleniające, czyli azotowy pięć oraz gorący stężony siarkowy sześć, roztwarzają nawet miedź i srebro, ale nigdy nie dają wodoru, lecz tlenki azotu lub dwutlenek siarki. Glin, żelazo i chrom w zimnych kwasach stężonych pasywują.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2021 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2021-maj-f2015",
            taskHint: "Zad. 19: reakcja pierwiastka ze stężonym H₂SO₄ na gorąco",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2022 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2022-maj-f2015",
            taskHint: "Zad. 13–14: ustalanie kolejności aktywności metali w szeregu napięciowym",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m7-l4",
        title:
          "Ogniwa galwaniczne (schemat, anoda/katoda, SEM, korozja) i elektroliza roztworów oraz stopionych soli",
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 2–4 pkt (SEM lub elektroliza)",
        isFreePreview: false,
        figureId: "fig-chem-ogniwo-daniella-i-elektroliza",
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-10-elektroliza-stopionych-soli-i-roztworow-wodnych-prawa-faradaya",
        relatedChapter: {
          label: "Elektroliza stopionych soli, roztworów i prawa Faradaya (Chemia 2)",
          href: "/theory/chemia/chem2-czesc-10-elektroliza-stopionych-soli-i-roztworow-wodnych-prawa-faradaya",
        },
        summary:
          "Zapis schematu ogniwa, rola klucza elektrolitycznego, obliczanie SEM, odwrotna biegunowość w elektrolizie, kolejność wyładowywania jonów z udziałem wody oraz obliczenia z użyciem stałej Faradaya (F = 96 500 C/mol).",
        coreExplanation: [
          "W każdym urządzeniu elektrochemicznym (zarówno w ogniwie, jak i w elektrolizerze) definicja procesów na elektrodach jest niezmienna: <strong>anoda to miejsce utleniania</strong>, a <strong>katoda to miejsce redukcji</strong> (zapamiętaj skrót: <em>A–U, K–R</em>). W <strong>ogniwie galwanicznym</strong> (np. ogniwie Daniella) zachodzi reakcja samorzutna ($\\Delta G \\lt 0$): anodą jest elektroda o niższym potencjale $E^\\circ$ i ma znak <strong>ujemny (−)</strong>, ponieważ oddaje elektrony do obwodu zewnętrznego, a katodą jest elektroda o wyższym potencjale i ma znak <strong>dodatni (+)</strong>. Zapis schematyczny ogniwa umieszczamy zawsze od anody do katody (podwójna kreska oznacza klucz elektrolityczny wyrównujący ładunek przez migrację jonów), a siłę elektromotoryczną obliczamy ze wzoru $\\text{SEM} = E^\\circ_{\\text{kat}} - E^\\circ_{\\text{an}} \\gt 0$. $$[Ogniwo Daniella | zapis schematu i SEM]\\ce{(-) Zn(s) | Zn^{2+}(aq) || Cu^{2+}(aq) | Cu(s) (+)} \\qquad \\text{SEM} = +0{,}34\\text{ V} - (-0{,}76\\text{ V}) = 1{,}10\\text{ V}$$",
          "<strong>Korozja elektrochemiczna</strong> to samorzutne mikroogniwo powstające na powierzchni metalu w obecności elektrolitu: przy styku dwóch metali (np. Fe i Cu w wilgotnym powietrzu) metal o niższym $E^\\circ$ (żelazo) staje się anodą i koroduje, chroniąc miedź; odwrotnie, przy powłoce cynkowej na stali (ochrona protektorowa) koroduje cynk ($E^\\circ = -0{,}76\\text{ V}$), chroniąc żelazo nawet po zarysowaniu powłoki.",
          "<strong>Elektroliza</strong> to proces wymuszony przez zewnętrzne źródło prądu stałego ($\\Delta G \\gt 0$), w którym <strong>znaki elektrod odwracają się</strong>: katoda (redukcja) jest połączona z biegunem <strong>ujemnym (−)</strong>, a anoda (utlenianie) z biegunem <strong>dodatnim (+)</strong>. W stopionych solach (np. stopiony $\\ce{NaCl}$) nie ma wody, więc na katodzie redukuje się kation metalu ($\\ce{Na+ + e- -> Na}$), a na anodzie utlenia się anion ($\\ce{2 Cl- -> Cl2 + 2 e-}$). W <strong>roztworach wodnych</strong> na elektrodach obojętnych (Pt, C) konkuruje woda: na katodzie redukują się kationy metali o $E^\\circ \\ge E^\\circ_{\\ce{Zn^2+/Zn}}$ lub zbliżonym/wyższym (w tym $\\ce{Cu^2+}$, $\\ce{Ag+}$, a także $\\ce{H+}$), natomiast kationy metali bardzo aktywnych (1. i 2. grupa, $\\ce{Al^3+}$) <strong>nie ulegają redukcji</strong> — zamiast nich redukuje się woda z wydzieleniem $\\ce{H2}$ i $\\ce{OH-}$. Na anodzie utleniają się łatwo $\\ce{I-}$, $\\ce{Br-}$, $\\ce{Cl-}$ (mimo wyższego potencjału dla $\\ce{Cl2}$ zachodzi nadnapięcie tlenu), natomiast aniony reszt kwasów tlenowych ($\\ce{SO4^2-}$, $\\ce{NO3-}$, $\\ce{PO4^3-}$) i $\\ce{F-}$ nie utleniają się — utlenia się woda z wydzieleniem $\\ce{O2}$ i $\\ce{H+}$. $$[Elektroliza wodnego roztworu NaCl vs CuSO₄ | elektrody Pt]\\begin{aligned} \\ce{NaCl(aq)}:\\;& \\text{K(-): } \\ce{2 H2O + 2 e- -> H2 ^ + 2 OH-},\\quad \\text{A(+): } \\ce{2 Cl- -> Cl2 ^ + 2 e-} \\\\ \\ce{CuSO4(aq)}:\\;& \\text{K(-): } \\ce{Cu^2+ + 2 e- -> Cu},\\quad \\text{A(+): } \\ce{2 H2O -> O2 ^ + 4 H+ + 4 e-} \\end{aligned}$$",
          "Do obliczeń stechiometrycznych elektrolizy stosujemy ładunek elektryczny $Q = I \\cdot t$ (w kulombach $\\text{C} = \\text{A} \\cdot \\text{s}$) oraz <strong>stałą Faradaya</strong> $F \\approx 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$, która odpowiada ładunkowi 1 mola elektronów. Liczbę moli elektronów $n_{\\text{e}^-} = \\frac{I \\cdot t}{F}$ wstawiamy wprost do proporcji z półreakcji katodowej lub anodowej (np. wydzielenie 1 mola $\\ce{Cu}$ z $\\ce{Cu^2+}$ wymaga 2 moli elektronów, a 1 mola $\\ce{O2}$ z wody — 4 moli elektronów).",
        ],
        keyTakeaways: [
          "Zawsze: Anoda = Utlenianie, Katoda = Redukcja. W ogniwie Anoda (−), Katoda (+); w elektrolizie Katoda (−), Anoda (+).",
          "W roztworach wodnych kationy metali 1. i 2. grupy oraz Al³⁺ nie redukują się na katodzie — zamiast nich z wody wydziela się H₂ i rosną jony OH⁻.",
          "Aniony kwasów tlenowych (np. SO₄²⁻, NO₃⁻) oraz F⁻ nie utleniają się na anodzie — z wody powstaje tlen O₂ i zakwaszenie H⁺.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Podczas elektrolizy wodnego roztworu K₂SO₄ na katodzie wydziela się potas, a na anodzie siarka lub SO₂.",
            correctAnswer:
              "Ani jony K⁺, ani aniony SO₄²⁻ nie biorą udziału w procesach elektrodowych — w praktyce zachodzi elektroliza wody: na katodzie (−) wydziela się H₂ (odczyn zasadowy), a na anodzie (+) wydziela się O₂ (odczyn kwasowy).",
            examinerReason:
              "Pominięcie potencjałów wody prowadzi do błędnych produktów elektrolizy soli mocnych zasad i kwasów tlenowych.",
          },
          {
            wrongAnswer:
              "Aby z roztworu CuSO₄ wydzieliło się na katodzie 0,5 mola miedzi, przez elektrolizer musi przepłynąć ładunek 0,5 F = 48 250 C.",
            correctAnswer:
              "Redukcja jednego mola jonów Cu²⁺ do Cu wymaga 2 moli elektronów (Cu²⁺ + 2 e⁻ → Cu), więc na 0,5 mola Cu potrzeba 1,0 mol elektronów, czyli 1 F = 96 500 C.",
            examinerReason:
              "Zapominanie o współczynniku stechiometrycznym elektronów z w wartościowości jonu przy przeliczaniu ładunku Faradaya.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m7-l4-tf",
            type: "tf",
            statement:
              "W ogniwie galwanicznym podczas jego pracy masa anody zazwyczaj maleje (jeśli stanowi ją roztwarzający się metal), a elektrony płyną w obwodzie zewnętrznym od anody (−) do katody (+).",
            isTrue: true,
            explanation:
              "Prawda — na anodzie zachodzi utlenianie metalu do kationów przechodzących do roztworu, a uwolnione elektrony wędrują drutem do katody (+), gdzie redukują depolaryzator.",
          },
          {
            id: "chem-m7-l4-mcq",
            type: "mcq",
            question:
              "Jak zmienia się odczyn (pH) roztworu w przestrzeni przykatodowej oraz całkowite stężenie soli podczas elektrolizy wodnego roztworu NaCl z użyciem elektrod platynowych?",
            options: [
              "pH przy katodzie spada (powstają jony H⁺), a stężenie NaCl nie zmienia się.",
              "pH przy katodzie rośnie (powstają jony OH⁻), a w całym roztworze stopniowo powstaje NaOH.",
              "pH przy katodzie nie zmienia się, ponieważ na katodzie osadza się metaliczny sód.",
              "pH przy anodzie rośnie wskutek utleniania wody do tlenu i jonów OH⁻.",
            ],
            correctIndex: 1,
            explanation:
              "Na katodzie (−) woda redukuje się według równania 2 H₂O + 2 e⁻ → H₂ + 2 OH⁻, co podnosi pH w przestrzeni przykatodowej, a z ubywających jonów Cl⁻ (utlenianych na anodzie do Cl₂) i pozostających Na⁺ tworzy się w roztworze NaOH.",
          },
          {
            id: "chem-m7-l4-open",
            type: "open-rubric",
            operationalVerb: "Oblicz i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Przez wodny roztwór AgNO₃ przepuszczano prąd o natężeniu I = 2,0 A przez czas t = 965 s (F = 96 500 C/mol, M(Ag) = 108 g/mol). Zapisz równanie procesu anodowego na elektrodzie platynowej oraz oblicz masę srebra wydzielonego na katodzie.",
            modelAnswer:
              "Anoda (+): 2 H₂O → O₂ + 4 H⁺ + 4 e⁻. Całkowity ładunek: Q = I · t = 2,0 A · 965 s = 1930 C. Liczba moli elektronów: n(e⁻) = 1930 / 96 500 = 0,02 mol. Z równania katodowego Ag⁺ + e⁻ → Ag wynika, że n(Ag) = 0,02 mol, czyli m(Ag) = 0,02 mol · 108 g/mol = 2,16 g.",
            rubricChecklist: [
              "poprawny zapis równania utleniania wody na anodzie (2 H₂O → O₂ + 4 H⁺ + 4 e⁻)",
              "poprawne wyliczenie ładunku Q = 1930 C oraz liczby moli elektronów n(e⁻) = 0,02 mol",
              "poprawna masa srebra m(Ag) = 2,16 g wynikająca z relacji 1 mol e⁻ : 1 mol Ag",
            ],
          },
        ],
        audioSummaryScript:
          "W każdym procesie elektrochemicznym anoda to zawsze utlenianie, a katoda to zawsze redukcja. W ogniwie galwanicznym reakcja biegnie sama, dlatego anoda jest biegunem ujemnym, a siła elektromotoryczna to potencjał katody minus potencjał anody. W elektrolizie zewnętrzny prąd wymusza proces i odwraca znaki: katoda staje się ujemna, a anoda dodatnia. Gdy prowadzisz elektrolizę roztworu wodnego, sprawdzaj konkurencję wody. Kationy litowców, berylowców i glinu przegrywają z wodą, więc na katodzie leci wodór. Aniony tlenowe też przegrywają z wodą, więc na anodzie powstaje tlen.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint: "Zad. 23: analiza procesów redoks i doświadczeń z udziałem roztworów soli",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2019 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2019-maj-f2015",
            taskHint: "Zad. 9–10: porównanie potencjałów i właściwości elektrochemicznych metali",
          },
        ],
      }),
    ],
  },
  {
    id: "chem-mod-8",
    title: "Moduł 8: Chemia Organiczna cz. 1: Węglowodory i Izomeria",
    isFreePreview: false,
    lessons: [
      makeChemLesson({
        id: "chem-m8-l1",
        title:
          "Rzędowość C, IUPAC, mechanizmy (SR, SN, SE, AE, E) oraz izomeria konstytucyjna i stereoizomeria (E/Z, optyczna, mezo)",
        estimatedMinutes: 19,
        examWeightLabel: "Pewniak CKE • 3–5 pkt w każdym arkuszu",
        isFreePreview: false,
        figureId: "fig-chem-izomeria-i-mechanizmy-organiczne",
        relatedTheoryPath:
          "/theory/chemia/chem4-czesc-5-izomeria-optyczna-chiralnosc-projekcje-fischera-enancjomery-i-mezo",
        relatedChapter: {
          label: "Izomeria optyczna, chiralność, enancjomery i formy mezo (Chemia 4)",
          href: "/theory/chemia/chem4-czesc-5-izomeria-optyczna-chiralnosc-projekcje-fischera-enancjomery-i-mezo",
        },
        summary:
          "Rzędowość atomów węgla i alkoholi vs amin, nazewnictwo IUPAC, klasyfikacja mechanizmów reakcji organicznych (SR, SN, SE, AE, E) oraz pełna mapa izomerii: konstytucyjna, geometryczna cis-trans / E-Z, enancjomery, diastereoizomery i formy mezo.",
        coreExplanation: [
          "<strong>Rzędowość atomu węgla</strong> zależy wyłącznie od liczby innych <strong>atomów węgla</strong> bezpośrednio z nim połączonych (I-, II-, III- lub IV-rzędowy — metan jest zerorzędowy w części podręczników, w CKE liczymy bezpośrednie wiązania C–C). Rzędowość alkoholi i fluorowcopochodnych pokrywa się z rzędowością atomu węgla przy grupie funkcyjnej (np. alkohol 2-metylopropan-2-ol jest III-rzędowy), natomiast <strong>rzędowość amin</strong> oznacza liczbę grup organicznych związanych bezpośrednio z atomem azotu (np. tert-butyloamina jest aminą I-rzędową, mimo III-rzędowego węgla!). W nazewnictwie <strong>IUPAC</strong> wybieramy najdłuższy łańcuch zawierający główną grupę funkcyjną i wiązania wielokrotne, a lokanty dobieramy tak, aby były najniższe w pierwszym punkcie różnicy, podstawniki zaś układamy alfabetycznie (z pominięciem przedrostków krotności <em>di-, tri-, tetra-</em>).",
          "Każdą reakcję organiczną na maturze przyporządkujesz do jednego z pięciu mechanizmów: <strong>substytucji rodnikowej $\\text{S}_{\\text{R}}$</strong> (alkany z $\\ce{Cl2}/\\ce{Br2}$ pod wpływem $h\\nu$), <strong>substytucji nukleofilowej $\\text{S}_{\\text{N}}$</strong> (wymiana atomu fluorowca w haloalkanie przez nukleofil $\\ce{OH-}$, $\\ce{CN-}$, $\\ce{NH3}$), <strong>substytucji elektrofilowej $\\text{S}_{\\text{E}}$</strong> (charakterystycznej dla pierścienia aromatycznego benzenu i jego pochodnych), <strong>addycji elektrofilowej $\\text{A}_{\\text{E}}$</strong> (przyłączanie $\\ce{X2}$, $\\ce{HX}$, $\\ce{H2O}$ do wiązań podwójnych i potrójnych przez karbokation lub jon haloniowy) oraz <strong>eliminacji $\\text{E}$</strong> (odszczepienie $\\ce{HX}$ lub $\\ce{H2O}$ prowadzące do powstania wiązania $\\pi$).",
          "<strong>Izomery konstytucyjne</strong> różnią się kolejnością połączenia atomów (izomeria szkieletowa, położenia podstawnika/wiązania wielokrotnego oraz grup funkcyjnych, np. etanol i eter dimetylowy). <strong>Stereoizomery</strong> mają identyczną konstytucję, lecz inne ułożenie w przestrzeni. <strong>Izomeria geometryczna (cis-trans / E-Z)</strong> występuje w alkenach i cykloalkanach wtedy, gdy przy każdym z obu atomów układu sztywnego (C=C lub pierścienia) znajdują się <strong>dwa różne podstawniki</strong>. W systemie E/Z przypisujemy starszeństwo według reguł Cahna–Ingolda–Preloga (wyższa liczba atomowa $Z$ ma wyższy priorytet): grupy starsze po tej samej stronie wiązania C=C to izomer <strong>Z</strong> (<em>zusammen</em>), po przeciwnych stronach — <strong>E</strong> (<em>entgegen</em>).",
          "<strong>Izomeria optyczna</strong> pojawia się w cząsteczkach <strong>chiralnych</strong>, czyli nienakładalnych na swoje odbicie lustrzane (zwykle zawierających asymetryczny atom węgla z czterema różnymi podstawnikami, oznaczany $C^*$). Para będących swoimi odbiciami lustrzanymi stereoizomerów to <strong>enancjomery</strong> (identyczne właściwości fizykochemiczne poza skręcaniem płaszczyzny światła spolaryzowanego o równy kąt w przeciwne strony; mieszanina równomolowa 1:1 to <strong>racemat</strong> — optycznie nieczynny). Stereoizomery niebędące odbiciami lustrzanymi to <strong>diastereoizomery</strong> (różne temperatury topnienia, wrzenia i rozpuszczalność). Szczególnym przypadkiem jest <strong>forma mezo</strong>: cząsteczka ma dwa lub więcej centrów stereogenicznych (np. kwas mezo-winowy), lecz posiada wewnętrzną <strong>płaszczyznę symetrii</strong>, dlatego jest achiralna i optycznie nieczynna mimo obecności asymetrycznych atomów węgla! $$[Warunek stereoizomerii | liczby izomerów i forma mezo]\\text{Maksymalna liczba stereoizomerów} = 2^n \\;\\text{(gdy brak płaszczyzny symetrii)}, \\qquad \\text{enancjomery} \\neq \\text{diastereoizomery}$$",
        ],
        keyTakeaways: [
          "Rzędowość alkoholu dotyczy atomu węgla połączonego z −OH, natomiast rzędowość aminy określa liczbę podstawników przy atomie azotu.",
          "Izomeria cis-trans (E/Z) w alkenie zachodzi wyłącznie wtedy, gdy zarówno na jednym, jak i na drugim atomie węgla C=C znajdują się dwa różne podstawniki.",
          "Obecność centrów stereogenicznych nie gwarantuje czynności optycznej — forma mezo ma wewnętrzną płaszczyznę symetrii i jest achiralna.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "2-metylopropen wykazuje izomerię geometryczną cis-trans, ponieważ zawiera podwójne wiązanie C=C w łańcuchu.",
            correctAnswer:
              "2-metylopropen ma budowę CH₂=C(CH₃)₂, więc przy obu atomach węgla wiązania podwójnego znajdują się po dwa identyczne podstawniki (dwa atomy H przy C-1 oraz dwie grupy −CH₃ przy C-2) — izomeria geometryczna nie występuje.",
            examinerReason:
              "Warunkiem izomerii E/Z jest nierównocenność podstawników na każdym z dwóch atomów węgla wiązania podwójnego osobno (a ≠ b i c ≠ d).",
          },
          {
            wrongAnswer:
              "Mieszanina racemiczna enancjomerów kwasu mlekowego jest optycznie czynna, ponieważ składa się z cząsteczek chiralnych.",
            correctAnswer:
              "Racemat zawiera równomolowe ilości obu enancjomerów (R i S), których przeciwne kąty skręcenia płaszczyzny światła spolaryzowanego znoszą się wzajemnie — skręcalność wypadkowa wynosi 0°.",
            examinerReason:
              "Mylenie chiralności pojedynczej cząsteczki z makroskopową czynnością optyczną równomolowej mieszaniny obu enancjomerów.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m8-l1-tf",
            type: "tf",
            statement:
              "Enancjomery danego związku można rozdzielić przez zwykłą destylację frakcyjną, ponieważ różnią się temperaturą wrzenia.",
            isTrue: false,
            explanation:
              "Fałsz — enancjomery mają identyczne właściwości fizyczne (w tym temperaturę wrzenia, topnienia i rozpuszczalność w rozpuszczalnikach achiralnych), dlatego nie rozdzieli się ich zwykłą destylacją (różnią się dopiero diastereoizomery).",
          },
          {
            id: "chem-m8-l1-mcq",
            type: "mcq",
            question:
              "Która z podanych cząsteczek wykazuje jednocześnie izomerię geometryczną (E/Z) ORAZ posiada dokładnie jedno centrum stereogeniczne (atom C*)?",
            options: [
              "pent-2-en",
              "4-chloropent-2-en",
              "3-chloropent-1-en",
              "2,3-dichlorobut-2-en",
            ],
            correctIndex: 1,
            explanation:
              "W 4-chloropent-2-enie (CH₃−CH=CH−CH(Cl)−CH₃) wiązanie C=C między C-2 i C-3 ma po dwa różne podstawniki na każdym atomie węgla (izomeria E/Z), a atom C-4 łączy się z czterema różnymi grupami (−H, −Cl, −CH₃, −CH=CH−CH₃), stanowiąc centrum chiralności.",
          },
          {
            id: "chem-m8-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Kwas (2R,3S)-winowy zawiera dwa asymetryczne atomy węgla (C-2 i C-3), ale jego wodny roztwór nie skręca płaszczyzny światła spolaryzowanego (jest nieczynny optycznie). Wyjaśnij przyczynę tego zjawiska.",
            modelAnswer:
              "Kwas (2R,3S)-winowy jest odmianą mezo. Mimo obecności dwóch asymetrycznych atomów węgla cząsteczka posiada wewnętrzną płaszczyznę symetrii przechodzącą między C-2 i C-3, dzięki czemu górna połowa cząsteczki jest odbiciem lustrzanym dolnej połowy i nakłada się na swój obraz lustrzany (jest achiralna).",
            rubricChecklist: [
              "nazwano ten stereoizomer formą mezo (odmianą mezo)",
              "wskazano obecność wewnętrznej płaszczyzny symetrii w cząsteczce",
              "powiązano symetrię z achiralnością (nakładalnością cząsteczki na jej odbicie lustrzane) i brakiem skręcalności optycznej",
            ],
          },
        ],
        audioSummaryScript:
          "W chemii organicznej trzy rzeczy decydują o punktach w zadaniach wstępnych. Po pierwsze, rzędowość alkoholu dotyczy węgla przy grupie hydroksylowej, ale rzędowość aminy liczy liczbę podstawników na azocie. Po drugie, pięć mechanizmów musisz kojarzyć z klasami związków: substytucja rodnikowa to alkany, elektrofilowa to pierścień benzenu, nukleofilowa i eliminacja to haloalkany, a addycja elektrofilowa to alkeny i alkiny. Po trzecie, w izomerii pamiętaj o warunku dla cis-trans: oba węgle wiązania podwójnego muszą mieć dwa różne podstawniki. Forma mezo mimo obecności centrów chiralności ma płaszczyznę symetrii i nie skręca światła.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint: "Zad. 24: izomeria i chiralność w analizie alkanu oraz produktu bromowania",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2015 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2015-maj-f2015",
            taskHint: "Zad. 28: identyfikacja optycznie czynnego związku organicznego",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m8-l2",
        title:
          "Alkany i cykloalkany: spalanie, substytucja rodnikowa (selektywność Br₂ vs Cl₂) i reakcja Wurtza",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 1–3 pkt w każdym arkuszu",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-6-alkany-i-cykloalkany-substytucja-rodnikowa-izomeryzacja-i-paliwa",
        relatedChapter: {
          label: "Alkany i cykloalkany: substytucja rodnikowa i paliwa (Chemia 3)",
          href: "/theory/chemia/chem3-czesc-6-alkany-i-cykloalkany-substytucja-rodnikowa-izomeryzacja-i-paliwa",
        },
        summary:
          "Stechiometria spalania całkowitego i niecałkowitego, trzy etapy mechanizmu rodnikowego SR, wyższa trwałość rodników III-rzędowych tłumacząca selektywność bromowania względem chlorowania, naprężenie pierścienia cyklopropanu oraz synteza Wurtza.",
        coreExplanation: [
          "Alkany ($\\ce{C_{n}H_{2n+2}}$, wszystkie atomy C w hybrydyzacji $sp^3$) oraz cykloalkany ($\\ce{C_{n}H_{2n}}$) są mało reaktywne z powodu niepolarnych, silnych wiązań $\\sigma$ C–C i C–H. Nie odbarwiają wody bromowej na zimno w ciemności ani zakwaszonego $\\ce{KMnO4}$. W zależności od dostępu tlenu ulegają spalaniu całkowitemu (do $\\ce{CO2}$ i $\\ce{H2O}$), półspalaniu (do $\\ce{CO}$) lub spalaniu niecałkowitemu (do sadzy C), przy czym ze wzrostem rozgałęzienia łańcucha rośnie odporność na spalanie stukowe (liczba oktanowa). Cykloalkany o małych pierścieniach (szczególnie <strong>cyklopropan</strong> o kątach 60° zamiast 109,5°) mają znaczne naprężenie kątowe i ulegają reakcjom addycji z otwarciem pierścienia (np. z $\\ce{Br2}$ lub $\\ce{H2}$), podczas gdy cykloheksan w konformacji krzesłowej jest wolny od naprężeń i reaguje jak zwykły alkan.",
          "Kluczową reakcją alkanów jest <strong>substytucja rodnikowa ($\\text{S}_{\\text{R}}$)</strong> z $\\ce{Cl2}$ lub $\\ce{Br2}$ inicjowana światłem ($h\\nu$) lub wysoką temperaturą. Mechanizm przebiega w trzech etapach: <strong>inicjacja</strong> (rozpad homolityczny wiązania Cl–Cl na dwa rodniki $\\ce{Cl^{\\bullet}}$), <strong>propagacja</strong> (łańcuchowe odrywanie atomu H przez rodnik halogenu z utworzeniem rodnika alkilowego $\\ce{R^{\\bullet}}$ i jego reakcja z $\\ce{X2}$ dająca $\\ce{R-X}$ oraz regenerująca $\\ce{X^{\\bullet}}$) i <strong>terminacja</strong> (zderzenie dwóch dowolnych rodników — np. dwóch $\\ce{CH3^{\\bullet}}$ daje śladowy etan!). $$[Etapy substytucji rodnikowej | propagacja i terminacja]\\ce{Cl2 ->[h\\nu] 2 Cl^{.}} \\qquad \\ce{CH4 + Cl^{.} -> CH3^{.} + HCl} \\qquad \\ce{CH3^{.} + Cl2 -> CH3Cl + Cl^{.}}$$",
          "Regioselektywność halogenowania wynika z <strong>trwałości pośrednich rodników alkilowych</strong>: rodnik <strong>III-rzędowy $\\gt$ II-rzędowy $\\gt$ I-rzędowy</strong> (stabilizacja przez hiperkoniugację i efekt indukcyjny grup alkilowych). Bromowanie ($\\ce{Br2}$, $h\\nu$) jest <strong>wysoce regioselektywne</strong> — odrywa niemal wyłącznie atom wodoru z węgla o najwyższej rzędowości (najłatwiej z III-rzędowego C, np. 2-metylopropan daje prawie 100% 2-bromo-2-metylopropanu). Chlorowanie ($\\ce{Cl2}$, $h\\nu$) jest znacznie mniej selektywne i daje mieszaninę wszystkich możliwych izomerów konstytucyjnych (w proporcjach zależnych od liczby atomów H i względnej reaktywności).",
          "<strong>Reakcja Wurtza</strong> służy do wydłużania łańcucha węglowego przez ogrzewanie fluorowcoalkanu z metalicznym sodem w bezwodnym eterze: dwie cząsteczki $\\ce{R-X}$ łączą się w symetryczny alkan $\\ce{R-R}$. Zastosowanie mieszaniny dwóch różnych haloalkanów ($\\ce{R^1-X}$ i $\\ce{R^2-X}$) jest nieefektywne preparatywnie, ponieważ powstaje mieszanina trzech alkanów ($\\ce{R^1-R^1}$, $\\ce{R^1-R^2}$, $\\ce{R^2-R^2}$). $$[Synteza Wurtza i selektywne bromowanie | reakcje CKE]\\ce{2 CH3CH2Br + 2 Na ->[\\text{eter}] CH3CH2CH2CH3 + 2 NaBr} \\qquad | \\qquad \\ce{(CH3)3CH + Br2 ->[h\\nu] (CH3)3CBr + HBr}$$",
        ],
        keyTakeaways: [
          "Bromowanie rodnikowe (Br₂, światło) przebiega selektywnie przy atomie węgla o najwyższej rzędowości (III° > II° > I°), natomiast chlorowanie daje mieszaninę izomerów.",
          "Obecność śladowego etanu przy chlorowaniu metanu jest dowodem na etap terminacji (zderzenie dwóch rodników metylowych).",
          "Cyklopropan jako silnie naprężony pierścień może ulegać otwarciu z bromem w ciemności, podczas gdy cykloheksan odbarwia Br₂ dopiero na świetle (substytucja).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Reakcja chlorowania propanu w obecności światła daje wyłącznie 2-chloropropan jako jedyny produkt organiczny.",
            correctAnswer:
              "Chlorowanie jest mało selektywne, więc powstaje mieszanina dwóch izomerów konstytucyjnych: 2-chloropropanu (głównie, ok. 55%) oraz 1-chloropropanu (ok. 45%) — dopiero bromowanie daje niemal wyłącznie izomer II-rzędowy.",
            examinerReason:
              "Przypisywanie chlorowaniu wysokiej regioselektywności charakterystycznej dla bromowania rodnikowego.",
          },
          {
            wrongAnswer:
              "Podczas syntezy Wurtza z bromometanu i bromoetanu powstaje wyłącznie propan jako jedyny węglowodór.",
            correctAnswer:
              "Reakcja dwóch różnych haloalkanów z sodem prowadzi do mieszaniny trzech alkanów: etanu (z 2× CH₃Br), propanu (produkt krzyżowy) oraz butanu (z 2× C₂H₅Br).",
            examinerReason:
              "Pominięcie sprzęgania homogenicznego cząsteczek tego samego haloalkanu podczas planowania syntezy Wurtza.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m8-l2-tf",
            type: "tf",
            statement:
              "W mechanizmie substytucji rodnikowej metanu z chlorem atomy H i Cl łączą się w trakcie propagacji bezpośrednio przez rozerwanie wiązań na jony CH₃⁺ i Cl⁻.",
            isTrue: false,
            explanation:
              "Fałsz — substytucja rodnikowa polega na rozpadzie homolitycznym wiązań i powstawaniu obojętnych elektrycznie rodników z niesparowanym elektronem (CH₃•, Cl•), bez udziału karbokationów.",
          },
          {
            id: "chem-m8-l2-mcq",
            type: "mcq",
            question:
              "Ile różnych izomerów konstytucyjnych monochloropochodnych może powstać podczas fotochemicznego chlorowania 2-metylobutanu (bez uwzględniania stereoizomerii)?",
            options: [
              "2 izomery",
              "3 izomery",
              "4 izomery",
              "5 izomerów",
            ],
            correctIndex: 2,
            explanation:
              "W 2-metylobutanie (CH₃−CH(CH₃)−CH₂−CH₃) występują cztery nierównocenne pozycje atomów wodoru: obie równoważne grupy metylowe przy C-2 (1-chloro-2-metylobutan), pozycja przy C-2 (2-chloro-2-metylobutan), pozycja przy C-3 (2-chloro-3-metylobutan) oraz przy C-4 (1-chloro-3-metylobutan).",
          },
          {
            id: "chem-m8-l2-open",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zaproponuj dwuetapową syntezę 2,3-dimetylobutanu, wychodząc z propanu i dowolnych odczynników nieorganicznych, oraz napisz równania obu reakcji z podaniem warunków.",
            modelAnswer:
              "Etap 1 (selektywne bromowanie rodnikowe do 2-bromopropanu): CH₃CH₂CH₃ + Br₂ →(hν) CH₃CH(Br)CH₃ + HBr. Etap 2 (reakcja Wurtza): 2 CH₃CH(Br)CH₃ + 2 Na →(bezwodny eter) (CH₃)₂CH−CH(CH₃)₂ + 2 NaBr.",
            rubricChecklist: [
              "w pierwszym etapie zastosowano selektywne bromowanie (Br₂, światło/hν) prowadzące głównie do 2-bromopropanu",
              "w drugim etapie zastosowano reakcję Wurtza 2-bromopropanu z sodem",
              "zapisano oba równania z poprawną stechiometrią i warunkami reakcji",
            ],
          },
        ],
        audioSummaryScript:
          "Alkany i cykloalkany o dużych pierścieniach są mało reaktywne i nie odbarwiają wody bromowej w ciemności. Ich podstawową reakcją jest substytucja rodnikowa zachodząca pod wpływem światła w trzech etapach: inicjacji, propagacji i terminacji. Zapamiętaj kluczową różnicę między halogenami na maturze. Bromowanie jest bardzo selektywne i prawie zawsze wybiera atom węgla o najwyższej rzędowości, bo tam tworzy się najtrwalszy rodnik trzeciorzędowy. Chlorowanie daje mieszaninę wszystkich izomerów konstytucyjnych. Natomiast w reakcji Wurtza dwa jednakowe haloalkany łączą się pod wpływem sodu w symetryczny alkan o podwojonym łańcuchu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint: "Zad. 19: porównanie reaktywności cykloheksanu, benzenu i styrenu",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2016 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2016-maj-f2015",
            taskHint: "Zad. 23: stechiometria całkowitego spalania alkanu",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m8-l3",
        title:
          "Alkeny i alkiny: addycja (Markownikow), próba Baeyera, Zajcew, Kuczerow (tautomeria keto-enolowa) i kwasowość alkinów terminalnych",
        estimatedMinutes: 19,
        examWeightLabel: "Pewniak CKE • 3–4 pkt w każdym arkuszu",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-7-alkeny-izomeria-geometryczna-cis-trans-e-z-markownikow-i-utlenianie",
        relatedChapter: {
          label: "Alkeny: izomeria E/Z, reguła Markownikowa i utlenianie (Chemia 3)",
          href: "/theory/chemia/chem3-czesc-7-alkeny-izomeria-geometryczna-cis-trans-e-z-markownikow-i-utlenianie",
        },
        summary:
          "Addycja elektrofilowa zgodna z regułą Markownikowa i efekt nadtlenkowy dla HBr, odróżnianie węglowodorów nienasyconych wodą bromową i próbą Baeyera, reguła Zajcewa w eliminacji, reakcja Kuczerowa z tautomerią enol → keton/aldehyd oraz kwasowy charakter alkinów terminalnych.",
        coreExplanation: [
          "Wiązanie podwójne ($1\\sigma + 1\\pi$, hybrydyzacja $sp^2$) i potrójne ($1\\sigma + 2\\pi$, hybrydyzacja $sp$) nadają alkenom i alkinom zdolność do <strong>addycji elektrofilowej ($\\text{A}_{\\text{E}}$)</strong>. W przyłączaniu niesymetrycznych cząsteczek ($\\ce{HX}$, $\\ce{H2O}$ wobec $\\ce{H+}$) obowiązuje <strong>reguła Markownikowa</strong>: elektrofilowy atom wodoru ($\\ce{H+}$) przyłącza się do tego atomu węgla wiązania wielokrotnego, który ma już więcej atomów wodoru, ponieważ tworzy się wtedy <strong>trwalszy karbokation o wyższej rzędowości</strong> (III° $\\gt$ II° $\\gt$ I°), do którego przyłącza się nukleofil ($\\ce{X-}$, $\\ce{H2O}$). Wyjątek maturalny: w obecności nadtlenków organicznych ($\\ce{ROOR}$) addycja $\\ce{HBr}$ (i tylko HBr!) do niesymetrycznego alkenu biegnie według mechanizmu rodnikowego <strong>anty-Markownikowa</strong>.",
          "Do wykrywania wiązań wielokrotnych służą dwie klasyczne próby: odbarwienie roztworu bromu w ciemności (w $\\ce{CCl4}$ lub wody bromowej) bez wydzielania HBr (w odróżnieniu od substytucji!) oraz <strong>próba Baeyera</strong> — utlenianie na zimno obojętnym/lekko zasadowym roztworem $\\ce{KMnO4}$. W próbie Baeyera fioletowy roztwór odbarwia się z wytrąceniem <strong>brunatnego osadu $\\ce{MnO2}$</strong>, a alken przechodzi w <strong>diol sąsiedni</strong> (np. eten → etano-1,2-diol). W zakwaszonym gorącym $\\ce{KMnO4}$ następuje całkowite rozerwanie wiązania C=C (fragment $=\\ce{CH2}$ utlenia się aż do $\\ce{CO2}$, fragment $=\\ce{CHR}$ do kwasu $\\ce{RCOOH}$, a $=\\ce{CR2}$ do ketonu). Przy otrzymywaniu alkenów drogą eliminacji $\\ce{HX}$ (stęż. KOH w alkoholu) lub $\\ce{H2O}$ ($\\ce{Al2O3}$ lub stęż. $\\ce{H2SO4}$, $T$) obowiązuje <strong>reguła Zajcewa</strong>: atom wodoru odrywa się od sąsiedniego atomu węgla o mniejszej liczbie atomów wodoru (wyżej podstawionego), dając bardziej podstawiony i trwalszy alken. $$[Reguła Markownikowa vs Zajcewa oraz próba Baeyera | schemat CKE]\\begin{aligned} \\ce{CH3-CH=CH2 + HBr} &\\ce{-> CH3-CH(Br)-CH3} \\quad\\text{(główny, przez II}^\\circ\\text{ karbokation)} \\\\ \\ce{CH3-CH(Br)-CH2-CH3 + KOH} &\\ce{->[\\text{EtOH},\\;T] CH3-CH=CH-CH3 + KBr + H2O} \\quad\\text{(Zajcew)} \\\\ \\ce{3 CH2=CH2 + 2 MnO4- + 4 H2O} &\\ce{-> 3 HO-CH2-CH2-OH + 2 MnO2 v + 2 OH-} \\end{aligned}$$",
          "<strong>Alkiny</strong> ulegają stopniowej addycji (1 mol odczynnika → pochodna alkenu, 2 mole → pochodna alkanu). Szczególne znaczenie ma <strong>reakcja Kuczerowa</strong> — przyłączenie wody do alkinów w obecności soli rtęci(II) $\\ce{HgSO4}$ i $\\ce{H2SO4}$. Powstający w pierwszym kroku nietrwały alkohol winylowy (<strong>enol</strong>, grupa −OH przy C=C) ulega natychmiastowemu przegrupowaniu — <strong>tautomerii keto-enolowej</strong>: jedynie z etynu (acetylenu) powstaje <strong>etanal (aldehyd)</strong>, natomiast wszystkie wyższe alkiny (zgodnie z regułą Markownikowa) dają wyłącznie <strong>ketony</strong> (np. propyn → propanon).",
          "<strong>Alkiny terminalne</strong> ($\\ce{R-C#C-H}$, w tym etyn) wykazują słabe właściwości <strong>kwasowe</strong>, ponieważ atom węgla o hybrydyzacji $sp$ ma aż 50% udziału orbitalu $s$, co silnie przyciąga elektrony wiązania C–H i ułatwia oderwanie protonu przez bardzo mocne zasady (np. $\\ce{NaNH2}$, metaliczny sód) lub utworzenie nierozpuszczalnych acetylenków ciężkich metali ($\\ce{Ag+}$ w amoniaku → biały osad $\\ce{R-C#CAg}$, $\\ce{Cu+}$ → ceglasty osad). Alkiny wewnętrzne (np. but-2-yn) nie mają atomu H przy wiązaniu potrójnym i nie reagują z $\\ce{NaNH2}$ ani z $[\\ce{Ag(NH3)2}]+$. $$[Reakcja Kuczerowa i kwasowość alkinów terminalnych | kluczowe przemiany]\\ce{HC#CH + H2O ->[\\ce{Hg^2+ / H+}] [CH2=CH-OH] -> CH3-CHO} \\qquad | \\qquad \\ce{R-C#CH + NaNH2 -> R-C#C^- Na+ + NH3 ^}$$",
        ],
        keyTakeaways: [
          "Addycja HX i H₂O do niesymetrycznych alkenów/alkinów przebiega zgodnie z regułą Markownikowa (przez trwalszy karbokation); tylko HBr z nadtlenkami daje produkt anty-Markownikowa.",
          "Próba Baeyera (zimny, obojętny KMnO₄) utlenia alkeny do dioli z wytrąceniem brunatnego osadu MnO₂.",
          "W reakcji Kuczerowa etyn daje etanal, a wyższe alkiny (np. propyn) dają ketony w wyniku tautomerii enol → karbonyl.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Hydratacja propynu w obecności jonów Hg²⁺ i H⁺ (reakcja Kuczerowa) prowadzi głównie do propanalu.",
            correctAnswer:
              "Zgodnie z regułą Markownikowa grupa −OH przyłącza się do wewnętrznego atomu węgla C-2, tworząc prop-1-en-2-ol, który tautomeryzuje do propanonu (acetonu) — aldehyd powstaje wyłącznie z etynu.",
            examinerReason:
              "Automatyczne przenoszenie produktu hydratacji acetylenu (aldehydu) na wyższe homologi alkinów bez uwzględnienia reguły Markownikowa.",
          },
          {
            wrongAnswer:
              "But-2-yn reaguje z amidkiem sodu (NaNH₂), tworząc sól sodową i gazowy amoniak.",
            correctAnswer:
              "But-2-yn (CH₃−C≡C−CH₃) jest alkinem wewnętrznym i nie ma kwasowego atomu wodoru przy węglu sp, dlatego nie reaguje z NaNH₂ ani z amoniakalnym roztworem AgNO₃ — reaguje jedynie izomeryczny but-1-yn.",
            examinerReason:
              "Przypisywanie właściwości kwasowych wszystkim alkinom zamiast wyłącznie alkinom terminalnym (typu R−C≡CH).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m8-l3-tf",
            type: "tf",
            statement:
              "Podczas odwadniania butan-2-olu w obecności stężonego H₂SO₄ w podwyższonej temperaturze produktem głównym jest but-1-en.",
            isTrue: false,
            explanation:
              "Fałsz — zgodnie z regułą Zajcewa głównym produktem eliminacji jest bardziej podstawiony (trwalszy) alken, czyli but-2-en (mieszanina izomerów E i Z).",
          },
          {
            id: "chem-m8-l3-mcq",
            type: "mcq",
            question:
              "Który zestaw odczynników pozwala w jednym doświadczeniu jednoznacznie odróżnić but-1-yn od but-2-ynu?",
            options: [
              "Woda bromowa (Br₂(aq)) w ciemności",
              "Obojętny roztwór KMnO₄ na zimno (próba Baeyera)",
              "Amoniakalny roztwór azotanu(V) srebra ([Ag(NH₃)₂]⁺)",
              "Wodór w obecności katalizatora platynowego (H₂/Pt)",
            ],
            correctIndex: 2,
            explanation:
              "Oba alkiny odbarwiają wodę bromową, oba dają pozytywną próbę Baeyera i oba przyłączają wodór, lecz tylko alkin terminalny (but-1-yn) strąca biały osad acetylenku srebra w reakcji z [Ag(NH₃)₂]⁺.",
          },
          {
            id: "chem-m8-l3-open",
            type: "open-rubric",
            operationalVerb: "Zapisz i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz równanie reakcji propenu z bromowodorem bez udziału nadtlenków, wskaż główny produkt i uzasadnij jego powstawanie na podstawie trwałości produktu pośredniego.",
            modelAnswer:
              "Równanie: CH₃−CH=CH₂ + HBr → CH₃−CH(Br)−CH₃ (2-bromopropan). Przyłączenie protonu H⁺ do terminalnego atomu węgla C-1 daje trwalszy, II-rzędowy karbokation (CH₃−CH⁺−CH₃), stabilizowany silniej przez dwie grupy alkilowe niż alternatywny I-rzędowy karbokation CH₃−CH₂−CH₂⁺.",
            rubricChecklist: [
              "zapisano poprawne równanie tworzenia 2-bromopropanu jako produktu głównego",
              "wskazano powstawanie pośredniego II-rzędowego karbokationu",
              "wyjaśniono, że karbokation II-rzędowy jest trwalszy energetycznie od I-rzędowego",
            ],
          },
        ],
        audioSummaryScript:
          "Wiązania podwójne i potrójne chętnie ulegają addycji elektrofilowej. W przyłączaniu bromowodoru lub wody zawsze kieruj się regułą Markownikowa: wodór idzie tam, gdzie jest już więcej wodorów, by powstał trwalszy karbokation. Jedyny wyjątek to bromowodór z nadtlenkami. Do wykrywania wiązań wielokrotnych służy woda bromowa oraz próba Baeyera, dająca brunatny osad tlenku manganu cztery i diol. W eliminacji obowiązuje reguła Zajcewa, faworyzująca bardziej podstawiony alken. W reakcji Kuczerowa z etynu powstaje aldehyd, a z wyższych alkinów wyłącznie ketony. Alkiny terminalne mają ponadto kwasowy wodór przy węglu sp.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint: "Zad. 25: reakcja hydratacji etenu w przemyśle",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2017 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2017-maj-f2015",
            taskHint: "Zad. 23: kwasowość alkinów terminalnych w reakcji z amidkiem sodu",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m8-l4",
        title:
          "Areny (benzen, toluen — SE, wpływ kierujący podstawników I/II rodzaju) i fluorowcopochodne (SN vs E)",
        estimatedMinutes: 18,
        examWeightLabel: "Pewniak CKE • 3–5 pkt w części organicznej",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-9-areny-benzen-toluen-substytucja-elektrofilowa-i-podstawniki",
        relatedChapter: {
          label: "Areny: benzen, toluen, substytucja elektrofilowa i podstawniki (Chemia 3)",
          href: "/theory/chemia/chem3-czesc-9-areny-benzen-toluen-substytucja-elektrofilowa-i-podstawniki",
        },
        summary:
          "Delokalizacja 6 elektronów π w benzenie i jej konsekwencje (odporność na Br₂(aq) i KMnO₄), mechanizm substytucji elektrofilowej SE (nitrowanie, bromowanie z FeBr₃, alkilowanie Friedela-Craftsa), reguły kierowania podstawników I i II rodzaju, utlenianie toluenu oraz konkurencja SN/E w halogenoalkanach.",
        coreExplanation: [
          "<strong>Benzen ($\\ce{C6H6}$)</strong> ma płaski pierścień sześciu atomów węgla $sp^2$ ze zdelokalizowanym sekstetem 6 elektronów $\\pi$ (równoważne wiązania pośrednie o długości 139 pm). Z powodu wysokiej energii stabilizacji aromatycznej benzen <strong>nie ulega addycji w zwykłych warunkach</strong> i <strong>nie odbarwia wody bromowej ani obojętnego roztworu $\\ce{KMnO4}$</strong> (w odróżnieniu od styrenu czy cykloheksenu). Jego typową reakcją jest <strong>substytucja elektrofilowa ($\\text{S}_{\\text{E}}$)</strong> z zachowaniem układu aromatycznego: bromowanie wymaga kwasu Lewisa ($\\ce{FeBr3}$ lub $\\ce{AlCl3}$, generującego elektrofil $\\ce{Br+}$), nitrowanie mieszaniny nitrującej (stęż. $\\ce{HNO3}$ + stęż. $\\ce{H2SO4}$, tworzącej kation nitroniowy $\\ce{NO2+}$), a alkilowanie Friedela–Craftsa obecności bezwodnego $\\ce{AlCl3}$. $$[Substytucja elektrofilowa w benzenie | mechanizm z kationem σ]\\ce{HNO3 + 2 H2SO4 <=> NO2+ + H3O+ + 2 HSO4-} \\qquad \\ce{C6H6 + NO2+ -> C6H5NO2 + H+}$$",
          "Wprowadzenie pierwszego podstawnika do pierścienia steruje miejscem kolejnego podstawienia. <strong>Podstawniki I rodzaju</strong> (kierujące w położenia <strong>orto-</strong> i <strong>para-</strong>) to grupy elektrondonorowe: $-\\ce{OH}$, $-\\ce{OR}$, $-\\ce{NH2}$, $-\\ce{NHR}$, grupy alkilowe ($-\\ce{CH3}$, $-\\ce{C2H5}$) oraz wyjątkowo halogeny ($-\\ce{F}$, $-\\ce{Cl}$, $-\\ce{Br}$, $-\\ce{I}$), przy czym grupy z wolnymi parami (poza halogenami) i alkile <em>aktywują</em> pierścień (halogeny kierują <em>o/p</em>, lecz lekko dezaktywują). <strong>Podstawniki II rodzaju</strong> (kierujące w położenie <strong>meta-</strong> i dezaktywujące pierścień) to grupy silnie elektronoprzyciągające: $-\\ce{NO2}$, $-\\ce{SO3H}$, $-\\ce{CN}$, $-\\ce{CHO}$, $-\\ce{COR}$, $-\\ce{COOH}$, $-\\ce{COOR}$, $-\\ce{NH3+}$.",
          "<strong>Toluen (metylobenzen)</strong> łączy dwie przeciwstawne reaktywności: z bromem wobec katalizatora $\\ce{FeBr3}$ w ciemności ulega substytucji elektrofilowej w pierścieniu (mieszanina 2-bromo- i 4-bromotoluenu), natomiast z bromem pod wpływem <strong>światła ($h\\nu$)</strong> ulega <strong>substytucji rodnikowej w łańcuchu bocznym</strong> do bromku benzylu ($\\ce{C6H5CH2Br}$)! Podobnie na gorąco z $\\ce{KMnO4}$ w kwasie pierścień pozostaje nietknięty, a każdy łańcuch alkilowy mający choć jeden atom H przy węglu benzylowym utlenia się aż do grupy karboksylowej (powstaje <strong>kwas benzoesowy</strong>). $$[Dualizm reaktywności toluenu | FeBr₃ vs światło i KMnO₄]\\begin{aligned} \\ce{C6H5CH3 + Br2} &\\ce{->[\\ce{FeBr3}] o/p-BrC6H4CH3 + HBr} \\\\ \\ce{C6H5CH3 + Br2} &\\ce{->[h\\nu] C6H5CH2Br + HBr} \\end{aligned}$$",
          "W <strong>fluorowcopochodnych (haloalkanach $\\ce{R-X}$)</strong> biegnie konkurencja między <strong>substytucją nukleofilową ($\\text{S}_{\\text{N}}$)</strong> a <strong>eliminacją ($\\text{E}$)</strong>: rozcieńczony wodny roztwór zasady (np. $\\ce{NaOH(aq)}$ lub $\\ce{KOH(aq)}$ w umiarkowanej temperaturze) preferuje $\\text{S}_{\\text{N}}$ i daje <strong>alkohol</strong>, natomiast stężony alkoholowy roztwór zasady ($\\ce{KOH/EtOH}$, ogrzewanie) wymusza eliminację $\\ce{HX}$ zgodnie z regułą Zajcewa i tworzy <strong>alken</strong>. Dodatkowo III-rzędowe haloalkany łatwiej ulegają mechanizmowi $\\text{S}_{\\text{N}}1$ (przez karbokation — z racemizacją, jeśli węgiel był chiralny) oraz eliminacji, podczas gdy I-rzędowe preferują jednoetapowy mechanizm $\\text{S}_{\\text{N}}2$ (z inwersją konfiguracji).",
        ],
        keyTakeaways: [
          "Benzen nie odbarwia wody bromowej ani roztworu KMnO₄; do jego bromowania w pierścieniu konieczny jest katalizator (FeBr₃ lub Fe).",
          "Podstawniki I rodzaju (−CH₃, −OH, −NH₂, −Cl) kierują w pozycje orto/para, a II rodzaju (−NO₂, −COOH, −CHO, −SO₃H) w pozycję meta.",
          "W haloalkanach wodny NaOH/KOH prowadzi do substytucji (alkohol), a alkoholowy KOH na gorąco — do eliminacji (alken).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Bromowanie toluenu w obecności FeBr₃ prowadzi do powstania bromofenylometanu (C₆H₅CH₂Br) i wydzielenia HBr.",
            correctAnswer:
              "Katalizator FeBr₃ kieruje reakcję na mechanizm substytucji elektrofilowej w pierścieniu (powstają 2-bromotoluen i 4-bromotoluen); bromowanie łańcucha bocznego do C₆H₅CH₂Br wymaga światła (hν) bez katalizatora FeBr₃.",
            examinerReason:
              "Mylenie warunków substytucji elektrofilowej w pierścieniu (katalizator kwas Lewisa) z warunkami substytucji rodnikowej w grupie alkilowej (światło).",
          },
          {
            wrongAnswer:
              "Nitrowanie kwasu benzoesowego mieszaniną nitrującą daje głównie kwas 4-nitrobenzoesowy (izomer para).",
            correctAnswer:
              "Grupa karboksylowa −COOH jest podstawnikiem II rodzaju (silnie elektronoprzyciągającym), dlatego kieruje grupę nitrową w położenie meta — głównym produktem jest kwas 3-nitrobenzoesowy.",
            examinerReason:
              "Błędne rozpoznanie charakteru kierującego grupy karboksylowej jako podstawnika orto/para-kierującego.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m8-l4-tf",
            type: "tf",
            statement:
              "Chlorobenzen (C₆H₅Cl) poddany działaniu wodnego roztworu NaOH w temperaturze pokojowej szybko hydrolizuje do fenolu, podobnie jak chloroetan do etanolu.",
            isTrue: false,
            explanation:
              "Fałsz — wiązanie C(sp²)–Cl w chlorobenzenie jest wzmocnione przez sprzężenie wolnych par chloru z układem π pierścienia, dlatego chlorowcoareny są skrajnie odporne na hydrolizę nukleofilową w łagodnych warunkach.",
          },
          {
            id: "chem-m8-l4-mcq",
            type: "mcq",
            question:
              "Jakie produkty organiczne powstaną w dwóch równoległych probówkach, jeśli do obu dodano 2-bromobutan, ale do probówki I dolano rozcieńczony wodny roztwór NaOH, a do probówki II alkoholowy roztwór KOH i ogrzano?",
            options: [
              "W obu probówkach powstanie głównie butan-2-ol.",
              "W probówce I powstanie głównie butan-2-ol (SN), a w probówce II głównie but-2-en (E).",
              "W probówce I powstanie but-1-en, a w probówce II butan-2-ol.",
              "W probówce I powstanie mieszanina but-1-enu i but-2-enu, a w probówce II eter etylowo-sek-butylowy.",
            ],
            correctIndex: 1,
            explanation:
              "Wodne środowisko z rozcieńczoną zasadą sprzyja substytucji nukleofilowej do alkoholu (butan-2-olu), natomiast alkoholowy roztwór KOH na gorąco wymusza eliminację HBr zgodną z regułą Zajcewa do but-2-enu.",
          },
          {
            id: "chem-m8-l4-open",
            type: "open-rubric",
            operationalVerb: "Zaproponuj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wychodząc z benzenu, zaproponuj ścieżkę syntezy kwasu 3-nitrobenzoesowego (meta-nitrobenzoesowego) oraz wyjaśnij, dlaczego kolejność odwrotna (najpierw nitrowanie, potem alkilowanie Friedela–Craftsa) nie prowadzi do zamierzonego produktu.",
            modelAnswer:
              "Najpierw przeprowadzamy alkilowanie Friedela–Craftsa benzenu (C₆H₆ + CH₃Cl →(AlCl₃) C₆H₅CH₃ + HCl), następnie utleniamy toluen za pomocą KMnO₄ w środowisku kwasowym do kwasu benzoesowego (C₆H₅COOH), a na końcu nitrujemy kwas benzoesowy mieszaniną nitrującą (stęż. HNO₃ + stęż. H₂SO₄), uzyskując głównie izomer meta — kwas 3-nitrobenzoesowy (grupa −COOH jest podstawnikiem II rodzaju). Kolejność odwrotna nie działa, ponieważ wprowadzona w pierwszym kroku grupa −NO₂ silnie dezaktywuje pierścień i uniemożliwia zajście alkilowania Friedela–Craftsa.",
            rubricChecklist: [
              "wskazano właściwą kolejność prowadzącą do grupy −COOH w pierścieniu przed nitrowaniem (np. utlenienie toluenu do kwasu benzoesowego, a następnie nitrowanie)",
              "wykorzystano fakt, że grupa −COOH kieruje w pozycję meta (dając kwas 3-nitrobenzoesowy)",
              "wyjaśniono, że grupa −NO₂ silnie dezaktywuje pierścień i uniemożliwia reakcję alkilowania Friedela–Craftsa",
            ],
          },
        ],
        audioSummaryScript:
          "Benzen zawdzięcza swoją trwałość sekstetowi zdelokalizowanych elektronów pi, dlatego nie odbarwia wody bromowej i nie reaguje z manganianem siedem potasu. Jego charakterystyczną przemianą jest substytucja elektrofilowa z udziałem katalizatora lub mieszaniny nitrującej. Podstawniki pierwszego rodzaju, takie jak grupa metylowa, hydroksylowa i chlorowce, kierują kolejny podstawnik w pozycje orto i para. Podstawniki drugiego rodzaju, jak grupa nitrowa i karboksylowa, kierują w pozycję meta. W toluenie pod wpływem światła brom wchodzi do łańcucha bocznego, a w obecności bromku żelaza trzy wchodzi do pierścienia. W haloalkanach woda daje alkohol, a alkoholowy roztwór zasady alken.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2022 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2022-maj-f2015",
            taskHint: "Zad. 22 i Zad. 28: mieszanina nitrująca oraz odporność benzenu vs utlenianie alkilobenzenów",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2021 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2021-maj-f2015",
            taskHint: "Zad. 25–26: zasadowa hydroliza 2-jodobutanu i eliminacja do alkenów",
          },
        ],
      }),
    ],
  },
];
