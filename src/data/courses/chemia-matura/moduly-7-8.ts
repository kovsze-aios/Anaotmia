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
        estimatedMinutes: 18,
        examWeightLabel: "Pewniak CKE • 2–4 pkt w każdym arkuszu",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-9-reakcje-redoks-stopnie-utlenienia-dysproporcjonowanie-i-bilans",
        relatedChapter: {
          label: "Reakcje redoks, stopnie utlenienia i bilans (Chemia 2)",
          href: "/theory/chemia/chem2-czesc-9-reakcje-redoks-stopnie-utlenienia-dysproporcjonowanie-i-bilans",
        },
        summary:
          "Reguły wyznaczania stopni utlenienia w związkach nieorganicznych (nadtlenki, ponadtlenki, wodorki metali, wiązania S–S i mostki nadtlenkowe) oraz organicznych metodą sąsiednich wiązań, a także role redoks, dysproporcjonowanie i synproporcjonowanie.",
        coreExplanation: [
          "<strong>Stopień utlenienia (SU)</strong> jest formalnym ładunkiem atomu w drobinie przy założeniu czysto jonowego podziału każdej pary elektronowej wiązania na korzyść atomu o wyższej elektroujemności (Paulinga). W chemii nieorganicznej obowiązuje ścisła hierarchia reguł: pierwiastki w stanie wolnym mają <strong>0</strong>, fluor zawsze <strong>−I</strong>, metale 1. grupy <strong>+I</strong>, 2. grupy <strong>+II</strong>, glin <strong>+III</strong>, wodór <strong>+I</strong> (wyjątek: wodorki metali, np. $\\ce{NaH}$, $\\ce{CaH2}$, $\\ce{LiAlH4}$, gdzie H ma <strong>−I</strong>), a tlen <strong>−II</strong>. Kluczowe wyjątki dla tlenu to: nadtlenki ($\\ce{H2O2}$, $\\ce{Na2O2}$, $\\ce{BaO2}$) z tlenem na <strong>−I</strong>, ponadtlenki ($\\ce{KO2}$) z tlenem na <strong>−1/2</strong> oraz fluorek tlenu $\\ce{OF2}$ ($\\text{SU(O)} = +\\text{II}$). W jonach i związkach zawierających mostki tlenowe $-\\ce{O-O}-$ (np. $\\ce{S2O8^2-}$ lub $\\ce{CrO5}$) dwa lub cztery atomy tlenu mają SU równy <strong>−I</strong>, dzięki czemu atom centralny zachowuje swój maksymalny dopuszczalny SU ($\\ce{S}$ ma $+\\text{VI}$, a $\\ce{Cr}$ ma $+\\text{VI}$, nigdy $+\\text{VII}$ ani $+\\text{X}$!).",
          "Dla drobin z wiązaniami między jednakowymi atomami (homoatomowymi), jak anion tiosiarczanowy $\\ce{S2O3^2-}$ czy tetrationianowy $\\ce{S4O6^2-}$, średni stopień utlenienia siarki może być niski lub ułamkowy (odpowiednio $+\\text{II}$ oraz $+2{,}5$), podczas gdy atomy siarki są strukturalnie nierównocenne. W zapisie formalnym tiosiarczanu $\\ce{S2O3^2-}$ sumaryczny bilans z trzema atomami tlenu daje średnio $+\\text{II}$, lecz centralny atom siarki ma wysoki dodatni SU ($+\\text{VI}$ w modelu podwójnego wiązania z siarką lub $+\\text{V}$ przy pojedynczym wiązaniu S–S), a siarka skrajna ma ujemny SU (odpowiednio $-\\text{II}$ lub $-\\text{I}$). $$[Wyjątkowe stopnie utlenienia | mostki O–O i wodorki]\\ce{NaH}:\\;\\text{H}(-\\text{I}) \\quad | \\quad \\ce{KO2}:\\;\\text{O}(-\\tfrac{1}{2}) \\quad | \\quad \\ce{S2O8^2-}:\\;2\\,\\text{O}(-\\text{I}),\\;6\\,\\text{O}(-\\text{II}),\\;\\text{S}(+\\text{VI})$$",
          "W chemii organicznej nigdy nie uśredniamy węgla po wzorze sumarycznym, lecz wyznaczamy <strong>lokalny stopień utlenienia każdego atomu węgla</strong> osobno metodą sąsiednich wiązań: każde wiązanie <strong>C–C daje wkład 0</strong>, każde wiązanie z atomem mniej elektroujemnym (<strong>C–H</strong>) daje <strong>−1</strong> dla węgla, a każde wiązanie z atomem bardziej elektroujemnym (<strong>C–O, C–N, C–X, C–S</strong>) daje <strong>+1</strong> dla węgla (wiązania podwójne i potrójne liczymy dwu- lub trzykrotnie). W cząsteczce etanolu $\\ce{CH3-CH2-OH}$ węgiel metylowy ma SU $= -\\text{III}$, a węgiel przy grupie $-\\ce{OH}$ ma SU $= -\\text{I}$; podczas utlenienia do kwasu octowego $\\ce{CH3-COOH}$ zmienia się wyłącznie węgiel funkcyjny (z $-\\text{I}$ na $+\\text{III}$). $$[Szereg utleniania węgla C-1 | lokalny bilans wiązań]\\underset{-\\text{IV}}{\\ce{CH4}} \\longrightarrow \\underset{-\\text{II}}{\\ce{CH3OH}} \\longrightarrow \\underset{0}{\\ce{HCHO}} \\longrightarrow \\underset{+\\text{II}}{\\ce{HCOOH}} \\longrightarrow \\underset{+\\text{IV}}{\\ce{CO2}}$$",
          "<strong>Utleniacz</strong> jest drobiną (całym jonem lub cząsteczką, np. $\\ce{MnO4-}$, $\\ce{Cr2O7^2-}$, $\\ce{H2O2}$) przyjmującą elektrony i ulegającą <strong>redukcji</strong> (stopień utlenienia odpowiedniego pierwiastka maleje). <strong>Reduktor</strong> oddaje elektrony i ulega <strong>utlenieniu</strong> (stopień utlenienia rośnie). W zadaniach selekcyjnych CKE pamiętaj o dwóch szczególnych klasach reakcji redoks: <strong>dysproporcjonowaniu</strong> (ten sam pierwiastek z jednego pośredniego SU jednocześnie rośnie i maleje do dwóch produktów) oraz <strong>synproporcjonowaniu</strong> (ten sam pierwiastek z dwóch różnych SU — niższego i wyższego — łączy się we wspólny pośredni SU). $$[Dysproporcjonowanie vs synproporcjonowanie | schematy maturalne]\\ce{Cl2^0 + 2 OH- -> Cl^{-I}- + Cl^{+I}O- + H2O} \\qquad | \\qquad \\ce{IO3- + 5 I- + 6 H+ -> 3 I2 + 3 H2O}$$",
        ],
        workedExamples: [
          {
            title: "Przykład 1: Lokalne stopnie utlenienia w kwasie pirogronowym i rola redoks",
            taskPrompt:
              "Wyznacz stopnie utlenienia wszystkich trzech atomów węgla w cząsteczce kwasu pirogronowego ($\\ce{CH3-CO-COOH}$) oraz określ zmianę SU węgla C-2 podczas jego redukcji w mięśniach do kwasu mlekowego ($\\ce{CH3-CH(OH)-COOH}$).",
            givenAndEquation:
              "Wzorce wiązań: $\\ce{CH3-CO-COOH} + 2[\\text{H}] \\rightarrow \\ce{CH3-CH(OH)-COOH}$ (redukcja grupy ketonowej do II-rzędowej grupy hydroksylowej).",
            steps: [
              "Atom C-3 (grupa $-\\ce{CH3}$): tworzy trzy wiązania C–H ($3 \\cdot (-1)$) i jedno C–C ($0$), więc $\\text{SU(C-3)} = -\\text{III}$.",
              "Atom C-2 (grupa $-\\ce{CO}-$): tworzy dwa wiązania z sąsiednimi atomami C ($0$) oraz podwójne wiązanie C=O ($2 \\cdot (+1)$), więc $\\text{SU(C-2)} = +\\text{II}$.",
              "Atom C-1 (grupa $-\\ce{COOH}$): tworzy jedno wiązanie C–C ($0$) i trzy wiązania z atomami tlenu (C=O oraz C–OH, czyli $3 \\cdot (+1)$), więc $\\text{SU(C-1)} = +\\text{III}$.",
              "W kwasie mlekowym atom C-2 ma wiązania: 2 × C–C ($0$), 1 × C–H ($-1$) i 1 × C–OH ($+1$), więc jego SU spada z $+\\text{II}$ do $0$ — kwas pirogronowy pełni rolę utleniacza.",
            ],
            finalAnswer:
              "SU w kwasie pirogronowym: <strong>C-3 = −III, C-2 = +II, C-1 = +III</strong>; podczas przejścia w kwas mlekowy SU atomu C-2 maleje z $+\\text{II}$ do $0$ (redukcja, więc kwas pirogronowy jest <strong>utleniaczem</strong>).",
          },
          {
            title: "Przykład 2: Analiza nadtlenodisiarczanu(VI) oraz odróżnianie dysproporcjonowania",
            taskPrompt:
              "Wyjaśnij, dlaczego w jonie $\\ce{S2O8^2-}$ atom siarki ma stopień utlenienia $+\\text{VI}$, a nie $+\\text{VII}$, i przyporządkuj reakcję $\\ce{2 H2O2 -> 2 H2O + O2 ^}$ do właściwego typu redoks.",
            givenAndEquation:
              "Struktura anionu $\\ce{S2O8^2-}$: $[\\ce{O3S-O-O-SO3}]^{2-}$ (obecny jeden mostek nadtlenkowy $-\\ce{O-O}-$).",
            steps: [
              "Siarka leży w 16. grupie układu okresowego (6 elektronów walencyjnych), dlatego jej maksymalny stopień utlenienia wynosi $+\\text{VI}$.",
              "W jonie $\\ce{S2O8^2-}$ dwa atomy tlenu tworzą wiązanie O–O (mostek nadtlenkowy) i mają $\\text{SU} = -\\text{I}$, a pozostałe sześć atomów tlenu ma $\\text{SU} = -\\text{II}$.",
              "Bilans ładunku anionu: $2 \\cdot \\text{SU(S)} + 2 \\cdot (-1) + 6 \\cdot (-2) = -2 \\implies 2 \\cdot \\text{SU(S)} = +12 \\implies \\text{SU(S)} = +\\text{VI}$.",
              "W reakcji rozkładu $\\ce{2 H2O2 -> 2 H2O + O2 ^}$ tlen z jednego pośredniego $\\text{SU} = -\\text{I}$ jednocześnie maleje do $-\\text{II}$ ($\\ce{H2O}$) i rośnie do $0$ ($\\ce{O2}$), co definiuje dysproporcjonowanie.",
            ],
            finalAnswer:
              "W $\\ce{S2O8^2-}$ dwa tleny mostkowe mają <strong>SU = −I</strong>, a siarka ma <strong>SU = +VI</strong>; rozkład $\\ce{H2O2}$ jest reakcją <strong>dysproporcjonowania</strong>.",
          },
        ],
        comparisonMatrix: {
          title: "Klasyfikacja typów reakcji i wyjątkowych stopni utlenienia w CKE",
          headers: [
            "Typ procesu / drobiny",
            "Zachowanie stopni utlenienia",
            "Przykładowe równanie lub wzór",
            "Kluczowa pułapka egzaminacyjna",
          ],
          rows: [
            [
              "Klasyczny redoks",
              "Jeden pierwiastek oddaje $e^-$ (SU rośnie), inny je przyjmuje (SU maleje)",
              "$\\ce{2 MnO4- + 5 SO3^2- + 6 H+ -> 2 Mn^2+ + 5 SO4^2- + 3 H2O}$",
              "Nazywanie pojedynczego atomu zamiast całej drobiny ($\\ce{MnO4-}$) utleniaczem",
            ],
            [
              "Dysproporcjonowanie",
              "Ten sam pierwiastek z jednego SU jednocześnie rośnie i maleje",
              "$\\ce{3 NO2 + H2O -> 2 HNO3 + NO}$",
              "Pominięcie warunku, że substrat musi zawierać pierwiastek na pośrednim SU",
            ],
            [
              "Synproporcjonowanie",
              "Ten sam pierwiastek z dwóch różnych SU (niższego i wyższego) przechodzi w jeden wspólny SU",
              "$\\ce{2 H2S + SO2 -> 3 S v + 2 H2O}$",
              "Mylenie z reakcją podwójnej wymiany bez zmiany SU",
            ],
            [
              "Reakcja bez zmiany SU (nie-redoks)",
              "Wszystkie pierwiastki zachowują swoje stopnie utlenienia",
              "$\\ce{2 CrO4^2- + 2 H+ <=> Cr2O7^2- + H2O}$",
              "Uznanie zmiany barwy roztworu lub wydzielenia $\\ce{CO2}$ z $\\ce{CaCO3}$ za dowód redoks",
            ],
          ],
          caption:
            "Zanim napiszesz bilans elektronowy, zawsze sprawdź zmianę stopni utlenienia wszystkich pierwiastków — zmiana barwy (np. chromian ↔ dichromian) nie zawsze oznacza reakcję redoks.",
        },
        methodologyBox: {
          title:
            "Metodyka CKE: Rozpoznawanie dysproporcjonowania tiosiarczanu sodu w środowisku kwasowym",
          scenario:
            "Do dwóch probówek wlano po $3\\text{ cm}^3$ wodnego roztworu tiosiarczanu sodu ($\\ce{Na2S2O3}$). Do probówki 1 dodano $2\\text{ cm}^3$ rozcieńczonego kwasu solnego ($\\ce{HCl}$), a do probówki 2 — $2\\text{ cm}^3$ wody destylowanej. W probówce 1 po kilkunastu sekundach roztwór zmętniał na żółtobiało i pojawił się bezbarwny gaz o ostrym zapachu, natomiast w probówce 2 nie zaobserwowano zmian.",
          researchProblem:
            "Wpływ jonów oksoniowych (środowiska kwasowego) na trwałość anionów tiosiarczanowych $\\ce{S2O3^2-}$ w roztworze wodnym.",
          hypothesis:
            "Zakwaszenie wodnego roztworu tiosiarczanu sodu inicjuje reakcję dysproporcjonowania jonów $\\ce{S2O3^2-}$ z wydzieleniem koloidalnej siarki oraz tlenku siarki(IV).",
          independentVariable:
            "Obecność mocnego kwasu ($\\ce{HCl_{(aq)}}$ w probówce 1 vs woda destylowana w probówce 2).",
          dependentVariable:
            "Pojawienie się żółtobiałego zmętnienia ($\\ce{S v}$) oraz wydzielanie bezbarwnego, drażniącego gazu ($\\ce{SO2 ^}$).",
          controlSetup:
            "Probówka 2 z samym roztworem $\\ce{Na2S2O3}$ rozcieńczonym wodą destylowaną w tej samej temperaturze (kontrola wykluczająca samorzutny rozpad pod wpływem samego rozcieńczenia).",
          expectedConclusion:
            "Obserwacja zmętnienia i ostrego zapachu wyłącznie w probówce 1 potwierdza zachodzenie w środowisku kwasowym reakcji dysproporcjonowania: $\\ce{S2O3^2- + 2 H+ -> S v + SO2 ^ + H2O}$ (siarka przechodzi ze średniego SU $+\\text{II}$ do $0$ i $+\\text{IV}$).",
        },
        keyTakeaways: [
          "W nadtlenkach ($\\ce{H2O2}$, $\\ce{Na2O2}$) oraz mostkach $-\\ce{O-O}-$ ($\\ce{S2O8^2-}$, $\\ce{CrO5}$) tlen ma SU $= -\\text{I}$, w $\\ce{KO2}$ ma $-1/2$, a w wodorkach metali ($\\ce{NaH}$, $\\ce{LiAlH4}$) wodór ma $-\\text{I}$.",
          "Lokalny SU atomu węgla w związkach organicznych obliczamy z wiązań sąsiednich: $\\text{C–C} = 0$, $\\text{C–H} = -1$, $\\text{C–O/N/X/S} = +1$.",
          "Utleniacz przyjmuje elektrony (jego atom ulega redukcji, SU spada); reduktor oddaje elektrony (jego atom ulega utlenieniu, SU rośnie).",
          "Dysproporcjonowanie to rozpad jednego pośredniego SU na niższy i wyższy; synproporcjonowanie to połączenie niższego i wyższego SU w jeden wspólny.",
          "Przejście chromianów(VI) w dichromiany(VI) oraz rozkład $\\ce{CaCO3}$ nie są reakcjami redoks — żaden atom nie zmienia w nich SU.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W tiosiarczanie sodu Na₂S₂O₃ oba atomy siarki mają identyczny stopień utlenienia +II, dlatego w reakcji z kwasem nie dochodzi do dysproporcjonowania.",
            correctAnswer:
              "Średni stopień utlenienia siarki w jonie $\\ce{S2O3^2-}$ wynosi $+\\text{II}$, ale <strong>strukturalnie atomy siarki są nierównocenne</strong> (centralny ma $+\\text{VI}$ lub $+\\text{V}$, a skrajny $-\\text{II}$ lub $-\\text{I}$); w kwasie anion ulega <strong>dysproporcjonowaniu</strong> do $\\ce{S^0}$ oraz $\\ce{SO2}$ ($+\\text{IV}$).",
            examinerReason:
              "Mylenie średniego stopnia utlenienia ze stopniami indywidualnymi nierównocennych atomów prowadzi do błędnej interpretacji reakcji rozkładu tiosiarczanu.",
          },
          {
            wrongAnswer:
              "W reakcji rozkładu termicznego CaCO₃ → CaO + CO₂ wapń nie zmienia stopnia utlenienia, ale węgiel utlenia się do CO₂.",
            correctAnswer:
              "Rozkład węglanu wapnia <strong>nie jest reakcją redoks</strong> — zarówno w $\\ce{CaCO3}$, jak i w $\\ce{CO2}$ węgiel zachowuje ten sam <strong>stopień utlenienia +IV</strong>, a tlen pozostaje na $-\\text{II}$.",
            examinerReason:
              "Częsty błąd w zadaniach selekcyjnych („wskaż reakcję redoks”): utożsamianie każdej reakcji z wydzieleniem gazu lub rozkładem termicznym z procesem utleniania-redukcji.",
          },
          {
            wrongAnswer:
              "W jonie nadtlenodisiarczanowym(VI) S₂O₈²⁻ stopień utlenienia siarki wynosi +VII, bo tlen zawsze ma −II.",
            correctAnswer:
              "Siarka ma maksymalny stopień utlenienia <strong>+VI</strong>, ponieważ dwa atomy tlenu w jonie $\\ce{S2O8^2-}$ tworzą <strong>mostek nadtlenkowy −O−O−</strong> i mają stopień utlenienia <strong>−I</strong> (pozostałe sześć atomów tlenu ma $-\\text{II}$).",
            examinerReason:
              "Mechaniczne podstawianie $-\\text{II}$ dla każdego tlenu daje niemożliwy chemicznie wynik $+\\text{VII}$ dla pierwiastka 16. grupy.",
          },
          {
            wrongAnswer:
              "W równaniu MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O utleniaczem jest mangan, a w kwasie octowym średni SU węgla wynosi 0, więc oba węgle są równocenne.",
            correctAnswer:
              "W zapisie CKE <strong>utleniaczem jest cały jon $\\ce{MnO4-}$</strong> (a nie sam atom Mn), natomiast w kwasie octowym $\\ce{CH3COOH}$ atomy węgla liczymy lokalnie: <strong>C-2 ma −III, a C-1 ma +III</strong>.",
            examinerReason:
              "Klucz CKE odróżnia drobinę pełniącą rolę utleniacza od pierwiastka zmieniającego SU oraz wymaga lokalnego SU w związkach organicznych.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m7-l1-tf-1",
            type: "tf",
            statement:
              "W cząsteczce kwasu octowego ($\\ce{CH3COOH}$) stopień utlenienia atomu węgla grupy metylowej wynosi $-\\text{III}$, a atomu węgla grupy karboksylowej $+\\text{III}$.",
            isTrue: true,
            explanation:
              "Prawda — węgiel grupy CH₃ tworzy trzy wiązania C–H (−3) i jedno C–C (0), więc SU = −III; węgiel grupy COOH ma trzy wiązania z atomami tlenu (+3) i jedno C–C (0), czyli SU = +III.",
          },
          {
            id: "chem-m7-l1-tf-2",
            type: "tf",
            statement:
              "Przemiana $\\ce{2 CrO4^2- + 2 H+ -> Cr2O7^2- + H2O}$ jest przykładem reakcji synproporcjonowania jonów chromu.",
            isTrue: false,
            explanation:
              "Fałsz — zarówno w żółtym jonie CrO₄²⁻, jak i w pomarańczowym jonie Cr₂O₇²⁻ atom chromu ma ten sam stopień utlenienia +VI. Jest to reakcja kondensacji kwasowo-zasadowej, a nie redoks.",
          },
          {
            id: "chem-m7-l1-mcq-1",
            type: "mcq",
            question:
              "Które z poniższych równań przedstawia reakcję synproporcjonowania?",
            options: [
              "$\\ce{2 H2O2 -> 2 H2O + O2 ^}$",
              "$\\ce{IO3- + 5 I- + 6 H+ -> 3 I2 + 3 H2O}$",
              "$\\ce{3 NO2 + H2O -> 2 HNO3 + NO}$",
              "$\\ce{2 KMnO4 + 5 H2O2 + 3 H2SO4 -> K2SO4 + 2 MnSO4 + 5 O2 ^ + 8 H2O}$",
            ],
            correctIndex: 1,
            explanation:
              "W reakcji IO₃⁻ (+V) z I⁻ (−I) jod z dwóch różnych stopni utlenienia przechodzi w jeden wspólny stopień 0 w cząsteczce I₂ — jest to klasyczne synproporcjonowanie (rozkład H₂O₂ i reakcja NO₂ z wodą to dysproporcjonowanie, a reakcja KMnO₄ z H₂O₂ to klasyczny redoks między dwoma różnymi pierwiastkami).",
          },
          {
            id: "chem-m7-l1-open-1",
            type: "open-rubric",
            operationalVerb: "Wyznacz i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyznacz stopnie utlenienia atomów węgla C-1 (przy grupie $-\\ce{OH}$) i C-2 w cząsteczce propan-1-olu ($\\ce{CH3CH2CH2OH}$) oraz określ, jaką funkcję (utleniacza czy reduktora) pełni ten alkohol podczas reakcji z zakwaszonym roztworem $\\ce{KMnO4}$.",
            modelAnswer:
              "W propan-1-olu atom C-1 (z grupą $-\\ce{OH}$) tworzy jedno wiązanie C–O ($+1$), dwa wiązania C–H ($-2$) oraz jedno C–C ($0$), więc jego stopień utlenienia wynosi <strong>−I</strong>; atom C-2 ma dwa wiązania C–H ($-2$) i dwa C–C ($0$), zatem jego stopień utlenienia wynosi <strong>−II</strong>. Podczas reakcji z $\\ce{KMnO4}$ atom C-1 ulega utlenieniu do kwasu karboksylowego (SU wzrasta z $-\\text{I}$ do $+\\text{III}$), wobec czego propan-1-ol pełni funkcję <strong>reduktora</strong>.",
            rubricChecklist: [
              "podano poprawny stopień utlenienia C-1 równy −I oraz C-2 równy −II",
              "wskazano wzrost stopnia utlenienia atomu C-1 podczas utleniania do aldehydu/kwasu karboksylowego",
              "jednoznacznie określono propan-1-ol jako reduktor",
            ],
          },
          {
            id: "chem-m7-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Określ i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Rozważ reakcję termicznego rozkładu azotanu(III) amonu: $\\ce{NH4NO2 ->[T] N2 ^ + 2 H2O}$. Wyznacz stopnie utlenienia azotu w kationie $\\ce{NH4+}$ i anionie $\\ce{NO2-}$ oraz zaklasyfikuj ten proces jako dysproporcjonowanie albo synproporcjonowanie.",
            modelAnswer:
              "W jonie amonowym $\\ce{NH4+}$ wodór ma $+\\text{I}$, więc atom azotu ma stopień utlenienia <strong>−III</strong>; w jonie azotanowym(III) $\\ce{NO2-}$ tlen ma $-\\text{II}$, więc atom azotu ma stopień utlenienia <strong>+III</strong>. Ponieważ atomy azotu z dwóch różnych stopni utlenienia ($-\\text{III}$ i $+\\text{III}$) przechodzą we wspólny stopień utlenienia $0$ w cząsteczce $\\ce{N2}$, jest to reakcja <strong>synproporcjonowania</strong>.",
            rubricChecklist: [
              "wyznaczono SU azotu w NH₄⁺ jako −III oraz w NO₂⁻ jako +III",
              "wskazano przejście do wspólnego stopnia utlenienia 0 w N₂",
              "poprawnie zaklasyfikowano reakcję jako synproporcjonowanie",
            ],
          },
          {
            id: "chem-m7-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Podaj i wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Podaj stopień utlenienia wodoru w wodorku sodu ($\\ce{NaH}$) oraz stopień utlenienia tlenu w ponadtlenku potasu ($\\ce{KO2}$). Wyjaśnij kierunek polaryzacji wiązania lub rozdziału elektronów w obu związkach na podstawie elektroujemności.",
            modelAnswer:
              "W $\\ce{NaH}$ stopień utlenienia wodoru wynosi <strong>−I</strong>, ponieważ wodór ma wyższą elektroujemność ($2{,}2$) niż sód ($0{,}9$), co prowadzi do utworzenia jonu wodorkowego $\\ce{H-}$. W $\\ce{KO2}$ potas jako metal 1. grupy przyjmuje zawsze <strong>+I</strong>, dlatego na dwa atomy tlenu przypada ładunek $-1$, czyli stopień utlenienia tlenu wynosi <strong>−1/2</strong> (jon ponadtlenkowy $\\ce{O2-}$).",
            rubricChecklist: [
              "podano poprawny SU wodoru w NaH równy −I oraz tlenu w KO₂ równy −1/2",
              "powiązano SU wodoru w NaH z większą elektroujemnością wodoru od sodu",
              "powiązano SU tlenu w KO₂ ze stałym SU potasu (+I) w anionie O₂⁻",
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
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 2–3 pkt w każdym arkuszu",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-9-reakcje-redoks-stopnie-utlenienia-dysproporcjonowanie-i-bilans",
        relatedChapter: {
          label: "Reakcje redoks, stopnie utlenienia i bilans (Chemia 2)",
          href: "/theory/chemia/chem2-czesc-9-reakcje-redoks-stopnie-utlenienia-dysproporcjonowanie-i-bilans",
        },
        summary:
          "Algorytm bilansu jonowo-elektronowego w środowisku kwasowym (H⁺/H₂O), obojętnym oraz zasadowym (OH⁻/H₂O) dla MnO₄⁻, Cr₂O₇²⁻, H₂O₂, NO₃⁻, SO₃²⁻ oraz utleniania związków organicznych (alkenów i alkoholi).",
        coreExplanation: [
          "W zadaniach CKE bilans <strong>jonowo-elektronowy (połówkowy)</strong> jest bezpieczniejszy od metody samych stopni utlenienia, ponieważ automatycznie wymusza poprawny dobór jonów $\\ce{H+}$ (albo $\\ce{H3O+}$), $\\ce{OH-}$ i cząsteczek $\\ce{H2O}$. Algorytm składa się z czterech stałych kroków: (1) zapisanie półreakcji utleniania i redukcji z rozpisaniem na jony wyłącznie mocnych elektrolitów dobrze rozpuszczalnych w wodzie, (2) zbilansowanie atomów pierwiastków innych niż O i H (np. 2 atomów Cr w $\\ce{Cr2O7^2-}$), (3) wyrównanie tlenu i wodoru zgodnie z odczynem środowiska, (4) wyrównanie sumy ładunków elektronami $e^-$ oraz dodanie półreakcji po pomnożeniu przez najmniejszą wspólną wielokrotność liczby elektronów i skróceniu powtarzających się $\\ce{H2O}$ lub $\\ce{H+}/\\ce{OH-}$.",
          "W <strong>środowisku kwasowym</strong> każdy brakujący atom tlenu uzupełniamy jedną cząsteczką $\\ce{H2O}$, a powstały niedobór wodoru po drugiej stronie wyrównujemy jonami $\\ce{H+}$. W <strong>środowisku zasadowym</strong> w równaniu nie mogą występować wolne jony $\\ce{H+}$: tam, gdzie brakuje tlenu, dopisujemy po <strong>dwa jony $\\ce{OH-}$ na każdy brakujący atom O</strong>, a po stronie przeciwnej jedną cząsteczkę $\\ce{H2O}$ (lub równoważnie: dodajemy $\\ce{H2O}$ po stronie nadmiaru O i $2\\,\\ce{OH-}$ po stronie przeciwnej). Manganian(VII) potasu ($\\ce{KMnO4}$) zmienia produkt redukcji zależnie od pH: w kwasie odbarwia się do bezbarwnego/jasnoróżowego $\\ce{Mn^2+}$ ($5\\,e^-$), w roztworze obojętnym wytrąca brunatny osad $\\ce{MnO2}$ ($3\\,e^-$), a w silnie zasadowym tworzy szmaragdowozielony jon $\\ce{MnO4^2-}$ ($1\\,e^-$). $$[Redukcja MnO₄⁻ w trzech środowiskach | zmiana barw CKE]\\begin{aligned} \\text{pH } \\lt 7:&\\quad \\ce{MnO4- + 8 H+ + 5 e- -> Mn^2+ + 4 H2O} \\\\ \\text{pH } \\approx 7:&\\quad \\ce{MnO4- + 2 H2O + 3 e- -> MnO2 v + 4 OH-} \\\\ \\text{pH } \\gt 7:&\\quad \\ce{MnO4- + e- -> MnO4^2-} \\end{aligned}$$",
          "Pomarańczowy jon <strong>dichromianowy(VI) $\\ce{Cr2O7^2-}$</strong> w środowisku kwasowym redukuje się do zielonych jonów $\\ce{Cr^3+}$, wymieniając <strong>$6\\,e^-$</strong> na jeden jon $\\ce{Cr2O7^2-}$. W roztworze zasadowym chrom(III) występuje jako hydroksokompleks $\\ce{[Cr(OH)4]-}$ lub $\\ce{[Cr(OH)6]^3-}$, który pod wpływem $\\ce{H2O2}$ utlenia się do żółtych chromianów(VI) $\\ce{CrO4^2-}$. <strong>Nadtlenek wodoru $\\ce{H2O2}$</strong> wykazuje dwoistą reaktywność: wobec słabszych reduktorów ($\\ce{Fe^2+}$, $\\ce{I-}$, $\\ce{SO3^2-}$, $\\ce{[Cr(OH)4]-}$) jest <strong>utleniaczem</strong> (redukuje się do $\\ce{H2O}$ lub $\\ce{OH-}$), natomiast wobec silniejszych utleniaczy ($\\ce{MnO4-}$, $\\ce{Cr2O7^2-}$ w kwasie, $\\ce{Cl2}$) działa jako <strong>reduktor</strong>, wydzielając gazowy tlen $\\ce{O2 ^}$. Z kolei <strong>anion azotanowy(V) $\\ce{NO3-}$</strong> w środowisku kwasowym redukuje się do brunatnego $\\ce{NO2 ^}$ (stęż. kwas) lub bezbarwnego $\\ce{NO ^}$ (rozc. kwas), a anion <strong>siarczanowy(IV) $\\ce{SO3^2-}$</strong> utlenia się do $\\ce{SO4^2-}$. $$[Półreakcje Cr₂O₇²⁻, H₂O₂, NO₃⁻ i SO₃²⁻ | zestawienie CKE]\\begin{aligned} \\ce{Cr2O7^2- + 14 H+ + 6 e-} &\\ce{-> 2 Cr^3+ + 7 H2O} \\\\ \\ce{NO3- + 4 H+ + 3 e-} &\\ce{-> NO ^ + 2 H2O} \\qquad | \\qquad \\ce{SO3^2- + H2O -> SO4^2- + 2 H+ + 2 e-} \\end{aligned}$$",
          "Tę samą metodę połówkową stosujemy w <strong>redoks organicznym</strong> przy utlenianiu alkoholi pierwszorzędowych, aldehydów i alkenów za pomocą $\\ce{KMnO4}$. Całą cząsteczkę organiczną zapisujemy niezdysocjowaną, bilansując brakujący tlen wodą, a wodór jonami $\\ce{H+}$ (w środowisku kwasowym) albo grupami $\\ce{OH-}$/$\\ce{H2O}$ (w zasadowym). Na przykład utlenianie etanolu do kwasu octowego w środowisku kwasowym wymaga oddania $4\\,e^-$ na cząsteczkę ($\\ce{CH3CH2OH + H2O -> CH3COOH + 4 H+ + 4 e-}$), a w zimnej próbie Baeyera dla etenu cząsteczka wiąże dwie grupy $-\\ce{OH}$, oddając $2\\,e^-$ ($\\ce{CH2=CH2 + 2 OH- -> HO-CH2-CH2-OH + 2 e-}$). $$[Redoks organiczny metodą połówkową | alkohol i alken + MnO₄⁻]\\begin{aligned} \\ce{5 CH3CH2OH + 4 MnO4- + 12 H+} &\\ce{-> 5 CH3COOH + 4 Mn^2+ + 11 H2O} \\\\ \\ce{3 CH2=CH2 + 2 MnO4- + 4 H2O} &\\ce{-> 3 HO-CH2-CH2-OH + 2 MnO2 v + 2 OH-} \\end{aligned}$$",
        ],
        workedExamples: [
          {
            title: "Przykład 1: Bilans jonowo-elektronowy w środowisku zasadowym — Cr(III) i H₂O₂",
            taskPrompt:
              "Napisz równania półreakcji oraz zbilansowane równanie jonowe skrócone utleniania jonów tetrahydroksochromianowych(III) $\\ce{[Cr(OH)4]-}$ za pomocą nadtlenku wodoru $\\ce{H2O2}$ w środowisku wodnego roztworu $\\ce{NaOH}$ do żółtych jonów $\\ce{CrO4^2-}$.",
            givenAndEquation:
              "Środowisko zasadowe ($\\ce{OH- / H2O}$): $\\ce{[Cr(OH)4]- -> CrO4^2-}$ oraz $\\ce{H2O2 -> OH-}$.",
            steps: [
              "Półreakcja utleniania (chrom z $+\\text{III}$ na $+\\text{VI}$): $\\ce{[Cr(OH)4]-}$ ma 4 atomy O i 4 atomy H, a $\\ce{CrO4^2-}$ ma 4 atomy O; dodajemy $4\\,\\ce{OH-}$ po stronie substratów, aby związać 4 H w $4\\,\\ce{H2O}$, i wyrównujemy ładunek: $\\ce{[Cr(OH)4]- + 4 OH- -> CrO4^2- + 4 H2O + 3 e-}$.",
              "Półreakcja redukcji (tlen w $\\ce{H2O2}$ z $-\\text{I}$ na $-\\text{II}$): $\\ce{H2O2 + 2 e- -> 2 OH-}$.",
              "Mnożymy pierwszą półreakcję przez 2, a drugą przez 3 (NWW elektronów $= 6$): $2\\,\\ce{[Cr(OH)4]- + 8 OH- -> 2 CrO4^2- + 8 H2O + 6 e-}$ oraz $3\\,\\ce{H2O2 + 6 e- -> 6 OH-}$.",
              "Sumujemy i redukujemy powtarzające się jony $\\ce{6 OH-}$ po obu stronach strzałki.",
            ],
            finalAnswer:
              "Równanie sumaryczne: <strong>$\\ce{2 [Cr(OH)4]- + 3 H2O2 + 2 OH- -> 2 CrO4^2- + 8 H2O}$</strong> (obserwacja: zmiana barwy z zielonej na żółtą).",
          },
          {
            title: "Przykład 2: Bilans jonowo-elektronowy utleniania propan-1-olu przez KMnO₄",
            taskPrompt:
              "Uzupełnij współczynniki w równaniu utleniania propan-1-olu do kwasu propanowego za pomocą manganianu(VII) potasu w roztworze zakwaszonym $\\ce{H2SO4}$ oraz zapisz równania obu półreakcji.",
            givenAndEquation:
              "Środowisko kwasowe ($\\ce{H+ / H2O}$): $\\ce{CH3CH2CH2OH -> CH3CH2COOH}$ oraz $\\ce{MnO4- -> Mn^2+}$.",
            steps: [
              "Półreakcja utleniania alkoholu: po lewej stronie 1 atom O i 8 atomów H, po prawej 2 atomy O i 6 atomów H; dodajemy $1\\,\\ce{H2O}$ po lewej (wyrównuje tlen) i $4\\,\\ce{H+}$ oraz $4\\,e^-$ po prawej: $\\ce{CH3CH2CH2OH + H2O -> CH3CH2COOH + 4 H+ + 4 e-}$.",
              "Półreakcja redukcji $\\ce{MnO4-}$: $\\ce{MnO4- + 8 H+ + 5 e- -> Mn^2+ + 4 H2O}$.",
              "Mnożymy półreakcję utleniania przez 5, a redukcji przez 4 ($20\\,e^-$) i dodajemy stronami.",
              "Redukujemy wspólne $5\\,\\ce{H2O}$ oraz $20\\,\\ce{H+}$ po obu stronach.",
            ],
            finalAnswer:
              "Równanie sumaryczne: <strong>$\\ce{5 CH3CH2CH2OH + 4 MnO4- + 12 H+ -> 5 CH3CH2COOH + 4 Mn^2+ + 11 H2O}$</strong>.",
          },
        ],
        comparisonMatrix: {
          title: "Kluczowe półreakcje CKE w zależności od środowiska reakcji",
          headers: [
            "Drobina / odczynnik",
            "Środowisko i rola",
            "Równanie półreakcji",
            "Obserwacja makroskopowa",
          ],
          rows: [
            [
              "$\\ce{MnO4-}$ (fioletowy)",
              "Kwasowe ($\\text{pH} \\lt 7$), utleniacz",
              "$\\ce{MnO4- + 8 H+ + 5 e- -> Mn^2+ + 4 H2O}$",
              "Odbarwienie fioletowego roztworu (bardzo bladoróżowy przy dużym stężeniu)",
            ],
            [
              "$\\ce{MnO4-}$ (fioletowy)",
              "Obojętne ($\\text{pH} \\approx 7$), utleniacz",
              "$\\ce{MnO4- + 2 H2O + 3 e- -> MnO2 v + 4 OH-}$",
              "Odbarwienie i wytrącenie brunatnego osadu $\\ce{MnO2}$",
            ],
            [
              "$\\ce{MnO4-}$ (fioletowy)",
              "Silnie zasadowe ($\\text{pH} \\gt 7$), utleniacz",
              "$\\ce{MnO4- + e- -> MnO4^2-}$",
              "Zmiana barwy z fioletowej na szmaragdowozieloną",
            ],
            [
              "$\\ce{Cr2O7^2-}$ (pomarańczowy)",
              "Kwasowe ($\\text{pH} \\lt 7$), utleniacz",
              "$\\ce{Cr2O7^2- + 14 H+ + 6 e- -> 2 Cr^3+ + 7 H2O}$",
              "Zmiana barwy roztworu z pomarańczowej na zieloną",
            ],
            [
              "$\\ce{H2O2}$ (bezbarwny)",
              "Reduktor wobec silnych utleniaczy ($\\ce{MnO4-}$, $\\ce{Cr2O7^2-}$)",
              "$\\ce{H2O2 -> O2 ^ + 2 H+ + 2 e-}$",
              "Wydzielanie pęcherzyków bezbarwnego gazu ($\\ce{O2}$)",
            ],
          ],
          caption:
            "Zawsze dobieraj produkt redukcji MnO₄⁻ dokładnie do podanego odczynu środowiska — pomylenie Mn²⁺ z MnO₂ w zadaniu eksperymentalnym oznacza utratę punktów za obserwację i równanie.",
        },
        methodologyBox: {
          title:
            "Metodyka CKE: Wpływ pH środowiska na przebieg redukcji manganianu(VII) potasu siarczanem(IV) sodu",
          scenario:
            "Do dwóch probówek wlano po $2\\text{ cm}^3$ fioletowego roztworu $\\ce{KMnO4}$. Do probówki 1 dodano $1\\text{ cm}^3$ rozcieńczonego kwasu siarkowego(VI), a do probówki 2 — $1\\text{ cm}^3$ stężonego roztworu $\\ce{NaOH}$. Następnie do obu probówek wkraplano roztwór $\\ce{Na2SO3}$. W probówce 1 roztwór całkowicie się odbarwił, a w probówce 2 zmienił barwę na zieloną.",
          researchProblem:
            "Wpływ odczynu (pH) środowiska na produkt redukcji jonów manganianowych(VII) za pomocą siarczanu(IV) sodu.",
          hypothesis:
            "Odczyn środowiska decyduje o stopniu utlenienia manganu w produkcie redukcji jonów $\\ce{MnO4-}$ przez $\\ce{SO3^2-}$, dając bezbarwne jony $\\ce{Mn^2+}$ w kwasie i zielone jony $\\ce{MnO4^2-}$ w silnej zasadzie.",
          independentVariable:
            "Odczyn środowiska reakcji (kwasowy dzięki $\\ce{H2SO4}$ w probówce 1 vs silnie zasadowy dzięki $\\ce{NaOH}$ w probówce 2).",
          dependentVariable:
            "Barwa roztworu po reakcji (odbarwienie dla $\\ce{Mn^2+}$ vs zielone zabarwienie dla $\\ce{MnO4^2-}$).",
          controlSetup:
            "Równoległa próba z $\\ce{KMnO4}$ i wodą destylowaną bez dodatku $\\ce{Na2SO3}$ (potwierdzenie, że zmiana barwy nie wynika z samego zakwaszenia ani alkalizacji bez reduktora).",
          expectedConclusion:
            "W środowisku kwasowym $\\ce{MnO4-}$ redukuje się o 5 elektronów do $\\ce{Mn^2+}$ ($\\ce{2 MnO4- + 5 SO3^2- + 6 H+ -> 2 Mn^2+ + 5 SO4^2- + 3 H2O}$), natomiast w środowisku silnie zasadowym o 1 elektron do $\\ce{MnO4^2-}$ ($\\ce{2 MnO4- + SO3^2- + 2 OH- -> 2 MnO4^2- + SO4^2- + H2O}$).",
        },
        keyTakeaways: [
          "W środowisku kwasowym bilansujesz tlen wodą ($\\ce{H2O}$) i wodór jonami $\\ce{H+}$ (lub $\\ce{H3O+}$); w zasadowym używasz wyłącznie $\\ce{OH-}$ i $\\ce{H2O}$.",
          "$\\ce{KMnO4}$ przechodzi w $\\ce{Mn^2+}$ w kwasie ($5\\,e^-$), brunatny osad $\\ce{MnO2}$ w środowisku obojętnym ($3\\,e^-$) i zielony $\\ce{MnO4^2-}$ w silnej zasadzie ($1\\,e^-$).",
          "Jeden jon $\\ce{Cr2O7^2-}$ w kwasie przyjmuje $6\\,e^-$ i daje dwa zielone jony $\\ce{Cr^3+}$.",
          "$\\ce{H2O2}$ wobec $\\ce{MnO4-}$ działa jako reduktor i zawsze wydziela $\\ce{O2 ^}$, a wobec $\\ce{Fe^2+}$, $\\ce{I-}$ lub $\\ce{[Cr(OH)4]-}$ jest utleniaczem.",
          "Ten sam bilans połówkowy stosuj w redoks organicznym (utlenianie alkoholi lub alkenów przez $\\ce{MnO4-}$), bez zgadywania stopni utlenienia całej cząsteczki.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W równaniu jonowym skróconym dla reakcji KMnO₄ z Na₂SO₃ w środowisku kwasowym zapisujemy: 2 MnO₄⁻ + 5 SO₃²⁻ + 3 H₂SO₄ → 2 Mn²⁺ + 5 SO₄²⁻ + 3 H₂O + 3 SO₄²⁻.",
            correctAnswer:
              "W zapisie jonowym skróconym wszystkie mocne elektrolity występują jako jony, a <strong>jony obserwatorów</strong> ($\\ce{K+}$, $\\ce{Na+}$, $\\ce{SO4^2-}$ pochodzący z kwasu) pomija się: <strong>$\\ce{2 MnO4- + 5 SO3^2- + 6 H+ -> 2 Mn^2+ + 5 SO4^2- + 3 H2O}$</strong>.",
            examinerReason:
              "Pozostawienie niezdysocjowanego H₂SO₄ lub jonów K⁺/Na⁺ w równaniu jonowym skróconym skutkuje 0 pkt w kluczu CKE.",
          },
          {
            wrongAnswer:
              "W środowisku zasadowym reakcję Cr³⁺ z H₂O₂ bilansujemy za pomocą jonów H⁺ po stronie produktów, a na końcu zostawiamy je w równaniu.",
            correctAnswer:
              "W środowisku zasadowym w równaniu <strong>nie mogą występować wolne jony $\\ce{H+}$</strong> — zarówno półreakcje, jak i równanie sumaryczne bilansujemy wyłącznie przy użyciu jonów $\\ce{OH-}$ oraz $\\ce{H2O}$: <strong>$\\ce{2 [Cr(OH)4]- + 3 H2O2 + 2 OH- -> 2 CrO4^2- + 8 H2O}$</strong>.",
            examinerReason:
              "Obecność jonów H⁺ w równaniu opisującym reakcję w roztworze alkalicznym jest błędem merytorycznym dyskwalifikującym odpowiedź.",
          },
          {
            wrongAnswer:
              "Podczas redukcji azotanów(V) w kwasie powstaje zawsze ten sam gaz — tlenek azotu(II) NO.",
            correctAnswer:
              "Produkt redukcji $\\ce{NO3-}$ zależy od stężenia kwasu i aktywności reduktora: w <strong>stężonym $\\ce{HNO3}$</strong> z metalami półszlachetnymi powstaje brunatny <strong>$\\ce{NO2}$</strong>, w <strong>rozcieńczonym</strong> bezbarwny <strong>$\\ce{NO}$</strong>, a z bardzo aktywnymi metalami (Mg, Zn) możliwy jest nawet kation $\\ce{NH4+}$.",
            examinerReason:
              "Ignorowanie stężenia HNO₃ w zadaniach CKE prowadzi do błędnego współczynnika elektronowego ($1\\,e^-$ dla $\\ce{NO2}$ vs $3\\,e^-$ dla $\\ce{NO}$).",
          },
          {
            wrongAnswer:
              "Po zsumowaniu półreakcji redukcji MnO₄⁻ i utleniania etanolu w kwasie nie trzeba skracać wody i jonów H⁺, bo liczba atomów po obu stronach się zgadza.",
            correctAnswer:
              "W końcowym równaniu jonowym skróconym <strong>żaden substrat ani jon ($\\ce{H2O}$, $\\ce{H+}$, $\\ce{OH-}$) nie może powtarzać się po obu stronach strzałki</strong> — nadmiarowe drobiny należy bezwzględnie zredukować.",
            examinerReason:
              "Pozostawienie nieskróconych cząsteczek wody lub jonów H⁺ po obu stronach równania CKE traktuje jako równanie nieuporządkowane.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m7-l2-tf-1",
            type: "tf",
            statement:
              "W środowisku obojętnym podczas redukcji jonów $\\ce{MnO4-}$ za pomocą siarczanu(IV) sodu wytrąca się brunatny osad $\\ce{MnO2}$, a pH roztworu spada wskutek powstawania jonów $\\ce{H+}$.",
            isTrue: false,
            explanation:
              "Fałsz — redukcja MnO₄⁻ w środowisku obojętnym (MnO₄⁻ + 2 H₂O + 3 e⁻ → MnO₂↓ + 4 OH⁻) generuje jony wodorotlenkowe OH⁻, dlatego pH roztworu rośnie (odczyn staje się zasadowy).",
          },
          {
            id: "chem-m7-l2-tf-2",
            type: "tf",
            statement:
              "W reakcji zakwaszonego roztworu dichromianu(VI) potasu z nadmiarem nadtlenku wodoru ($\\ce{H2O2}$) wydziela się gazowy tlen, a barwa roztworu zmienia się z pomarańczowej na zieloną.",
            isTrue: true,
            explanation:
              "Prawda — w środowisku kwasowym jon Cr₂O₇²⁻ jest silniejszym utleniaczem niż H₂O₂, dlatego redukuje się do zielonych jonów Cr³⁺, utleniając H₂O₂ do bezbarwnego gazu O₂.",
          },
          {
            id: "chem-m7-l2-mcq-1",
            type: "mcq",
            question:
              "Ile moli elektronów wymienia się podczas całkowitej redukcji $1\\text{ mola}$ jonów $\\ce{Cr2O7^2-}$ w reakcji z jonami $\\ce{I-}$ w środowisku kwasowym (produkty: $\\ce{Cr^3+}$ i $\\ce{I2}$)?",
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
            id: "chem-m7-l2-open-1",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Napisz w formie jonowej skróconej równania obu procesów połówkowych (utleniania i redukcji) oraz równanie sumaryczne reakcji jonów $\\ce{MnO4-}$ z nadtlenkiem wodoru $\\ce{H2O2}$ w środowisku zakwaszonym kwasem siarkowym(VI).",
            modelAnswer:
              "Utlenianie: <strong>$\\ce{H2O2 -> O2 ^ + 2 H+ + 2 e-}$</strong> ($\\times 5$). Redukcja: <strong>$\\ce{MnO4- + 8 H+ + 5 e- -> Mn^2+ + 4 H2O}$</strong> ($\\times 2$). Równanie sumaryczne: <strong>$\\ce{2 MnO4- + 5 H2O2 + 6 H+ -> 2 Mn^2+ + 5 O2 ^ + 8 H2O}$</strong>.",
            rubricChecklist: [
              "poprawne równanie półreakcji utleniania H₂O₂ do O₂ z uwzględnieniem 2 H⁺ i 2 e⁻",
              "poprawne równanie półreakcji redukcji MnO₄⁻ do Mn²⁺ z udziałem 8 H⁺ i 5 e⁻",
              "prawidłowo zbilansowane równanie sumaryczne bez nadmiarowych jonów H⁺ po prawej stronie i bez jonów obserwatorów",
            ],
          },
          {
            id: "chem-m7-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz i określ",
            pointsLabel: "0–2 pkt",
            prompt:
              "Napisz zbilansowane równanie jonowe skrócone reakcji utleniania etenu za pomocą zimnego, obojętnego wodnego roztworu $\\ce{KMnO4}$ (próba Baeyera) do etano-1,2-diolu oraz wskaż dwie obserwacje potwierdzające przebieg reakcji.",
            modelAnswer:
              "Półreakcja utleniania: $\\ce{CH2=CH2 + 2 OH- -> HO-CH2-CH2-OH + 2 e-}$. Półreakcja redukcji: $\\ce{MnO4- + 2 H2O + 3 e- -> MnO2 v + 4 OH-}$. Równanie sumaryczne: <strong>$\\ce{3 CH2=CH2 + 2 MnO4- + 4 H2O -> 3 HO-CH2-CH2-OH + 2 MnO2 v + 2 OH-}$</strong>. Obserwacje: <strong>odbarwienie fioletowego roztworu $\\ce{KMnO4}$</strong> oraz <strong>wytrącenie brunatnego osadu</strong>.",
            rubricChecklist: [
              "zapisano poprawne równanie jonowe skrócone ze stechiometrią 3 : 2 : 4 → 3 : 2 : 2",
              "wskazano odbarwienie fioletowego roztworu KMnO₄",
              "wskazano wytrącenie brunatnego osadu MnO₂",
            ],
          },
          {
            id: "chem-m7-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Zbilansuj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Dobierz współczynniki w równaniu jonowym skróconym utleniania siarczku miedzi(II) rozcieńczonym kwasem azotowym(V) na gorąco, w którym powstają jony $\\ce{Cu^2+}$, wolna siarka $\\ce{S}$ oraz tlenek azotu(II) $\\ce{NO}$.",
            modelAnswer:
              "Osad $\\ce{CuS}$ zapisujemy jako niezdysocjowany. Utlenianie: <strong>$\\ce{CuS -> Cu^2+ + S v + 2 e-}$</strong> ($\\times 3$). Redukcja: <strong>$\\ce{NO3- + 4 H+ + 3 e- -> NO ^ + 2 H2O}$</strong> ($\\times 2$). Równanie sumaryczne: <strong>$\\ce{3 CuS + 2 NO3- + 8 H+ -> 3 Cu^2+ + 3 S v + 2 NO ^ + 4 H2O}$</strong>.",
            rubricChecklist: [
              "pozostawiono trudno rozpuszczalny osad CuS w formie niezdysocjowanej",
              "poprawnie zbilansowano obie półreakcje (2 e⁻ dla CuS oraz 3 e⁻ dla NO₃⁻)",
              "zapisano poprawne równanie sumaryczne z zachowaniem bilansu atomów i ładunku (+6 po obu stronach)",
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
        estimatedMinutes: 19,
        examWeightLabel: "Pewniak CKE • 2–3 pkt w części nieorganicznej",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-3-elektrochemia-szereg-napieciowy-ogniwa-i-korozja",
        relatedChapter: {
          label: "Szereg napięciowy metali, ogniwa i korozja (Chemia 2)",
          href: "/theory/chemia/chem2-czesc-3-elektrochemia-szereg-napieciowy-ogniwa-i-korozja",
        },
        summary:
          "Przewidywanie reakcji wypierania metali z soli na podstawie potencjałów E°, kwasy nieutleniające vs utleniające (HNO₃ stęż./rozc., H₂SO₄ stęż. na gorąco), pasywacja na zimno Al, Fe i Cr oraz roztwarzanie metali amfoterycznych (Al, Zn) w NaOH(aq).",
        coreExplanation: [
          "<strong>Szereg napięciowy metali</strong> porządkuje półogniwa $\\ce{M^{n+}/M}$ według rosnącego standardowego potencjału redukcji $E^\\circ$. Im niższy (bardziej ujemny) potencjał $E^\\circ$, tym metal jest silniejszym <strong>reduktorem</strong>. Stąd wynika podstawowa reguła wypierania: <strong>metal o niższym $E^\\circ$ wypiera z wodnego roztworu soli jony metalu o wyższym $E^\\circ$</strong> (np. $\\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$, bo $E^\\circ_{\\ce{Fe^2+/Fe}} = -0{,}44\\text{ V} \\lt E^\\circ_{\\ce{Cu^2+/Cu}} = +0{,}34\\text{ V}$). Wyjątkiem są metale bardzo aktywne (litowce oraz Ca, Sr, Ba): w roztworach wodnych reagują one gwałtownie przede wszystkim z wodą ($\\ce{2 Na + 2 H2O -> 2 Na+ + 2 OH- + H2 ^}$), a powstające jony $\\ce{OH-}$ strącają wodorotlenek drugiego metalu (np. niebieski $\\ce{Cu(OH)2}$) zamiast wydzielenia wolnej miedzi.",
          "<strong>Kwasy nieutleniające</strong> ($\\ce{HCl}$, $\\ce{HBr}$, rozcieńczony $\\ce{H2SO4}$, $\\ce{CH3COOH}$) zawierają jedynie słaby utleniacz w postaci jonów $\\ce{H3O+}$ ($E^\\circ_{\\ce{2H+/H2}} = 0{,}00\\text{ V}$). Reagują więc <strong>wyłącznie z metalami o potencjale $E^\\circ \\lt 0\\text{ V}$</strong> (leżącymi przed wodorem), uwalniając wodór $\\ce{H2 ^}$. Żelazo z kwasem solnym czy rozcieńczonym kwasem siarkowym(VI) utlenia się wyłącznie do stopnia <strong>+II</strong> ($\\ce{Fe^2+}$), ponieważ $E^\\circ_{\\ce{Fe^3+/Fe^2+}} = +0{,}77\\text{ V} \\gt 0{,}00\\text{ V}$. Metale szlachetne i półszlachetne (Cu, Ag, Hg, Au, Pt) nie reagują z kwasami nieutleniającymi.",
          "<strong>Kwasy utleniające</strong> — kwas azotowy(V) $\\ce{HNO3}$ oraz stężony kwas siarkowy(VI) $\\ce{H2SO4}$ na gorąco — zawierają znacznie silniejsze akceptory elektronów ($\\ce{NO3-}$ w środowisku kwasowym lub cząsteczki $\\ce{H2SO4}$). Roztwarzają one także metale leżące za wodorem ($E^\\circ \\gt 0\\text{ V}$, np. Cu, Ag, Hg), lecz <strong>nigdy nie wydzielają wodoru</strong> (wyjątek: bardzo aktywne metale z bardzo rozcieńczonym kwasem mogą dawać domieszkę $\\ce{H2}$ lub redukować $\\ce{HNO3}$ do $\\ce{NH4NO3}$ albo $\\ce{H2SO4}$ do $\\ce{H2S}$). Ze stężonego $\\ce{HNO3}$ powstaje brunatny gaz $\\ce{NO2}$, z rozcieńczonego $\\ce{HNO3}$ bezbarwny $\\ce{NO}$ (brunatniejący na powietrzu wskutek utleniania do $\\ce{NO2}$), a z gorącego stężonego $\\ce{H2SO4}$ drażniący $\\ce{SO2}$. Złoto i platynę roztwarza dopiero <strong>woda królewska</strong> ($\\ce{HCl : HNO3} = 3 : 1$). $$[Reakcje Cu z kwasami utleniającymi | bez wydzielania H₂]\\begin{aligned} \\ce{Cu + 4 HNO3(stęż.)} &\\ce{-> Cu(NO3)2 + 2 NO2 ^ + 2 H2O} \\\\ \\ce{3 Cu + 8 HNO3(rozc.)} &\\ce{-> 3 Cu(NO3)2 + 2 NO ^ + 4 H2O} \\\\ \\ce{Cu + 2 H2SO4(stęż.)} &\\ce{->[T] CuSO4 + SO2 ^ + 2 H2O} \\end{aligned}$$",
          "Dwa kluczowe zjawiska specjalne w zadaniach maturalnych to <strong>pasywacja na zimno</strong> oraz <strong>reakcja metali amfoterycznych z zasadami</strong>. Glin, żelazo oraz chrom (<strong>Al, Fe, Cr</strong>) w <strong>zimnym stężonym $\\ce{HNO3}$ oraz zimnym stężonym $\\ce{H2SO4}$</strong> pokrywają się zwartą, szczelną warstwą tlenku, która odcina metal od kwasu i zatrzymuje reakcję (dopiero po ogrzaniu ze stężonym $\\ce{H2SO4}$ żelazo roztwarza się do $\\ce{Fe^3+}$ z wydzieleniem $\\ce{SO2}$!). Z kolei metale amfoteryczne — przede wszystkim <strong>glin (Al) i cynk (Zn)</strong> — reagują nie tylko z kwasami, lecz także z <strong>wodnym roztworem $\\ce{NaOH}$ lub $\\ce{KOH}$</strong>, roztwarzając się z wydzieleniem gazowego wodoru $\\ce{H2 ^}$ i utworzeniem rozpuszczalnych hydroksokompleksów (żelazo i miedź nie reagują z $\\ce{NaOH_{(aq)}}$!). $$[Roztwarzanie Al i Zn w NaOH(aq) | wydzielanie H₂]\\ce{2 Al + 2 OH- + 6 H2O -> 2 [Al(OH)4]- + 3 H2 ^} \\qquad | \\qquad \\ce{Zn + 2 OH- + 2 H2O -> [Zn(OH)4]^2- + H2 ^}$$",
        ],
        workedExamples: [
          {
            title: "Przykład 1: Identyfikacja metali Al, Fe i Cu przy użyciu dwóch odczynników",
            taskPrompt:
              "Dane są trzy nienumerowane płytki metaliczne: glin, żelazo i miedź. Zaproponuj dwuetapową analizę z użyciem $\\ce{HCl_{(aq)}}$ oraz $\\ce{NaOH_{(aq)}}$, która pozwoli jednoznacznie zidentyfikować każdy metal, i zapisz równania zachodzących reakcji.",
            givenAndEquation:
              "Potencjały: $E^\\circ(\\ce{Al^3+/Al}) = -1{,}66\\text{ V}$, $E^\\circ(\\ce{Fe^2+/Fe}) = -0{,}44\\text{ V}$, $E^\\circ(\\ce{Cu^2+/Cu}) = +0{,}34\\text{ V}$.",
            steps: [
              "Próbki wszystkich trzech metali zalewamy rozcieńczonym kwasem solnym ($\\ce{HCl_{(aq)}}$): miedź ($E^\\circ \\gt 0\\text{ V}$) nie reaguje, natomiast Al i Fe roztwarzają się z wydzieleniem pęcherzyków bezbarwnego gazu ($\\ce{H2}$).",
              "Równania z HCl: $\\ce{2 Al + 6 H+ -> 2 Al^3+ + 3 H2 ^}$ oraz $\\ce{Fe + 2 H+ -> Fe^2+ + H2 ^}$ (roztwór po żelazie zabarwia się jasnozielono).",
              "Nowe próbki dwóch metali aktywnych zalewamy wodnym roztworem $\\ce{NaOH_{(aq)}}$: żelazo nie wykazuje objawów reakcji, a glin roztwarza się gwałtownie z wydzieleniem wodoru.",
              "Równanie dla Al w zasadzie: $\\ce{2 Al + 2 OH- + 6 H2O -> 2 [Al(OH)4]- + 3 H2 ^}$.",
            ],
            finalAnswer:
              "<strong>Miedź</strong> nie reaguje z żadnym z odczynników; <strong>żelazo</strong> reaguje tylko z $\\ce{HCl}$ (dając $\\ce{Fe^2+}$ i $\\ce{H2}$); <strong>glin</strong> reaguje zarówno z $\\ce{HCl}$, jak i z $\\ce{NaOH_{(aq)}}$ (wydzielając $\\ce{H2}$).",
          },
          {
            title: "Przykład 2: Stechiometria reakcji miedzi ze stężonym i rozcieńczonym HNO₃",
            taskPrompt:
              "Próbkę czystej miedzi o masie $9{,}6\\text{ g}$ ($M(\\ce{Cu}) = 64\\text{ g/mol}$) roztworzono całkowicie w nadmiarze rozcieńczonego kwasu azotowego(V). Oblicz objętość wydzielonego gazu odmierzoną w warunkach normalnych ($V_m = 22{,}4\\text{ dm}^3/\\text{mol}$).",
            givenAndEquation:
              "$\\ce{3 Cu + 8 HNO3(rozc.) -> 3 Cu(NO3)2 + 2 NO ^ + 4 H2O}$",
            steps: [
              "Obliczamy liczbę moli miedzi: $n(\\ce{Cu}) = \\frac{9{,}6\\text{ g}}{64\\text{ g/mol}} = 0{,}15\\text{ mol}$.",
              "Ze stechiometrii równania z rozcieńczonym $\\ce{HNO3}$ na $3\\text{ mole Cu}$ przypadają $2\\text{ mole NO}$.",
              "Liczba moli wydzielonego tlenku azotu(II): $n(\\ce{NO}) = \\frac{2}{3} \\cdot 0{,}15\\text{ mol} = 0{,}10\\text{ mol}$.",
              "Objętość w warunkach normalnych: $V(\\ce{NO}) = 0{,}10\\text{ mol} \\cdot 22{,}4\\text{ dm}^3/\\text{mol} = 2{,}24\\text{ dm}^3$.",
            ],
            finalAnswer:
              "Wydzieliło się <strong>$2{,}24\\text{ dm}^3$ bezbarwnego gazu ($\\ce{NO}$)</strong> w warunkach normalnych.",
          },
        ],
        comparisonMatrix: {
          title: "Reaktywność kluczowych metali maturalnych wobec wody, kwasów i zasad",
          headers: [
            "Metal ($E^\\circ$)",
            "$\\ce{HCl}$ / $\\ce{H2SO4}$ rozc.",
            "Zimny stęż. $\\ce{HNO3}$ / stęż. $\\ce{H2SO4}$",
            "$\\ce{NaOH_{(aq)}}$",
          ],
          rows: [
            [
              "$\\ce{Na}$ ($-2{,}71\\text{ V}$)",
              "Wybuchowo (wypiera $\\ce{H2}$ najpierw z wody)",
              "Gwałtowna reakcja redoks (bez pasywacji)",
              "Reaguje z wodą z roztworu ($\\ce{H2 ^}$)",
            ],
            [
              "$\\ce{Al}$ ($-1{,}66\\text{ V}$)",
              "Roztwarza się ($\\ce{Al^3+} + \\ce{H2 ^}$)",
              "<strong>Pasywacja</strong> na zimno (szczelny tlenek)",
              "Roztwarza się ($\\ce{[Al(OH)4]-} + \\ce{H2 ^}$)",
            ],
            [
              "$\\ce{Zn}$ ($-0{,}76\\text{ V}$)",
              "Roztwarza się ($\\ce{Zn^2+} + \\ce{H2 ^}$)",
              "Reaguje ($\\ce{NO2 ^}$ w $\\ce{HNO3}$; $\\ce{SO2/H2S}$ w $\\ce{H2SO4}$)",
              "Roztwarza się ($\\ce{[Zn(OH)4]^2-} + \\ce{H2 ^}$)",
            ],
            [
              "$\\ce{Fe}$ ($-0{,}44\\text{ V}$)",
              "Roztwarza się do <strong>$\\ce{Fe^2+}$</strong> $+\\;\\ce{H2 ^}$",
              "<strong>Pasywacja</strong> na zimno; na gorąco w $\\ce{H2SO4}$ daje $\\ce{Fe^3+} + \\ce{SO2 ^}$",
              "Brak reakcji",
            ],
            [
              "$\\ce{Cu}$ ($+0{,}34\\text{ V}$)",
              "Brak reakcji",
              "Reaguje ze stęż. $\\ce{HNO3}$ ($\\ce{NO2 ^}$); z stęż. $\\ce{H2SO4}$ po ogrzaniu ($\\ce{SO2 ^}$)",
              "Brak reakcji",
            ],
          ],
          caption:
            "Zapamiętaj trójkę pasywującą na zimno (Al, Fe, Cr) oraz parę amfoteryczną roztwarzającą się w NaOH(aq) z wydzieleniem wodoru (Al, Zn).",
        },
        methodologyBox: {
          title:
            "Metodyka CKE: Doświadczalne wykazanie pasywacji glinu oraz różnicy między kwasem utleniającym i nieutleniającym",
          scenario:
            "Uczniowie wrzucili po jednym jednakowym pasku czystego glinu do dwóch probówek: do probówki 1 wlano $5\\text{ cm}^3$ stężonego kwasu azotowego(V) w temperaturze $20\\,^\\circ\\text{C}$, a do probówki 2 — $5\\text{ cm}^3$ stężonego kwasu solnego w temperaturze $20\\,^\\circ\\text{C}$. W probówce 1 nie zaobserwowano wydzielania gazu ani ubywania blaszki, podczas gdy w probówce 2 glin szybko roztworzył się z intensywnym wydzielaniem bezbarwnego gazu.",
          researchProblem:
            "Porównanie zachowania metalicznego glinu wobec zimnego stężonego $\\ce{HNO3}$ oraz stężonego $\\ce{HCl}$ w temperaturze pokojowej.",
          hypothesis:
            "Zimny stężony kwas azotowy(V) powoduje pasywację glinu przez wytworzenie szczelnej warstwy tlenku glinu, natomiast kwas solny roztwarza metal z wydzieleniem wodoru.",
          independentVariable:
            "Rodzaj użytego stężonego kwasu ($\\ce{HNO3}$ w probówce 1 vs $\\ce{HCl}$ w probówce 2).",
          dependentVariable:
            "Obecność lub brak widocznego roztwarzania metalu oraz wydzielania gazu.",
          controlSetup:
            "Jednakowa masa, powierzchnia (oczyszczona papierem ściernym) pasków glinu oraz ta sama temperatura pokojowa ($20\\,^\\circ\\text{C}$) w obu probówkach.",
          expectedConclusion:
            "Brak objawów reakcji w probówce 1 dowodzi pasywacji glinu w zimnym stężonym $\\ce{HNO3}$, podczas gdy w probówce 2 zachodzi reakcja $\\ce{2 Al + 6 H+ -> 2 Al^3+ + 3 H2 ^}$.",
        },
        keyTakeaways: [
          "Metal wypiera z roztworu soli jony innego metalu tylko wtedy, gdy ma od niego niższy potencjał standardowy $E^\\circ$ (z wyjątkiem litowców i Ca–Ba, które reagują najpierw z wodą).",
          "Kwasy nieutleniające ($\\ce{HCl}$, rozc. $\\ce{H2SO4}$) reagują tylko z metalami o $E^\\circ \\lt 0\\text{ V}$, dając wodór (a z żelazem wyłącznie $\\ce{Fe^2+}$).",
          "Kwasy utleniające ($\\ce{HNO3}$, gorący stęż. $\\ce{H2SO4}$) roztwarzają także Cu, Ag i Hg, wydzielając tlenki azotu ($\\ce{NO2}$/$\\ce{NO}$) lub $\\ce{SO2}$ zamiast $\\ce{H2}$.",
          "Glin, żelazo i chrom ($\\ce{Al}$, $\\ce{Fe}$, $\\ce{Cr}$) ulegają pasywacji w zimnym stężonym $\\ce{HNO3}$ oraz zimnym stężonym $\\ce{H2SO4}$.",
          "Glin i cynk ($\\ce{Al}$, $\\ce{Zn}$) roztwarzają się w wodnych roztworach mocnych zasad ($\\ce{NaOH}$, $\\ce{KOH}$), wydzielając $\\ce{H2 ^}$ i tworząc hydroksokompleksy.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Do roztworu CuSO₄ wrzucono kawałek metalicznego sodu, w wyniku czego na dnie naczynia osadziła się czysta miedź: 2 Na + CuSO₄ → Na₂SO₄ + Cu.",
            correctAnswer:
              "Sód w roztworze wodnym reaguje najpierw gwałtownie z wodą ($\\ce{2 Na + 2 H2O -> 2 NaOH + H2 ^}$), a powstające jony $\\ce{OH-}$ strącają <strong>niebieski osad $\\ce{Cu(OH)2}$</strong> — <strong>czysta miedź nie powstaje</strong>.",
            examinerReason:
              "Litowce i wapniowce o bardzo ujemnym potencjale wypierają w pierwszej kolejności wodór z wody, dlatego nie nadają się do redukcji kationów metali z roztworów wodnych.",
          },
          {
            wrongAnswer:
              "Żelazo reaguje z kwasem solnym z wydzieleniem wodoru, tworząc chlorek żelaza(III): 2 Fe + 6 HCl → 2 FeCl₃ + 3 H₂.",
            correctAnswer:
              "Jony $\\ce{H+}$ z $\\ce{HCl}$ są zbyt słabym utleniaczem, aby utlenić żelazo do $\\ce{Fe^3+}$; produktem reakcji jest <strong>chlorek żelaza(II)</strong>: <strong>$\\ce{Fe + 2 HCl -> FeCl2 + H2 ^}$</strong>.",
            examinerReason:
              "E°(Fe³⁺/Fe²⁺) = +0,77 V przewyższa E°(2H⁺/H₂) = 0,00 V, więc jon wodorowy utlenia żelazo wyłącznie do Fe²⁺ (dopiero Cl₂, HNO₃ lub gorący stęż. H₂SO₄ dają Fe³⁺).",
          },
          {
            wrongAnswer:
              "Wiórki glinu wrzucone do wodnego roztworu NaOH pokrywają się pasywną warstwą wodorotlenku glinu i nie reagują.",
            correctAnswer:
              "Glin ma charakter amfoteryczny i roztwarza się w $\\ce{NaOH_{(aq)}}$ z wydzieleniem <strong>gazowego wodoru</strong>, tworząc rozpuszczalny kompleks: <strong>$\\ce{2 Al + 2 OH- + 6 H2O -> 2 [Al(OH)4]- + 3 H2 ^}$</strong>.",
            examinerReason:
              "Mylenie pasywacji glinu w zimnym stężonym HNO₃ z jego wysoką reaktywnością w środowisku alkalicznym.",
          },
          {
            wrongAnswer:
              "Do roztworzenia płytki miedzianej wystarczy polać ją zimnym stężonym kwasem siarkowym(VI) H₂SO₄.",
            correctAnswer:
              "W temperaturze pokojowej miedź praktycznie nie reaguje ze stężonym $\\ce{H2SO4}$ — aby zaszło utlenianie miedzi do $\\ce{CuSO4}$ z wydzieleniem $\\ce{SO2 ^}$, konieczne jest <strong>ogrzewanie układu</strong> (w odróżnieniu od stężonego $\\ce{HNO3}$, który reaguje już na zimno).",
            examinerReason:
              "Klucz CKE wymaga znajomości warunku temperatury ($T$) przy reakcji stężonego H₂SO₄ z metalami półszlachetnymi.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m7-l3-tf-1",
            type: "tf",
            statement:
              "W temperaturze pokojowej płytka glinowa zanurzona w stężonym kwasie azotowym(V) nie ulega widocznemu roztwarzaniu z powodu pasywacji.",
            isTrue: true,
            explanation:
              "Prawda — Al, Fe oraz Cr pokrywają się w zimnym stężonym HNO₃ (i zimnym stężonym H₂SO₄) zwartą warstewką pasywnego tlenku, która chroni metal przed dalszym atakiem kwasu.",
          },
          {
            id: "chem-m7-l3-tf-2",
            type: "tf",
            statement:
              "Po ogrzaniu żelaza z nadmiarem stężonego kwasu siarkowego(VI) powstaje wyłącznie siarczan(VI) żelaza(II) oraz gazowy wodór.",
            isTrue: false,
            explanation:
              "Fałsz — gorący stężony H₂SO₄ jest silnym kwasem utleniającym, dlatego utlenia żelazo aż do stopnia +III (Fe₂(SO₄)₃), a produktem redukcji kwasu jest SO₂, nigdy H₂.",
          },
          {
            id: "chem-m7-l3-mcq-1",
            type: "mcq",
            question:
              "Do dwóch probówek z opiłkami srebra dolano: do probówki I — kwas solny ($\\ce{HCl}$), a do probówki II — stężony kwas azotowy(V) ($\\ce{HNO3}$). Jakie obserwacje zanotowano?",
            options: [
              "W obu probówkach wydzielił się bezbarwny gaz (odpowiednio $\\ce{H2}$ i $\\ce{NO}$).",
              "W probówce I brak objawów reakcji, a w probówce II roztworzenie srebra i wydzielenie brunatnego gazu.",
              "W probówce I wydzielił się wodór, a w probówce II srebro uległo pasywacji.",
              "W obu probówkach nie zaobserwowano żadnych zmian, ponieważ srebro jest metalem szlachetnym.",
            ],
            correctIndex: 1,
            explanation:
              "Srebro ma E° = +0,80 V (> 0 V), więc nie wypiera wodoru z kwasu nieutleniającego HCl (probówka I — brak zmian), natomiast reaguje ze stężonym HNO₃, dając rozpuszczalny AgNO₃ i brunatny gaz NO₂.",
          },
          {
            id: "chem-m7-l3-open-1",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Dany jest zbiór trzech metali: Mg, Fe, Cu ($E^\\circ$ kolejno: $-2{,}37\\text{ V}$; $-0{,}44\\text{ V}$; $+0{,}34\\text{ V}$). Zaproponuj jedno doświadczenie z użyciem wyłącznie jednego wodnego roztworu wybranego z $\\{\\ce{HCl}, \\ce{CuSO4}, \\ce{FeSO4}\\}$, które pozwoli jednoznacznie odróżnić żelazo od miedzi, oraz zapisz równanie zachodzącej reakcji w formie jonowej skróconej.",
            modelAnswer:
              "Do dwóch probówek z próbkami badanych metali dodajemy <strong>kwas solny $\\ce{HCl}$</strong> (lub roztwór $\\ce{CuSO4}$). W probówce z żelazem wydzielają się pęcherzyki bezbarwnego gazu ($\\ce{H2}$), a roztwór przyjmuje jasnozieloną barwę (<strong>$\\ce{Fe + 2 H+ -> Fe^2+ + H2 ^}$</strong>), natomiast w probówce z miedzią nie zachodzą żadne zmiany, ponieważ $E^\\circ(\\ce{Cu^2+/Cu}) \\gt E^\\circ(\\ce{2H+/H2})$.",
            rubricChecklist: [
              "wskazano właściwy odczynnik różnicujący (HCl albo CuSO₄(aq))",
              "podano jednoznaczne obserwacje dla żelaza (wydzielanie gazu / zmiana barwy / nalot miedzi) oraz brak reakcji dla miedzi",
              "zapisano poprawne równanie jonowe skrócone (Fe + 2 H⁺ → Fe²⁺ + H₂ lub Fe + Cu²⁺ → Fe²⁺ + Cu)",
            ],
          },
          {
            id: "chem-m7-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Napisz w formie jonowej skróconej równanie reakcji cynku z wodnym roztworem wodorotlenku sodu oraz wskaż utleniacz i reduktor w tym procesie.",
            modelAnswer:
              "Równanie jonowe skrócone: <strong>$\\ce{Zn + 2 OH- + 2 H2O -> [Zn(OH)4]^2- + H2 ^}$</strong>. Reduktorem jest <strong>metaliczny cynk ($\\ce{Zn}$)</strong> (jego SU rośnie z $0$ do $+\\text{II}$), a utleniaczem jest <strong>woda ($\\ce{H2O}$)</strong> (atom wodoru redukuje się z $+\\text{I}$ do $0$).",
            rubricChecklist: [
              "zapisano poprawne równanie jonowe skrócone z kompleksem [Zn(OH)₄]²⁻ i gazem H₂",
              "wskazano cynk jako reduktor",
              "wskazano wodę jako utleniacz (zmiana SU wodoru z +I do 0)",
            ],
          },
          {
            id: "chem-m7-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, dlaczego w reakcji kawałka potasu z wodnym roztworem siarczanu(VI) miedzi(II) zamiast metalicznej miedzi strąca się niebieski galaretowaty osad i wydziela się gaz.",
            modelAnswer:
              "Potas ma bardzo niski potencjał standardowy ($E^\\circ = -2{,}93\\text{ V}$), dlatego w roztworze wodnym <strong>reaguje najpierw gwałtownie z wodą</strong> ($\\ce{2 K + 2 H2O -> 2 K+ + 2 OH- + H2 ^}$), co powoduje wydzielenie bezbarwnego wodoru. Powstające jony $\\ce{OH-}$ reagują następnie z jonami $\\ce{Cu^2+}$, strącając <strong>trudno rozpuszczalny niebieski osad $\\ce{Cu(OH)2}$</strong>.",
            rubricChecklist: [
              "wskazano pierwszeństwo reakcji potasu z wodą z wydzieleniem H₂ i powstaniem jonów OH⁻",
              "powiązano pojawienie się jonów OH⁻ ze strąceniem niebieskiego osadu Cu(OH)₂",
              "wykluczono bezpośrednie wyparcie metalicznej miedzi w roztworze wodnym",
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
        estimatedMinutes: 22,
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
          "Zapis schematu ogniwa IUPAC, anoda/katoda, SEM, wpływ stężenia na potencjał elektrody (intuicja równania Nernsta), korozja elektrochemiczna i ochrona protektorowa, elektroliza stopionych soli vs roztworów wodnych (NaCl, CuSO₄ na elektrodach Pt i Cu) oraz prawa Faradaya.",
        coreExplanation: [
          "W każdym układzie elektrochemicznym obowiązuje niezmienna reguła procesów: <strong>anoda to miejsce utleniania</strong>, a <strong>katoda to miejsce redukcji</strong> (<em>A–U, K–R</em>). W <strong>ogniwie galwanicznym</strong> zachodzi reakcja samorzutna ($\\Delta G \\lt 0$): anodą jest półogniwo o niższym potencjale i ma znak <strong>ujemny (−)</strong>, ponieważ dostarcza elektrony do obwodu zewnętrznego, natomiast katodą jest półogniwo o wyższym potencjale i ma znak <strong>dodatni (+)</strong>. Zapis schematyczny IUPAC umieszczamy od anody do katody, rozdzielając granice faz jedną kreską, a <strong>klucz elektrolityczny</strong> dwiema kreskami (przez klucz migrują jony obojętne — aniony w stronę anody, kationy w stronę katody — zamykając obwód). W warunkach standardowych ($c = 1\\text{ mol/dm}^3$, $298\\text{ K}$) $\\text{SEM} = E^\\circ_{\\text{K}} - E^\\circ_{\\text{A}}$. Zgodnie z <strong>intuicją równania Nernsta</strong> ($E = E^\\circ + \\frac{0{,}059}{z}\\log\\frac{[\\text{ox}]}{[\\text{red}]}$ w $298\\text{ K}$) wzrost stężenia kationów przy katodzie (np. $[\\ce{Cu^2+}]$) lub spadek stężenia kationów przy anodzie (np. $[\\ce{Zn^2+}]$) podwyższa SEM ogniwa; na tej samej zasadzie pracują ogniwa stężeniowe (anodą jest elektroda w roztworze bardziej rozcieńczonym). $$[Ogniwo Daniella | zapis IUPAC i korekta stężeniowa]\\ce{(-) Zn(s) | Zn^{2+}(aq) || Cu^{2+}(aq) | Cu(s) (+)} \\qquad \\text{SEM}^\\circ = E^\\circ_{\\text{K}} - E^\\circ_{\\text{A}} = +0{,}34 - (-0{,}76) = 1{,}10\\text{ V}$$",
          "<strong>Korozja elektrochemiczna</strong> polega na utworzeniu zwartego mikroogniwa na styku dwóch metali w obecności wody z rozpuszczonym elektrolitem (i tlenem jako depolaryzatorem katodowym): zawsze koroduje metal o <strong>niższym potencjale $E^\\circ$</strong> (staje się anodą). Dlatego zarysowana blacha ocynkowana ($\\ce{Zn}$ na $\\ce{Fe}$) nie rdzewieje — utlenia się cynk ($E^\\circ = -0{,}76\\text{ V} \\lt -0{,}44\\text{ V}$), stanowiąc <strong>ochronę protektorową (katodową)</strong> stali; odwrotnie, po zarysowaniu puszki cynowanej ($\\ce{Sn}$ na $\\ce{Fe}$, $E^\\circ_{\\ce{Sn^2+/Sn}} = -0{,}14\\text{ V}$) żelazo staje się anodą i koroduje szybciej niż bez powłoki.",
          "W <strong>elektrolizie</strong> zewnętrzne źródło prądu stałego wymusza proces ($\Delta G \\gt 0$), co <strong>odwraca biegunowość</strong>: katoda (redukcja) jest ujemna (−), a anoda (utlenianie) dodatnia (+). W <strong>stopionej soli</strong> (np. $\\ce{NaCl_{(c)}}$) brak wody pozwala zredukować kation $\\ce{Na+}$ do sodu na katodzie oraz utlenić $\\ce{Cl-}$ do $\\ce{Cl2}$ na anodzie. W <strong>roztworze wodnym</strong> na elektrodach obojętnych (Pt, C) konkuruje woda: na katodzie kationy 1. i 2. grupy oraz $\\ce{Al^3+}$ nie redukują się (redukuje się woda do $\\ce{H2 ^}$ i $\\ce{OH-}$), a kationy o $E^\\circ \\ge E^\\circ_{\\ce{Zn^2+/Zn}}$ (np. $\\ce{Cu^2+}$, $\\ce{Ag+}$, $\\ce{H+}$) wydzielają się przed wodą. Na anodzie utleniają się $\\ce{I-}$, $\\ce{Br-}$, $\\ce{Cl-}$, natomiast aniony tlenowe ($\\ce{SO4^2-}$, $\\ce{NO3-}$, $\\ce{PO4^3-}$) i $\\ce{F-}$ nie utleniają się — utlenia się woda do $\\ce{O2 ^}$ i $\\ce{H+}$. Kluczowe dla CKE jest porównanie elektrolizy $\\ce{CuSO4_{(aq)}}$ na <strong>elektrodach obojętnych (Pt/C)</strong> (na anodzie leci $\\ce{O2 ^}$ i spada pH) oraz na <strong>elektrodach miedzianych (Cu)</strong> (anoda miedziana sama się roztwarza: $\\ce{Cu -> Cu^2+ + 2 e-}$, więc $[\\ce{Cu^2+}]$ i pH roztworu nie ulegają zmianie — elektrorafinacja miedzi!). $$[NaCl(c) vs NaCl(aq) oraz CuSO₄(aq) na Pt vs Cu | porównanie CKE]\\begin{aligned} \\ce{NaCl(aq),\\;Pt}:&\\quad \\text{K(-): } \\ce{2 H2O + 2 e- -> H2 ^ + 2 OH-},\\quad \\text{A(+): } \\ce{2 Cl- -> Cl2 ^ + 2 e-} \\\\ \\ce{CuSO4(aq),\\;Pt}:&\\quad \\text{K(-): } \\ce{Cu^2+ + 2 e- -> Cu},\\quad \\text{A(+): } \\ce{2 H2O -> O2 ^ + 4 H+ + 4 e-} \\\\ \\ce{CuSO4(aq),\\;Cu}:&\\quad \\text{K(-): } \\ce{Cu^2+ + 2 e- -> Cu},\\quad \\text{A(+): } \\ce{Cu -> Cu^2+ + 2 e-} \\end{aligned}$$",
          "Do zadań rachunkowych z elektrolizy stosujemy <strong>prawa Faradaya</strong>: całkowity ładunek $Q = I \\cdot t = z \\cdot n \\cdot F$, gdzie natężenie $I$ podajemy w amperach ($\\text{A}$), czas $t$ w sekundach ($\\text{s}$), $z$ oznacza liczbę moli elektronów na $1\\text{ mol}$ produktu w półreakcji, a stała Faradaya wynosi $F \\approx 96\\,500\\text{ C/mol}$. Liczba moli elektronów $n_{\\text{e}^-} = \\frac{I \\cdot t}{F}$ pozwala jednocześnie wyznaczyć masę metalu na katodzie, objętość gazu na anodzie oraz liczbę moli powstałych jonów $\\ce{H+}$ lub $\\ce{OH-}$ i końcowe pH roztworu.",
        ],
        workedExamples: [
          {
            title: "Przykład 1: Elektroliza CuSO₄(aq) ze stałą Faradaya i wyznaczeniem pH po procesie",
            taskPrompt:
              "Przez $200\\text{ cm}^3$ wodnego roztworu $\\ce{CuSO4}$ o stężeniu $0{,}20\\text{ mol/dm}^3$ przepuszczano z użyciem elektrod platynowych prąd o natężeniu $I = 2{,}0\\text{ A}$ przez $t = 965\\text{ s}$ ($F = 96\\,500\\text{ C/mol}$, $M(\\ce{Cu}) = 64\\text{ g/mol}$). Oblicz masę wydzielonej miedzi oraz pH roztworu po elektrolizie (zakładając stałą objętość roztworu i pomijając hydrolizę).",
            givenAndEquation:
              "K(−): $\\ce{Cu^2+ + 2 e- -> Cu}$; A(+): $\\ce{2 H2O -> O2 ^ + 4 H+ + 4 e-}$.",
            steps: [
              "Obliczamy ładunek i mole elektronów: $Q = I \\cdot t = 2{,}0 \\cdot 965 = 1930\\text{ C}$, skąd $n(\\text{e}^-) = \\frac{1930}{96\\,500} = 0{,}020\\text{ mol}$.",
              "Sprawdzamy początkowe mole jonów $\\ce{Cu^2+}$: $n_0(\\ce{Cu^2+}) = 0{,}20 \\cdot 0{,}200 = 0{,}040\\text{ mol}$, a na $0{,}020\\text{ mol e}^-$ potrzeba tylko $0{,}010\\text{ mol Cu}^{2+}$ (jony miedzi pozostają w nadmiarze, nie wydziela się wodór!).",
              "Masa miedzi na katodzie: $m(\\ce{Cu}) = 0{,}010\\text{ mol} \\cdot 64\\text{ g/mol} = 0{,}64\\text{ g}$.",
              "Na anodzie $4\\text{ mole e}^-$ generują $4\\text{ mole H}^+$ ($1 : 1$), więc $n(\\ce{H+}) = 0{,}020\\text{ mol}$; stężenie $[\\ce{H+}] = \\frac{0{,}020\\text{ mol}}{0{,}200\\text{ dm}^3} = 0{,}10\\text{ mol/dm}^3$, czyli $\\text{pH} = -\\log(0{,}10) = 1{,}0$.",
            ],
            finalAnswer:
              "Na katodzie wydzieliło się <strong>$0{,}64\\text{ g}$ miedzi</strong>, a pH roztworu po elektrolizie wynosi <strong>$1{,}0$</strong>.",
          },
          {
            title: "Przykład 2: Ogniwo stężeniowe i wpływ zmiany stężenia na SEM",
            taskPrompt:
              "Zbudowano ogniwo srebrowe $\\ce{(-) Ag(s) | Ag+(aq, c1 = 0,01 mol/dm^3) || Ag+(aq, c2 = 1,0 mol/dm^3) | Ag(s) (+)}$. Wskaż kierunek przepływu elektronów, kierunek migracji anionów $\\ce{NO3-}$ z klucza elektrolitycznego oraz oblicz SEM ogniwa w $298\\text{ K}$.",
            givenAndEquation:
              "$E_{\\text{Ag}^+/\\text{Ag}} = E^\\circ + 0{,}059 \\cdot \\log[\\ce{Ag+}]$ ($z = 1$, $T = 298\\text{ K}$).",
            steps: [
              "W półogniwie o niższym stężeniu ($c_1 = 0{,}01\\text{ mol/dm}^3$) potencjał wynosi $E_{\\text{A}} = E^\\circ + 0{,}059 \\cdot (-2) = E^\\circ - 0{,}118\\text{ V}$, dlatego jest ono anodą (−).",
              "W półogniwie o stężeniu $c_2 = 1{,}0\\text{ mol/dm}^3$ potencjał wynosi $E_{\\text{K}} = E^\\circ + 0{,}059 \\cdot 0 = E^\\circ$, więc stanowi ono katodę (+).",
              "Elektrony płyną w obwodzie zewnętrznym od anody (−) do katody (+), a aniony $\\ce{NO3-}$ w kluczu elektrolitycznym migrują do przestrzeni anodowej, kompensując przyrost jonów $\\ce{Ag+}$.",
              "Obliczamy siłę elektromotoryczną: $\\text{SEM} = E_{\\text{K}} - E_{\\text{A}} = E^\\circ - (E^\\circ - 0{,}118\\text{ V}) = 0{,}118\\text{ V}$.",
            ],
            finalAnswer:
              "Elektrony płyną od półogniwa z $c_1 = 0{,}01\\text{ mol/dm}^3$ do $c_2 = 1{,}0\\text{ mol/dm}^3$, aniony $\\ce{NO3-}$ migrują do <strong>anody</strong>, a <strong>$\\text{SEM} = 0{,}118\\text{ V}$</strong>.",
          },
        ],
        comparisonMatrix: {
          title: "Porównanie ogniwa galwanicznego i wariantów elektrolizy w arkuszach CKE",
          headers: [
            "Układ elektrochemiczny",
            "Znak i proces na anodzie / katodzie",
            "Produkty i zmiana stężenia / pH",
            "Kluczowy detal CKE",
          ],
          rows: [
            [
              "Ogniwo galwaniczne ($\\Delta G \\lt 0$)",
              "Anoda (−): utlenianie; Katoda (+): redukcja",
              "Anoda często traci masę; na katodzie osadza się metal",
              "$\\text{SEM} = E^\\circ_{\\text{K}} - E^\\circ_{\\text{A}}$; klucz wyrównuje ładunek",
            ],
            [
              "Elektroliza $\\ce{NaCl_{(c)}}$ (stopiony)",
              "Katoda (−): $\\ce{Na+ + e- -> Na}$; Anoda (+): $\\ce{2 Cl- -> Cl2 ^ + 2 e-}$",
              "Czysty metaliczny sód oraz chlor gazowy",
              "Brak wody — redukuje się nawet bardzo aktywny $\\ce{Na+}$",
            ],
            [
              "Elektroliza $\\ce{NaCl_{(aq)}}$ (elektrody Pt)",
              "Katoda (−): $\\ce{2 H2O -> H2 ^ + 2 OH-}$; Anoda (+): $\\ce{2 Cl- -> Cl2 ^ + 2 e-}$",
              "W roztworze powstaje $\\ce{NaOH}$ (pH rośnie)",
              "Kation $\\ce{Na+}$ nie redukuje się z wody; leci $\\ce{H2}$ i $\\ce{Cl2}$",
            ],
            [
              "Elektroliza $\\ce{CuSO4_{(aq)}}$ (elektrody Pt vs Cu)",
              "Na Pt: K daje $\\ce{Cu}$, A daje $\\ce{O2 ^ + 4 H+}$; na Cu: A roztwarza $\\ce{Cu -> Cu^2+}$",
              "Na Pt: błękit blednie i pH spada; na Cu: $[\\ce{Cu^2+}]$ i pH stałe",
              "Elektroda miedziana jest elektrodą czynną (elektrorafinacja)",
            ],
          ],
          caption:
            "W ogniwie i w elektrolizerze definicje procesów są identyczne (Anoda = Utlenianie, Katoda = Redukcja), odwracają się wyłącznie znaki biegunów oraz spontaniczność procesu.",
        },
        methodologyBox: {
          title:
            "Metodyka CKE: Badanie korozji elektrochemicznej żelaza w styku z cynkiem i miedzią (ochrona protektorowa)",
          scenario:
            "Do dwóch szalek Petriego wlano ciepły roztwór agaru zawierający $\\ce{NaCl}$, fenoloftaleinę oraz heksacyjanożelazian(III) potasu $\\ce{K3[Fe(CN)6]}$ (wykrywacz jonów $\\ce{Fe^2+}$ dający granatowy osad błękitu Turnbulla). Na szalce 1 umieszczono żelazny gwóźdź owinięty drutem miedzianym, a na szalce 2 — identyczny gwóźdź owinięty blaszką cynkową. Po zastygnięciu żelu wokół gwoździa na szalce 1 pojawiło się intensywne granatowe zabarwienie (a wokół miedzi malinowe), podczas gdy na szalce 2 przy gwoździu nie było granatowej barwy (pojawiło się białe zmętnienie przy cynku i malinowa barwa przy gwoździu).",
          researchProblem:
            "Wpływ rodzaju metalu stykającego się z żelazem na kierunek korozji elektrochemicznej żelaza w roztworze elektrolitu.",
          hypothesis:
            "Kontakt żelaza z metalem o wyższym potencjale ($\\ce{Cu}$) przyspiesza korozję żelaza, natomiast kontakt z metalem o niższym potencjale ($\\ce{Zn}$) chroni żelazo przed utlenianiem.",
          independentVariable:
            "Rodzaj metalu połączonego elektrycznie z żelaznym gwoździem (miedź na szalce 1 vs cynk na szalce 2).",
          dependentVariable:
            "Obecność jonów $\\ce{Fe^2+}$ (granatowe zabarwienie błękitu Turnbulla) oraz stref alkalizacji $\\ce{OH-}$ (malinowa barwa fenoloftaleiny).",
          controlSetup:
            "Równoległy żelazny gwóźdź bez styku z innym metalem zatopiony w identycznym żelu z tymi samymi wskaźnikami w tej samej temperaturze.",
          expectedConclusion:
            "Na szalce 1 żelazo pełni rolę anody ($\\ce{Fe -> Fe^2+ + 2 e-}$), co wykrywa błękit Turnbulla, a na katodzie miedzianej redukuje się tlen ($\\ce{O2 + 2 H2O + 4 e- -> 4 OH-}$ — malinowa barwa). Na szalce 2 anodą staje się cynk ($E^\\circ = -0{,}76\\text{ V} \\lt -0{,}44\\text{ V}$), chroniąc katodowy gwóźdź żelazny przed korozją.",
        },
        keyTakeaways: [
          "Zawsze: Anoda = Utlenianie, Katoda = Redukcja. W ogniwie Anoda (−), Katoda (+); w elektrolizie Katoda (−), Anoda (+).",
          "Schemat ogniwa pisz od anody do katody; $\\text{SEM} = E^\\circ_{\\text{K}} - E^\\circ_{\\text{A}}$ rośnie przy zwiększeniu stężenia kationów katodowych lub rozcieńczeniu elektrolitu anodowego.",
          "W korozji elektrochemicznej i ochronie protektorowej utlenia się zawsze metal o niższym potencjale $E^\\circ$ ($\\ce{Zn}$ chroni $\\ce{Fe}$, natomiast $\\ce{Sn}$ lub $\\ce{Cu}$ przyspieszają korozję zarysowanej stali).",
          "W roztworach wodnych kationy 1. i 2. grupy oraz $\\ce{Al^3+}$ nie redukują się (leci $\\ce{H2}$), a aniony kwasów tlenowych ($\\ce{SO4^2-}$, $\\ce{NO3-}$) i $\\ce{F-}$ nie utleniają się (leci $\\ce{O2}$); na anodzie miedzianej utlenia się sama miedź.",
          "Prawa Faradaya: $Q = I \\cdot t = z \\cdot n \\cdot F$ ($F \\approx 96\\,500\\text{ C/mol}$) łączą ładunek z masą, objętością gazu i zmianą pH.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Podczas elektrolizy wodnego roztworu K₂SO₄ na katodzie wydziela się potas, a na anodzie siarka lub SO₂.",
            correctAnswer:
              "Ani jony $\\ce{K+}$, ani aniony $\\ce{SO4^2-}$ nie ulegają wyładowaniu — zachodzi praktycznie <strong>elektroliza wody</strong>: na katodzie (−) wydziela się <strong>$\\ce{H2}$</strong> (odczyn zasadowy), a na anodzie (+) wydziela się <strong>$\\ce{O2}$</strong> (odczyn kwasowy).",
            examinerReason:
              "Pominięcie konkurencji wody prowadzi do błędnych produktów elektrolizy soli mocnych zasad i kwasów tlenowych.",
          },
          {
            wrongAnswer:
              "Aby z roztworu CuSO₄ wydzieliło się na katodzie 0,5 mola miedzi, przez elektrolizer musi przepłynąć ładunek 0,5 F = 48 250 C.",
            correctAnswer:
              "Redukcja jednego mola jonów $\\ce{Cu^2+}$ do $\\ce{Cu}$ wymaga <strong>2 moli elektronów</strong> ($\\ce{Cu^2+ + 2 e- -> Cu}$), więc na $0{,}5\\text{ mola Cu}$ potrzeba <strong>$1{,}0\\text{ mol e}^-$, czyli $1\\,F = 96\\,500\\text{ C}$</strong>.",
            examinerReason:
              "Zapominanie o współczynniku stechiometrycznym elektronów z w wartościowości jonu przy przeliczaniu ładunku Faradaya.",
          },
          {
            wrongAnswer:
              "Podczas elektrolizy wodnego roztworu CuSO₄ z użyciem elektrod miedzianych na anodzie wydziela się tlen, a stężenie jonów Cu²⁺ maleje.",
            correctAnswer:
              "Miedź ma niższy potencjał utleniania niż woda, dlatego <strong>anoda miedziana roztwarza się</strong> ($\\ce{Cu -> Cu^2+ + 2 e-}$); tlen się nie wydziela, a stężenie $[\\ce{Cu^2+}]$ i pH roztworu pozostają <strong>stałe</strong>.",
            examinerReason:
              "Przenoszenie wyników dla elektrod obojętnych (Pt, C) na układ z elektrodami czynnymi (Cu, Ag).",
          },
          {
            wrongAnswer:
              "Gdy blacha stalowa pokryta cyną (biała blacha) zostanie zarysowana w wilgotnym powietrzu, koroduje najpierw cyna, chroniąc żelazo tak jak cynk.",
            correctAnswer:
              "Cyna ma <strong>wyższy potencjał</strong> ($E^\\circ = -0{,}14\\text{ V}$) niż żelazo ($E^\\circ = -0{,}44\\text{ V}$), więc w miejscu rysy to <strong>żelazo staje się anodą</strong> i koroduje szybciej niż bez powłoki.",
            examinerReason:
              "Mylenie powłoki pasywno-mechanicznej (Sn, Cu) z ochroną anodową/protektorową (Zn, Mg).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m7-l4-tf-1",
            type: "tf",
            statement:
              "W ogniwie galwanicznym podczas jego pracy masa anody zazwyczaj maleje (jeśli stanowi ją roztwarzający się metal), a elektrony płyną w obwodzie zewnętrznym od anody (−) do katody (+).",
            isTrue: true,
            explanation:
              "Prawda — na anodzie zachodzi utlenianie metalu do kationów przechodzących do roztworu, a uwolnione elektrony wędrują drutem do katody (+), gdzie redukują depolaryzator.",
          },
          {
            id: "chem-m7-l4-tf-2",
            type: "tf",
            statement:
              "Podczas elektrolizy wodnego roztworu $\\ce{NaCl}$ na elektrodach platynowych na katodzie osadza się metaliczny sód, ponieważ ma on duży udział jonowy w roztworze.",
            isTrue: false,
            explanation:
              "Fałsz — metaliczny sód na katodzie można otrzymać wyłącznie podczas elektrolizy stopionego NaCl. W roztworze wodnym redukuje się woda, wydzielając H₂ i jony OH⁻.",
          },
          {
            id: "chem-m7-l4-mcq-1",
            type: "mcq",
            question:
              "Jak zmienia się odczyn (pH) roztworu w przestrzeni przykatodowej oraz całkowity skład roztworu podczas elektrolizy wodnego roztworu $\\ce{NaCl}$ z użyciem elektrod platynowych?",
            options: [
              "pH przy katodzie spada (powstają jony $\\ce{H+}$), a stężenie $\\ce{NaCl}$ nie zmienia się.",
              "pH przy katodzie rośnie (powstają jony $\\ce{OH-}$), a w całym roztworze stopniowo powstaje $\\ce{NaOH}$.",
              "pH przy katodzie nie zmienia się, ponieważ na katodzie osadza się metaliczny sód.",
              "pH przy anodzie rośnie wskutek utleniania wody do tlenu i jonów $\\ce{OH-}$.",
            ],
            correctIndex: 1,
            explanation:
              "Na katodzie (−) woda redukuje się według równania 2 H₂O + 2 e⁻ → H₂↑ + 2 OH⁻, co podnosi pH w przestrzeni przykatodowej, a z ubywających jonów Cl⁻ (utlenianych na anodzie do Cl₂) i pozostających Na⁺ tworzy się w roztworze NaOH.",
          },
          {
            id: "chem-m7-l4-open-1",
            type: "open-rubric",
            operationalVerb: "Oblicz i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Przez wodny roztwór $\\ce{AgNO3}$ przepuszczano prąd o natężeniu $I = 2{,}0\\text{ A}$ przez czas $t = 965\\text{ s}$ ($F = 96\\,500\\text{ C/mol}$, $M(\\ce{Ag}) = 108\\text{ g/mol}$). Zapisz równanie procesu anodowego na elektrodzie platynowej oraz oblicz masę srebra wydzielonego na katodzie.",
            modelAnswer:
              "Anoda (+): <strong>$\\ce{2 H2O -> O2 ^ + 4 H+ + 4 e-}$</strong>. Całkowity ładunek: $Q = I \\cdot t = 2{,}0\\text{ A} \\cdot 965\\text{ s} = 1930\\text{ C}$. Liczba moli elektronów: $n(\\text{e}^-) = 1930 / 96\\,500 = 0{,}02\\text{ mol}$. Z równania katodowego $\\ce{Ag+ + e- -> Ag}$ wynika, że $n(\\ce{Ag}) = 0{,}02\\text{ mol}$, czyli <strong>$m(\\ce{Ag}) = 0{,}02\\text{ mol} \\cdot 108\\text{ g/mol} = 2{,}16\\text{ g}$</strong>.",
            rubricChecklist: [
              "poprawny zapis równania utleniania wody na anodzie (2 H₂O → O₂ + 4 H⁺ + 4 e⁻)",
              "poprawne wyliczenie ładunku Q = 1930 C oraz liczby moli elektronów n(e⁻) = 0,02 mol",
              "poprawna masa srebra m(Ag) = 2,16 g wynikająca z relacji 1 mol e⁻ : 1 mol Ag",
            ],
          },
          {
            id: "chem-m7-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Określ i wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "W ogniwie $\\ce{(-) Fe(s) | Fe^2+(aq) || Cu^2+(aq) | Cu(s) (+)}$ zwiększono dziesięciokrotnie stężenie jonów $\\ce{Cu^2+}$ w przestrzeni katodowej przy stałym stężeniu $\\ce{Fe^2+}$. Określ, jak zmieni się SEM ogniwa, i wyjaśnij tę zmianę za pomocą równania Nernsta lub reguły przekory.",
            modelAnswer:
              "Siła elektromotoryczna ogniwa <strong>wzrośnie</strong>. Wzrost stężenia substratu reakcji ogniwowej ($\\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$), czyli jonów $\\ce{Cu^2+}$, zwiększa potencjał katody zgodnie z zależnością Nernsta ($E_{\\text{K}} = E^\\circ_{\\text{K}} + \\frac{0{,}059}{2}\\log[\\ce{Cu^2+}]$) i przesuwa równowagę w stronę produktów, co podnosi <strong>$\\text{SEM} = E_{\\text{K}} - E_{\\text{A}}$</strong>.",
            rubricChecklist: [
              "jednoznacznie określono, że SEM ogniwa wzrośnie",
              "wskazano wzrost potencjału katody (Cu²⁺/Cu) wynikający ze wzrostu [Cu²⁺]",
              "powiązano to z zależnością SEM = E_K − E_A lub przesunięciem równowagi w stronę produktów",
            ],
          },
          {
            id: "chem-m7-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Zaproponuj i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Stalowe kadłuby statków chroni się przed korozją morską przez przykręcenie bloków metalu zwanego anodą protektorową. Wybierz właściwy metal spośród $\\{\\ce{Mg}, \\ce{Sn}, \\ce{Cu}\\}$ ($E^\\circ$ kolejno: $-2{,}37\\text{ V}$; $-0{,}14\\text{ V}$; $+0{,}34\\text{ V}$; $E^\\circ_{\\ce{Fe^2+/Fe}} = -0{,}44\\text{ V}$) oraz zapisz równanie procesu zachodzącego na protektorze.",
            modelAnswer:
              "Właściwym metalem jest <strong>magnez ($\\ce{Mg}$)</strong>, ponieważ jego potencjał standardowy ($-2{,}37\\text{ V}$) jest znacznie niższy od potencjału żelaza ($-0{,}44\\text{ V}$). Dzięki temu magnez staje się anodą ulegającą utlenianiu (<strong>$\\ce{Mg -> Mg^2+ + 2 e-}$</strong>), a stalowy kadłub pełni rolę chronionej katody.",
            rubricChecklist: [
              "wybrano magnez (Mg) jako metal ochronny",
              "uzasadniono wybór niższym potencjałem standardowym Mg w porównaniu z Fe",
              "zapisano poprawne równanie utleniania magnezu (Mg → Mg²⁺ + 2 e⁻)",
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
        estimatedMinutes: 21,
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
          "Rzędowość atomów węgla ($1^\\circ$–$4^\\circ$), alkoholi vs amin, reguły nazewnictwa IUPAC, taksonomia mechanizmów ($S_R$, $A_E$, $S_E$, $S_N1/S_N2$, $E$), izomeria konstytucyjna i geometryczna ($cis/trans$, $E/Z$ CIP), konfiguracja $R/S$, projekcje Fischera oraz enancjomery, diastereoizomery i odmiana mezo.",
        coreExplanation: [
          "<strong>Rzędowość atomu węgla</strong> ($1^\\circ$–$4^\\circ$) równa się liczbie innych <strong>atomów węgla</strong> bezpośrednio z nim połączonych. Rzędowość alkoholi i haloalkanów pokrywa się z rzędowością atomu C przy grupie funkcyjnej (np. 2-metylopropan-2-ol to alkohol III-rzędowy), natomiast <strong>rzędowość amin</strong> liczy się inaczej — oznacza liczbę grup organicznych związanych bezpośrednio z atomem azotu (tert-butyloamina jest aminą I-rzędową, mimo III-rzędowego węgla!). W nazewnictwie <strong>IUPAC (2013/2023)</strong> wybieramy najdłuższy łańcuch zawierający główną grupę funkcyjną (i wiązania wielokrotne), numerujemy tak, aby główna grupa miała najniższy lokant (a przy ich braku — najniższy zestaw lokantów w pierwszym punkcie różnicy), lokanty wiązań wielokrotnych i głównych grup wstawiamy przed końcówką (np. <em>pent-3-en-2-on</em>, <em>but-2-yn-1-ol</em>), a podstawniki porządkujemy alfabetycznie z pominięciem przedrostków krotności (<em>di-, tri-</em>) oraz <em>sec-/tert-</em> (uwzględniając <em>izo-</em> i <em>cyklo-</em>).",
          "Wszystkie reakcje organiczne przyporządkujesz do pięciu głównych typów mechanizmów: <strong>substytucji rodnikowej ($\\text{S}_{\\text{R}}$)</strong> — halogenowanie alkanów i benzylowego łańcucha bocznego pod wpływem $h\\nu$; <strong>addycji elektrofilowej ($\\text{A}_{\\text{E}}$)</strong> — przyłączanie $\\ce{X2}$, $\\ce{HX}$, $\\ce{H2O}$ do wiązań $\\pi$ alkenów i alkinów; <strong>substytucji elektrofilowej ($\\text{S}_{\\text{E}}$)</strong> — podstawianie w pierścieniu aromatycznym wobec kwasu Lewisa lub mieszaniny nitrującej; <strong>substytucji nukleofilowej ($\\text{S}_{\\text{N}}$)</strong> — dwuetapowej $\\text{S}_{\\text{N}}1$ przez płaski karbokation (charakterystycznej dla haloalkanów III-rzędowych, prowadzącej do <strong>racemizacji</strong>) lub jednoetapowej $\\text{S}_{\\text{N}}2$ przez atak z przeciwnej strony (preferowanej przez haloalkany I-rzędowe, dającej <strong>inwersję konfiguracji Waldena</strong>); oraz <strong>eliminacji ($\\text{E}$)</strong> — odszczepienie $\\ce{HX}$ lub $\\ce{H2O}$ do alkenu.",
          "<strong>Izomery konstytucyjne</strong> różnią się kolejnością połączeń atomów (szkieletowa, położenia i grup funkcyjnych). <strong>Stereoizomery</strong> mają identyczną konstytucję, lecz inne ułożenie przestrzenne. <strong>Izomeria geometryczna ($cis/trans$ lub $E/Z$)</strong> pojawia się w alkenach i cykloalkanach wtedy, gdy oba węgle układu sztywnego mają <strong>po dwa różne podstawniki</strong> ($a \\neq b$ oraz $c \\neq d$). W systemie <strong>CIP ($E/Z$)</strong> starszeństwo podstawników na każdym węglu ustala się według rosnącej liczby atomowej $Z$ pierwszego napotkanego atomu (np. $-\\ce{Br} \\gt -\\ce{Cl} \\gt -\\ce{OH} \\gt -\\ce{NH2} \\gt -\\ce{CH3} \\gt -\\ce{H}$; wiązania wielokrotne traktuje się jak zwielokrotnione wiązania pojedyncze, więc $-\\ce{CHO}$ wyprzedza $-\\ce{CH2OH}$): starsze grupy po tej samej stronie dają izomer <strong>Z</strong> (<em>zusammen</em>), a po przeciwnych — <strong>E</strong> (<em>entgegen</em>). $$[Priorytety CIP dla konfiguracji E/Z i R/S | kolejność rosnącej liczby atomowej Z]\\ce{-I} \\gt \\ce{-Br} \\gt \\ce{-Cl} \\gt \\ce{-F} \\gt \\ce{-OH} \\gt \\ce{-NH2} \\gt \\ce{-CHO} \\gt \\ce{-CH2OH} \\gt \\ce{-CH3} \\gt \\ce{-H}$$",
          "<strong>Izomeria optyczna</strong> dotyczy cząsteczek <strong>chiralnych</strong>, nienakładalnych na własne odbicie lustrzane — zwykle zawierających co najmniej jedno centrum stereogeniczne $C^*$ z czterema różnymi podstawnikami. Parę nieidentycznych odbić lustrzanych nazywamy <strong>enancjomerami</strong> (jednakowe właściwości fizykochemiczne poza przeciwnym znakiem skręcalności właściwej $[\\alpha]$; równomolowa mieszanina 1:1 to optycznie nieczynny <strong>racemat</strong>). Stereoizomery niebędące odbiciami lustrzanymi to <strong>diastereoizomery</strong> (różne temperatury wrzenia i topnienia, rozdzielalne fizycznie). Szczególnym przypadkiem jest <strong>forma mezo</strong>: cząsteczka ma dwa lub więcej centrów $C^*$ (np. kwas (2<em>R</em>,3<em>S</em>)-winowy), ale posiada wewnętrzną <strong>płaszczyznę symetrii</strong>, przez co jest achiralna i optycznie nieczynna! Konfigurację <strong><em>R/S</em></strong> wyznaczamy w <strong>projekcji Fischera</strong> (ramiona poziome skierowane przed płaszczyznę do obserwatora, pionowe za płaszczyznę): po ustawieniu podstawnika nr 4 (najniższy priorytet) na osi pionowej kolejność $1 \\to 2 \\to 3$ zgodna z ruchem wskazówek zegara oznacza <strong><em>R</em></strong>, przeciwna <strong><em>S</em></strong> (gdy nr 4 jest na osi poziomej, odczyt odwracamy!). Pamiętaj: w projekcji Fischera obrót o $180^\\circ$ w płaszczyźnie kartki lub parzysta liczba zamian podstawników zachowuje konfigurację, a obrót o $90^\\circ$ ją odwraca. $$[Liczba stereoizomerów i reguła projekcji Fischera | klucz CKE]\\text{Maks. liczba stereoizomerów} = 2^n \\;\\text{(bez płaszczyzny symetrii)}, \\qquad 1\\text{ zamiana w projekcji Fischera} \\implies R \\leftrightarrow S$$",
        ],
        workedExamples: [
          {
            title: "Przykład 1: Wyznaczanie konfiguracji R/S w projekcji Fischera i priorytetów CIP (E/Z)",
            taskPrompt:
              "Określ konfigurację absolutną ($R$ albo $S$) centrum chiralności w D-gliceraldehydzie, w którym w projekcji Fischera u góry znajduje się $-\\ce{CHO}$, u dołu $-\\ce{CH2OH}$, po prawej $-\\ce{OH}$, a po lewej $-\\ce{H}$.",
            givenAndEquation:
              "Projekcja Fischera: pionowo $-\\ce{CHO}$ (góra) i $-\\ce{CH2OH}$ (dół); poziomo $-\\ce{H}$ (lewo) i $-\\ce{OH}$ (prawo).",
            steps: [
              "Ustalamy priorytety CIP czterech podstawników przy C-2: (1) $-\\ce{OH}$ ($Z_{\\text{O}} = 8$), (2) $-\\ce{CHO}$ (węgiel połączony z O, O, H), (3) $-\\ce{CH2OH}$ (węgiel połączony z O, H, H), (4) $-\\ce{H}$ ($Z_{\\text{H}} = 1$).",
              "Śledzimy kierunek $1 \\to 2 \\to 3$: od prawej ($-\\ce{OH}$) przez górę ($-\\ce{CHO}$) w dół ($-\\ce{CH2OH}$) — ruch przeciwny do wskazówek zegara.",
              "Ponieważ najniższy podstawnik nr 4 ($-\\ce{H}$) leży na <strong>osi poziomej</strong> (skierowany do przodu), odwracamy uzyskany wynik (z pozornego $S$ na $R$).",
              "Sprawdzenie przez zamianę par: zamiana $-\\ce{H}$ z $-\\ce{CH2OH}$ przenosi nr 4 na dół (oś pionowa), odwracając układ na ruch zgodny ze wskazówkami zegara; więc wyjściowy enancjomer to $R$.",
            ],
            finalAnswer:
              "D-gliceraldehyd ma konfigurację absolutną <strong>(<em>R</em>)</strong> (kierunek $1 \\to 2 \\to 3$ przeciwny do zegara przy H na osi poziomej odwraca się do $R$).",
          },
          {
            title: "Przykład 2: Analiza stereoizomerów kwasu winowego (enancjomery, diastereoizomery, mezo)",
            taskPrompt:
              "Kwas winowy ($\\ce{HOOC-CH(OH)-CH(OH)-COOH}$) posiada dwa centra stereogeniczne C-2 i C-3. Określ liczbę jego stereoizomerów oraz wskaż relację między parą (2<em>R</em>,3<em>R</em>) i (2<em>S</em>,3<em>S</em>) a parą (2<em>R</em>,3<em>R</em>) i (2<em>R</em>,3<em>S</em>).",
            givenAndEquation:
              "Liczba centrów $n = 2$; maksymalnie $2^2 = 4$ kombinacje, lecz oba końce cząsteczki są jednakowe ($-\\ce{COOH}$).",
            steps: [
              "Wypisujemy cztery teoretyczne kombinacje: (2<em>R</em>,3<em>R</em>), (2<em>S</em>,3<em>S</em>), (2<em>R</em>,3<em>S</em>) oraz (2<em>S</em>,3<em>R</em>).",
              "Para (2<em>R</em>,3<em>R</em>) i (2<em>S</em>,3<em>S</em>) nie posiada płaszczyzny symetrii, stanowi parę nienakładalnych odbić lustrzanych — to dwa <strong>enancjomery</strong> (czynne optycznie).",
              "Izomer (2<em>R</em>,3<em>S</em>) ma wewnętrzną płaszczyznę symetrii pomiędzy C-2 i C-3, przez co po obrocie o $180^\\circ$ w płaszczyźnie nakłada się na (2<em>S</em>,3<em>R</em>) — tworzą jedną, achiralną i nieczynną optycznie <strong>formę mezo</strong>.",
              "Izomer (2<em>R</em>,3<em>R</em>) oraz forma mezo (2<em>R</em>,3<em>S</em>) nie są swoimi odbiciami lustrzanymi — są <strong>diastereoizomerami</strong>.",
            ],
            finalAnswer:
              "Kwas winowy tworzy <strong>3 stereoizomery</strong>: parę enancjomerów (2<em>R</em>,3<em>R</em>) i (2<em>S</em>,3<em>S</em>) oraz jedną formę mezo (2<em>R</em>,3<em>S</em>); para (2<em>R</em>,3<em>R</em>) i (2<em>R</em>,3<em>S</em>) to <strong>diastereoizomery</strong>.",
          },
        ],
        comparisonMatrix: {
          title: "Porównanie typów stereoizomerów i mechanizmów podstawowych SN1 vs SN2",
          headers: [
            "Kategoria stereoizomerów",
            "Relacja lustrzana i chiralność",
            "Właściwości fizyczne (T_w, T_t)",
            "Rozdział i aktywność optyczna",
          ],
          rows: [
            [
              "Enancjomery (np. $R$ i $S$)",
              "Są swoimi odbiciami lustrzanymi; cząsteczki chiralne",
              "Identyczne (poza oddziaływaniem z innymi cząsteczkami chiralnymi)",
              "Skręcają światło o równy kąt w przeciwne strony; rozdział metodami chiralnymi",
            ],
            [
              "Diastereoizomery (w tym $E/Z$)",
              "Nie są swoimi odbiciami lustrzanymi",
              "Różne ($T_t$, $T_w$, rozpuszczalność, moment dipolowy)",
              "Rozdzielalne zwykłą destylacją lub krystalizacją",
            ],
            [
              "Forma mezo (np. kwas (2<em>R</em>,3<em>S</em>)-winowy)",
              "Ma centra $C^*$, ale posiada płaszczyznę symetrii (achiralna)",
              "Inne niż dla pary enancjomerów tego samego związku",
              "Optycznie nieczynna ($[\\alpha] = 0^\\circ$) z powodu kompensacji wewnętrznej",
            ],
            [
              "Racemat (mieszanina 1:1 enancjomerów)",
              "Mieszanina równomolowa obu chiralnych enancjomerów",
              "Często inna $T_t$ kryształu niż czystych enancjomerów",
              "Optycznie nieczynny ($[\\alpha] = 0^\\circ$) przez kompensację zewnętrzną",
            ],
          ],
          caption:
            "Pamiętaj: zwykła destylacja frakcyjna rozdziela diastereoizomery (w tym izomery E/Z), lecz nigdy nie rozdzieli mieszaniny racemicznej enancjomerów.",
        },
        methodologyBox: {
          title:
            "Metodyka CKE: Badanie czynności optycznej roztworów kwasu mlekowego w polarymetrze",
          scenario:
            "Uczeń przygotował dwa wodne roztwory o identycznym stężeniu molowym ($0{,}5\\text{ mol/dm}^3$) w temperaturze $20\\,^\\circ\\text{C}$: w kolbie 1 rozpuszczono czysty kwas (<em>S</em>)-(+)-mlekowy wyizolowany z tkanki mięśniowej, a w kolbie 2 kwas mlekowy otrzymany w syntezie chemicznej z etanalu i $\\ce{HCN}$ (mieszaninę równomolową izomerów $R$ i $S$). Pomiar polarymetrem wykazał kąt skręcenia $+3{,}8^\\circ$ dla próbki 1 oraz $0{,}0^\\circ$ dla próbki 2.",
          researchProblem:
            "Porównanie czynności optycznej czystego enancjomeru kwasu mlekowego i mieszaniny racemicznej otrzymanej w syntezie achiralnej.",
          hypothesis:
            "Roztwór pojedynczego enancjomeru kwasu mlekowego skręca płaszczyznę światła spolaryzowanego, natomiast równomolowa mieszanina obu enancjomerów jest optycznie nieczynna.",
          independentVariable:
            "Skład stereoizomeryczny próbki kwasu mlekowego (czysty enancjomer $S$ w kolbie 1 vs racemat $R/S$ w kolbie 2).",
          dependentVariable:
            "Kąt skręcenia płaszczyzny światła spolaryzowanego zmierzony w polarymetrze.",
          controlSetup:
            "Kuwa polarymetru wypełniona czystą wodą destylowaną w $20\\,^\\circ\\text{C}$ (kalibracja zera przyrządu), stałe stężenie molowe $0{,}5\\text{ mol/dm}^3$ oraz jednakowa długość drogi optycznej kuwety.",
          expectedConclusion:
            "W kolbie 1 przewaga jednego enancjomeru daje dodatni kąt skręcenia, natomiast w kolbie 2 równe liczby cząsteczek (<em>R</em>) i (<em>S</em>) znoszą wzajemnie swoje przeciwne skręcenia (zewnętrzna kompensacja w racemacie).",
        },
        keyTakeaways: [
          "Rzędowość alkoholu dotyczy atomu węgla przy grupie $-\\ce{OH}$, natomiast rzędowość aminy określa liczbę grup organicznych przy atomie azotu.",
          "Izomeria geometryczna $cis/trans$ ($E/Z$) występuje wyłącznie wtedy, gdy na obu końcach układu sztywnego ($\\ce{C=C}$ lub pierścień) znajdują się po dwa różne podstawniki.",
          "W regułach CIP priorytet wyznacza rosnąca liczba atomowa $Z$ atomu przyłączonego do węgla; izomer $Z$ ma starsze grupy po tej samej stronie.",
          "Enancjomery to nienakładalne odbicia lustrzane o identycznych temperaturach wrzenia; diastereoizomery nie są odbiciami lustrzanymi i różnią się właściwościami fizycznymi.",
          "Forma mezo posiada centra stereogeniczne $C^*$, lecz dzięki wewnętrznej płaszczyźnie symetrii jest achiralna i optycznie nieczynna; w projekcji Fischera jedna zamiana podstawników odwraca konfigurację $R \\leftrightarrow S$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "2-metylopropen wykazuje izomerię geometryczną cis-trans, ponieważ zawiera podwójne wiązanie C=C w łańcuchu.",
            correctAnswer:
              "2-metylopropen ma budowę $\\ce{CH2=C(CH3)2}$, więc przy obu atomach węgla wiązania podwójnego znajdują się <strong>dwa identyczne podstawniki</strong> (dwa atomy H przy C-1 oraz dwie grupy $-\\ce{CH3}$ przy C-2) — <strong>izomeria geometryczna nie występuje</strong>.",
            examinerReason:
              "Warunkiem izomerii E/Z jest nierównocenność podstawników na każdym z dwóch atomów węgla wiązania podwójnego osobno (a ≠ b i c ≠ d).",
          },
          {
            wrongAnswer:
              "Mieszanina racemiczna enancjomerów kwasu mlekowego jest optycznie czynna, ponieważ składa się z cząsteczek chiralnych.",
            correctAnswer:
              "Racemat zawiera równomolowe ilości obu enancjomerów ($R$ i $S$), których przeciwne kąty skręcenia płaszczyzny światła spolaryzowanego znoszą się wzajemnie — <strong>skręcalność wypadkowa wynosi $0^\\circ$ (mieszanina jest optycznie nieczynna)</strong>.",
            examinerReason:
              "Mylenie chiralności pojedynczej cząsteczki z makroskopową czynnością optyczną równomolowej mieszaniny obu enancjomerów.",
          },
          {
            wrongAnswer:
              "Tert-butyloamina (CH₃)₃C−NH₂ jest aminą trzeciorzędową, ponieważ grupa aminowa łączy się z trzeciorzędowym atomem węgla.",
            correctAnswer:
              "Rzędowość aminy określa <strong>liczbę atomów węgla bezpośrednio związanych z atomem azotu</strong>; w tert-butyloaminie azot wiąże tylko jedną grupę alkilową, więc jest to <strong>amina I-rzędowa</strong>.",
            examinerReason:
              "Przenoszenie definicji rzędowości alkoholi i haloalkanów bezpośrednio na aminy.",
          },
          {
            wrongAnswer:
              "Obrócenie projekcji Fischera na kartce o 90° nie zmienia konfiguracji R/S cząsteczki, tak samo jak obrót modelu 3D.",
            correctAnswer:
              "W projekcji Fischera wiązania poziome wychodzą do przodu, a pionowe w głąb, dlatego <strong>obrót o $90^\\circ$ w płaszczyźnie odwraca konfigurację ($R \\leftrightarrow S$)</strong>; dozwolony jest wyłącznie obrót o <strong>$180^\\circ$</strong>.",
            examinerReason:
              "Traktowanie projekcji Fischera jak płaskiego rysunku bez pamiętania konwencji przód–tył osi poziomych i pionowych.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m8-l1-tf-1",
            type: "tf",
            statement:
              "Enancjomery danego związku można rozdzielić przez zwykłą destylację frakcyjną, ponieważ różnią się temperaturą wrzenia.",
            isTrue: false,
            explanation:
              "Fałsz — enancjomery mają identyczne właściwości fizyczne (w tym temperaturę wrzenia, topnienia i rozpuszczalność w rozpuszczalnikach achiralnych), dlatego nie rozdzieli się ich zwykłą destylacją (różnią się dopiero diastereoizomery).",
          },
          {
            id: "chem-m8-l1-tf-2",
            type: "tf",
            statement:
              "W reakcji substytucji nukleofilowej typu $\\text{S}_{\\text{N}}2$ pojedynczego enancjomeru haloalkanu dochodzi do odwrócenia konfiguracji przestrzennej centrum stereogenicznego (inwersji Waldena).",
            isTrue: true,
            explanation:
              "Prawda — jednoetapowy atak nukleofila od strony przeciwnej do grupy odchodzącej powoduje inwersję konfiguracji, w przeciwieństwie do mechanizmu SN1 biegnącego przez płaski karbokation z racemizacją.",
          },
          {
            id: "chem-m8-l1-mcq-1",
            type: "mcq",
            question:
              "Która z podanych cząsteczek wykazuje jednocześnie izomerię geometryczną ($E/Z$) ORAZ posiada dokładnie jedno centrum stereogeniczne (atom $C^*$)?",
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
            id: "chem-m8-l1-open-1",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Kwas (2<em>R</em>,3<em>S</em>)-winowy zawiera dwa asymetryczne atomy węgla (C-2 i C-3), ale jego wodny roztwór nie skręca płaszczyzny światła spolaryzowanego (jest nieczynny optycznie). Wyjaśnij przyczynę tego zjawiska.",
            modelAnswer:
              "Kwas (2<em>R</em>,3<em>S</em>)-winowy jest <strong>odmianą mezo</strong>. Mimo obecności dwóch asymetrycznych atomów węgla cząsteczka posiada <strong>wewnętrzną płaszczyznę symetrii</strong> przechodzącą między C-2 i C-3, dzięki czemu górna połowa cząsteczki jest odbiciem lustrzanym dolnej połowy i nakłada się na swój obraz lustrzany (jest <strong>achiralna</strong>).",
            rubricChecklist: [
              "nazwano ten stereoizomer formą mezo (odmianą mezo)",
              "wskazano obecność wewnętrznej płaszczyzny symetrii w cząsteczce",
              "powiązano symetrię z achiralnością (nakładalnością cząsteczki na jej odbicie lustrzane) i brakiem skręcalności optycznej",
            ],
          },
          {
            id: "chem-m8-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Podaj i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Podaj systematyczną nazwę IUPAC związku o wzorze półstrukturalnym $\\ce{CH3-CH(Br)-CH=CH-CH3}$, z uwzględnieniem deskryptora stereochemicznego dla izomeru, w którym atom bromu i grupa metylowa leżą po przeciwnych stronach wiązania podwójnego (zastosuj reguły CIP dla $E/Z$).",
            modelAnswer:
              "Łańcuch główny ma 5 atomów węgla (pent-2-en), a wiązanie podwójne musi otrzymać niższy lokant od podstawnika bromowego, stąd numeracja od prawej strony: C-2=C-3 i brom przy C-4 → <strong>(2E)-4-bromopent-2-en</strong>. Na C-2 starsza grupa to $-\\ce{CH3}$ (przed $-\\ce{H}$), a na C-3 starsza to $-\\ce{CH(Br)CH3}$ (przed $-\\ce{H}$); ponieważ obie grupy starsze leżą po przeciwnych stronach wiązania $\\ce{C=C}$, jest to izomer <strong>E</strong>.",
            rubricChecklist: [
              "poprawnie ponumerowano łańcuch od końca bliższego wiązaniu podwójnemu (4-bromopent-2-en)",
              "zastosowano reguły CIP do wyznaczenia starszych grup na obu atomach C=C",
              "poprawnie przypisano deskryptor (2E)",
            ],
          },
          {
            id: "chem-m8-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Przyporządkuj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Przyporządkuj każdą z trzech przemian do odpowiedniego typu mechanizmu spośród $\\{\\text{S}_{\\text{R}}, \\text{A}_{\\text{E}}, \\text{S}_{\\text{E}}, \\text{S}_{\\text{N}}, \\text{E}\\}$: (a) $\\ce{C6H6 + Br2 ->[\\ce{FeBr3}] C6H5Br + HBr}$; (b) $\\ce{CH3CH(Br)CH3 + KOH ->[\\text{EtOH},\\;T] CH3CH=CH2 + KBr + H2O}$; (c) $\\ce{CH3CH=CH2 + HCl -> CH3CH(Cl)CH3}$.",
            modelAnswer:
              "(a) bromowanie benzenu z katalizatorem $\\ce{FeBr3}$ to <strong>substytucja elektrofilowa ($\\text{S}_{\\text{E}}$)</strong>; (b) odszczepienie $\\ce{HBr}$ pod wpływem alkoholowego $\\ce{KOH}$ to <strong>eliminacja ($\\text{E}$)</strong>; (c) przyłączenie $\\ce{HCl}$ do wiązania podwójnego propenu to <strong>addycja elektrofilowa ($\\text{A}_{\\text{E}}$)</strong>.",
            rubricChecklist: [
              "poprawnie przyporządkowano reakcję (a) do substytucji elektrofilowej SE",
              "poprawnie przyporządkowano reakcję (b) do eliminacji E",
              "poprawnie przyporządkowano reakcję (c) do addycji elektrofilowej AE",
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
        estimatedMinutes: 18,
        examWeightLabel: "Pewniak CKE • 1–3 pkt w każdym arkuszu",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-6-alkany-i-cykloalkany-substytucja-rodnikowa-izomeryzacja-i-paliwa",
        relatedChapter: {
          label: "Alkany i cykloalkany: substytucja rodnikowa i paliwa (Chemia 3)",
          href: "/theory/chemia/chem3-czesc-6-alkany-i-cykloalkany-substytucja-rodnikowa-izomeryzacja-i-paliwa",
        },
        summary:
          "Stechiometria spalania całkowitego i niecałkowitego, mechanizm substytucji rodnikowej SR (inicjacja/propagacja/terminacja), regioselektywność Br₂ (3° > 2° > 1°) vs Cl₂, naprężenie pierścienia cyklopropanu (addycja z otwarciem pierścienia), izomeryzacja, kraking oraz synteza Wurtza.",
        coreExplanation: [
          "Alkany ($\\ce{C_nH_{2n+2}}$, atomy węgla $sp^3$, kąty $109{,}5^\\circ$) i zwykłe cykloalkany ($\\ce{C_nH_{2n}}$) są mało reaktywne chemicznie z powodu silnych, niepolarnych wiązań $\\sigma$ C–C i C–H. Nie odbarwiają wody bromowej na zimno w ciemności ani roztworu $\\ce{KMnO4}$. W zależności od dostępu tlenu ulegają <strong>spalaniu całkowitemu</strong> ($\\ce{C_nH_{2n+2}} + \\frac{3n+1}{2}\\ce{O2 ->} n\\ce{CO2} + (n+1)\\ce{H2O}$), półspalaniu do toksycznego $\\ce{CO}$ lub spalaniu niecałkowitemu do sadzy ($\\ce{C}$). Szczególną grupą są małe, silnie naprężone pierścienie — przede wszystkim <strong>cyklopropan</strong> (kąt wiązań $60^\\circ$), który ulega <strong>addycji z otwarciem pierścienia</strong> (np. z $\\ce{Br2}$ w ciemności daje 1,3-dibromopropan, a z $\\ce{H2/Pt}$ propan), podczas gdy bezstresowy, krzesłowy cykloheksan reaguje jak zwykły alkan wyłącznie w drodze substytucji na świetle.",
          "Kluczową przemianą alkanów jest <strong>substytucja rodnikowa ($\\text{S}_{\\text{R}}$)</strong> z $\\ce{Cl2}$ lub $\\ce{Br2}$ pod wpływem światła ($h\\nu$) lub wysokiej temperatury. Mechanizm łańcuchowy przebiega w trzech etapach: (1) <strong>inicjacja</strong> — rozpad homolityczny cząsteczki halogenu na dwa rodniki $\\ce{X^{\\bullet}}$; (2) <strong>propagacja</strong> — naprzemienne odrywanie atomu H przez rodnik halogenu (powstaje $\\ce{HX}$ i rodnik alkilowy $\\ce{R^{\\bullet}}$) oraz zderzenie $\\ce{R^{\\bullet}}$ z $\\ce{X2}$ (daje $\\ce{R-X}$ i regeneruje $\\ce{X^{\\bullet}}$); (3) <strong>terminacja</strong> — rekombinacja dwóch dowolnych rodników (śladowy etan przy chlorowaniu metanu dowodzi zderzenia dwóch rodników $\\ce{CH3^{\\bullet}}$!). $$[Etapy substytucji rodnikowej SR | inicjacja, propagacja, terminacja]\\ce{Cl2 ->[h\\nu] 2 Cl^{.}} \\qquad \\ce{CH4 + Cl^{.} -> CH3^{.} + HCl} \\qquad \\ce{CH3^{.} + Cl2 -> CH3Cl + Cl^{.}} \\qquad \\ce{2 CH3^{.} -> C2H6}$$",
          "Regioselektywność halogenowania wynika bezpośrednio z <strong>trwałości pośrednich rodników alkilowych</strong>: rodnik <strong>III-rzędowy $\\gt$ II-rzędowy $\\gt$ I-rzędowy $\\gt \\cdot\\ce{CH3}$</strong> (stabilizacja przez hiperkoniugację sąsiednich wiązań C–H oraz efekt indukcyjny grup alkilowych). Dlatego <strong>bromowanie ($\\ce{Br2}$, $h\\nu$)</strong> — jako reakcja o wyższej barierze aktywacji i późniejszym stanie przejściowym — jest <strong>wysoce regioselektywne</strong>: odrywa niemal wyłącznie atom wodoru z węgla o najwyższej rzędowości (np. 2-metylopropan daje ponad 99% 2-bromo-2-metylopropanu). Z kolei <strong>chlorowanie ($\\ce{Cl2}$, $h\\nu$)</strong> jest znacznie bardziej reaktywne i mniej selektywne, dlatego daje <strong>mieszaninę wszystkich izomerów konstytucyjnych</strong> (w proporcji zależnej zarówno od trwałości rodnika, jak i statystycznej liczby równocennych atomów H).",
          "Przemysłową i syntetyczną obróbkę alkanów reprezentują trzy reakcje maturalne: <strong>izomeryzacja</strong> (przekształcanie prostych alkanów wobec $\\ce{AlCl3}$ w izoalkany o wyższej liczbie oktanowej), <strong>kraking</strong> (termiczny lub katalityczny rozkład długiego alkanu na krótszy alkan i alken, np. $\\ce{C10H22 -> C6H14 + C4H8}$) oraz <strong>reakcja Wurtza</strong> — sprzęganie dwóch cząsteczek haloalkanu za pomocą metalicznego sodu w bezwodnym eterze w celu podwojenia łańcucha ($\\ce{2 R-X + 2 Na -> R-R + 2 NaX}$). Użycie dwóch różnych haloalkanów daje mieszaninę trzech produktów, co drastycznie obniża wydajność produktu krzyżowego. $$[Selektywne bromowanie, kraking i reakcja Wurtza | zestaw CKE]\\begin{aligned} \\ce{(CH3)3CH + Br2} &\\ce{->[h\\nu] (CH3)3CBr + HBr} \\\\ \\ce{2 CH3CH(Br)CH3 + 2 Na} &\\ce{->[\\text{eter}] CH3CH(CH3)CH(CH3)CH3 + 2 NaBr} \\end{aligned}$$",
        ],
        workedExamples: [
          {
            title: "Przykład 1: Ilościowe porównanie monochlorowania i monobromowania izobutanu",
            taskPrompt:
              "Dla 2-metylopropanu (izobutanu) podaj wszystkie możliwe produkty monopodstawienia i wyjaśnij różnicę w głównym produkcie podczas reakcji z $\\ce{Br2/h\\nu}$ oraz z $\\ce{Cl2/h\\nu}$ (uwzględniając stosunek reaktywności atomów H w chlorowaniu $1^\\circ : 3^\\circ = 1 : 5$).",
            givenAndEquation:
              "$\\ce{(CH3)3CH}$ zawiera $9$ równocennych atomów H przy węglach $1^\\circ$ oraz $1$ atom H przy węglu $3^\\circ$.",
            steps: [
              "Możliwe są dwa izomery konstytucyjne monohalogenopochodnych: podstawienie przy węglu $1^\\circ$ (1-halogeno-2-metylopropan) oraz przy węglu $3^\\circ$ (2-halogeno-2-metylopropan).",
              "Podczas bromowania ($\\ce{Br2}$, $h\\nu$) bardzo wysoka selektywność na rzecz najtrwalszego rodnika $3^\\circ$ $\\ce{(CH3)3C^{\\bullet}}$ powoduje powstanie niemal wyłącznie <strong>2-bromo-2-metylopropanu</strong>.",
              "Podczas chlorowania ($\\ce{Cl2}$, $h\\nu$) udział izomeru $1^\\circ$ jest proporcjonalny do $9 \\cdot 1 = 9$, a izomeru $3^\\circ$ do $1 \\cdot 5 = 5$.",
              "Stąd w mieszaninie po chlorowaniu dominuje <strong>1-chloro-2-metylopropan</strong> ($9 / 14 \\approx 64\\%$) nad <strong>2-chloro-2-metylopropanem</strong> ($5 / 14 \\approx 36\\%$) — mimo wyższej trwałości rodnika $3^\\circ$, przeważa czynnik statystyczny 9 wodorów pierwszorzędowych!",
            ],
            finalAnswer:
              "Bromowanie daje niemal wyłącznie <strong>2-bromo-2-metylopropan</strong> ($3^\\circ$), natomiast chlorowanie daje mieszaninę, w której ilościowo przeważa <strong>1-chloro-2-metylopropan</strong> (ok. $64\\%$) nad 2-chloro-2-metylopropanem (ok. $36\\%$).",
          },
          {
            title: "Przykład 2: Dwuetapowa synteza rozgałęzionego alkanu (bromowanie + Wurtz)",
            taskPrompt:
              "Zaproponuj dwuetapową syntezę 2,3-dimetylobutanu, wychodząc z propanu i dowolnych odczynników nieorganicznych, oraz zapisz równania obu reakcji wraz z warunkami.",
            givenAndEquation:
              "Substrat: $\\ce{CH3CH2CH3}$; produkt docelowy: $\\ce{(CH3)2CH-CH(CH3)2}$ (symetryczne połączenie dwóch grup izopropylowych).",
            steps: [
              "Rozpoznajemy symetryczną budowę 2,3-dimetylobutanu: powstaje on przez połączenie dwóch identycznych rodników/fragmentów 2-propylowych w reakcji Wurtza.",
              "Aby uzyskać 2-bromopropan z wysoką wydajnością i czystością, w 1. etapie przeprowadzamy selektywne bromowanie rodnikowe propanu (rodnik II-rzędowy jest znacznie trwalszy niż I-rzędowy).",
              "Etap 1 ($\\text{S}_{\\text{R}}$): $\\ce{CH3CH2CH3 + Br2 ->[h\\nu] CH3CH(Br)CH3 + HBr}$.",
              "Etap 2 (synteza Wurtza): $\\ce{2 CH3CH(Br)CH3 + 2 Na ->[\\text{bezwodny eter}] (CH3)2CH-CH(CH3)2 + 2 NaBr}$.",
            ],
            finalAnswer:
              "Etap 1: <strong>$\\ce{CH3CH2CH3 + Br2 ->[h\\nu] CH3CH(Br)CH3 + HBr}$</strong>; Etap 2: <strong>$\\ce{2 CH3CH(Br)CH3 + 2 Na ->[\\text{eter}] (CH3)2CH-CH(CH3)2 + 2 NaBr}$</strong>.",
          },
        ],
        comparisonMatrix: {
          title: "Porównanie reaktywności alkanów i cykloalkanów w kluczowych reakcjach CKE",
          headers: [
            "Układ / reakcja",
            "Warunki i mechanizm",
            "Główny produkt organiczny",
            "Obserwacja / uwaga maturalna",
          ],
          rows: [
            [
              "Alkan + $\\ce{Br2}$",
              "Światło ($h\\nu$), mechanizm $\\text{S}_{\\text{R}}$",
              "Izomer przy węglu o najwyższej rzędowości ($3^\\circ \\gt 2^\\circ \\gt 1^\\circ$)",
              "Odbarwienie i wydzielanie białych dymów $\\ce{HBr}$ (odczyn kwasowy)",
            ],
            [
              "Alkan + $\\ce{Cl2}$",
              "Światło ($h\\nu$), mechanizm $\\text{S}_{\\text{R}}$",
              "Mieszanina wszystkich izomerów konstytucyjnych",
              "Niska regioselektywność — decyduje także liczba równocennych H",
            ],
            [
              "Cyklopropan + $\\ce{Br2}$",
              "Ciemność, temp. pokojowa, otwarcie pierścienia ($\\text{A}_{\\text{R}}$)",
              "1,3-dibromopropan ($\\ce{BrCH2-CH2-CH2Br}$)",
              "Odbarwienie bromu w ciemności bez wydzielania $\\ce{HBr}$!",
            ],
            [
              "Cykloheksan + $\\ce{Br2}$",
              "Brak reakcji w ciemności; na świetle $\\text{S}_{\\text{R}}$",
              "Bromocykloheksan + $\\ce{HBr}$ (dopiero na świetle)",
              "Konformacja krzesłowa bez naprężeń zachowuje się jak alkan",
            ],
            [
              "Kraking długiego alkanu",
              "Wysoka temp. / katalizator",
              "Krótszy alkan + alken (np. $\\ce{C8H18 -> C4H10 + C4H8}$)",
              "Zwiększenie podaży lekkich paliw i węglowodorów nienasyconych",
            ],
          ],
          caption:
            "Wydzielanie gazowego HBr (dymiącego na powietrzu i barwiącego zwilżony papierek wskaźnikowy na czerwono) odróżnia substytucję rodnikową od addycji do alkenu lub cyklopropanu.",
        },
        methodologyBox: {
          title:
            "Metodyka CKE: Odróżnianie mechanizmu substytucji rodnikowej heksanu od addycji do cyklopropanu/heksenu za pomocą bromu",
          scenario:
            "Do dwóch probówek z heksanem (alkany) i dwóch probówek z cykloheksenem dodano po $1\\text{ cm}^3$ roztworu bromu w $\\ce{CCl4}$. Po jednej probówce z każdym węglowodorem pozostawiono w ciemności, a pozostałe dwie wystawiono na działanie światła słonecznego. Nad wylotem wszystkich probówek umieszczono zwilżone wodą papierki uniwersalne. W ciemności odbarwił się wyłącznie cykloheksen (papierek pozostał neutralny); na świetle heksan również odbarwił roztwór bromu, a papierek uniwersalny nad jego wylotem zabarwił się na czerwono.",
          researchProblem:
            "Wpływ dostępu światła i rodzaju wiązań w węglowodorze na przebieg oraz produkt uboczny reakcji z bromem.",
          hypothesis:
            "Alkan reaguje z bromem wyłącznie przy udziale światła w drodze substytucji rodnikowej z wydzieleniem kwasowego $\\ce{HBr}$, natomiast węglowodór ulegający addycji odbarwia brom już w ciemności bez wydzielania $\\ce{HBr}$.",
          independentVariable:
            "Rodzaj węglowodoru (heksan vs cykloheksen) oraz obecność lub brak światła ($h\\nu$ vs ciemność).",
          dependentVariable:
            "Odbarwienie brunatnego roztworu bromu oraz zmiana barwy zwilżonego papierka uniwersalnego (obecność $\\ce{HBr}$).",
          controlSetup:
            "Probówka kontrolna z samym roztworem $\\ce{Br2}$ w $\\ce{CCl4}$ wystawiona na światło słoneczne bez węglowodoru (potwierdzenie, że samo światło nie odbarwia bromu).",
          expectedConclusion:
            "Heksan odbarwia brom tylko na świetle i wydziela $\\ce{HBr}$ (substytucja rodnikowa $\\text{S}_{\\text{R}}$), podczas gdy addycja w ciemności przebiega bez odszczepiania bromowodoru.",
        },
        keyTakeaways: [
          "Mechanizm substytucji rodnikowej $\\text{S}_{\\text{R}}$ ma trzy etapy: inicjację (homoliza $h\\nu$), propagację (odtwarzanie $\\ce{X^{\\bullet}}$) oraz terminację (np. powstanie etanu przy chlorowaniu metanu).",
          "Trwałość rodników alkilowych rośnie w szeregu $1^\\circ \\lt 2^\\circ \\lt 3^\\circ$; dlatego bromowanie jest silnie regioselektywne ($3^\\circ \\gt 2^\\circ \\gt 1^\\circ$), a chlorowanie daje mieszaninę izomerów.",
          "Cyklopropan z powodu silnego naprężenia kątowego ($60^\\circ$) ulega addycji z otwarciem pierścienia (odbarwia $\\ce{Br2}$ w ciemności), podczas gdy cykloheksan reaguje dopiero na świetle ($\\text{S}_{\\text{R}}$).",
          "W reakcji Wurtza dwa jednakowe haloalkany łączą się z sodem w symetryczny alkan ($\\ce{2 R-X + 2 Na -> R-R + 2 NaX}$); użycie dwóch różnych haloalkanów daje trzy produkty.",
          "Kraking dzieli długi alkan na krótszy alkan i alken, natomiast izomeryzacja przekształca alkany nierozgałęzione w rozgałęzione o wyższej liczbie oktanowej.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Reakcja chlorowania propanu w obecności światła daje wyłącznie 2-chloropropan jako jedyny produkt organiczny.",
            correctAnswer:
              "Chlorowanie jest mało selektywne, więc powstaje <strong>mieszanina dwóch izomerów konstytucyjnych</strong>: 2-chloropropanu (ok. $55\\%$) oraz 1-chloropropanu (ok. $45\\%$) — dopiero <strong>bromowanie</strong> daje niemal wyłącznie izomer II-rzędowy.",
            examinerReason:
              "Przypisywanie chlorowaniu wysokiej regioselektywności charakterystycznej dla bromowania rodnikowego.",
          },
          {
            wrongAnswer:
              "Podczas syntezy Wurtza z bromometanu i bromoetanu powstaje wyłącznie propan jako jedyny węglowodór.",
            correctAnswer:
              "Reakcja dwóch różnych haloalkanów z sodem prowadzi do <strong>mieszaniny trzech alkanów</strong>: etanu (z $2\\times\\ce{CH3Br}$), propanu (produkt krzyżowy) oraz butanu (z $2\\times\\ce{C2H5Br}$).",
            examinerReason:
              "Pominięcie sprzęgania homogenicznego cząsteczek tego samego haloalkanu podczas planowania syntezy Wurtza.",
          },
          {
            wrongAnswer:
              "Cykloalkany o wzorze CₙH₂ₙ należą do węglowodorów nienasyconych i wszystkie odbarwiają wodę bromową w ciemności.",
            correctAnswer:
              "Mimo wzoru ogólnego $\\ce{C_nH_{2n}}$ cykloalkany mają wyłącznie wiązania pojedyncze $\\sigma$; wodę bromową w ciemności odbarwia tylko <strong>silnie naprężony cyklopropan</strong> (otwarcie pierścienia), a nie cykloheksan.",
            examinerReason:
              "Utożsamianie wzoru sumarycznego $\\ce{C_nH_{2n}}$ wyłącznie z obecnością wiązania podwójnego alkenu.",
          },
          {
            wrongAnswer:
              "W równaniu propagacji chlorowania metanu produkt CH₃Cl powstaje przez połączenie wolnego rodnika CH₃• z wolnym rodnikiem Cl•.",
            correctAnswer:
              "Połączenie $\\ce{CH3^{\\bullet} + Cl^{\\bullet} -> CH3Cl}$ to etap <strong>terminacji</strong>; w głównym etapie <strong>propagacji</strong> rodnik $\\ce{CH3^{\\bullet}}$ reaguje z obojętną cząsteczką <strong>$\\ce{Cl2}$</strong>, odtwarzając rodnik $\\ce{Cl^{\\bullet}}$.",
            examinerReason:
              "Mylenie równań etapu propagacji (reakcja rodnika z cząsteczką) z równaniami terminacji (zderzenie dwóch rodników).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m8-l2-tf-1",
            type: "tf",
            statement:
              "W mechanizmie substytucji rodnikowej metanu z chlorem atomy H i Cl łączą się w trakcie propagacji bezpośrednio przez rozerwanie wiązań na jony $\\ce{CH3+}$ i $\\ce{Cl-}$.",
            isTrue: false,
            explanation:
              "Fałsz — substytucja rodnikowa polega na rozpadzie homolitycznym wiązań i powstawaniu obojętnych elektrycznie rodników z niesparowanym elektronem (CH₃•, Cl•), bez udziału karbokationów.",
          },
          {
            id: "chem-m8-l2-tf-2",
            type: "tf",
            statement:
              "Podczas fotochemicznego bromowania 2-metylobutanu głównym produktem monobromowania jest 2-bromo-2-metylobutan, ponieważ powstaje przez najtrwalszy rodnik III-rzędowy.",
            isTrue: true,
            explanation:
              "Prawda — bromowanie rodnikowe jest bardzo regioselektywne i odrywa niemal wyłącznie atom H od trzeciorzędowego atomu węgla C-2.",
          },
          {
            id: "chem-m8-l2-mcq-1",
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
            id: "chem-m8-l2-open-1",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zaproponuj dwuetapową syntezę 2,3-dimetylobutanu, wychodząc z propanu i dowolnych odczynników nieorganicznych, oraz napisz równania obu reakcji z podaniem warunków.",
            modelAnswer:
              "Etap 1 (selektywne bromowanie rodnikowe do 2-bromopropanu): <strong>$\\ce{CH3CH2CH3 + Br2 ->[h\\nu] CH3CH(Br)CH3 + HBr}$</strong>. Etap 2 (reakcja Wurtza): <strong>$\\ce{2 CH3CH(Br)CH3 + 2 Na ->[\\text{bezwodny eter}] (CH3)2CH-CH(CH3)2 + 2 NaBr}$</strong>.",
            rubricChecklist: [
              "w pierwszym etapie zastosowano selektywne bromowanie (Br₂, światło/hν) prowadzące głównie do 2-bromopropanu",
              "w drugim etapie zastosowano reakcję Wurtza 2-bromopropanu z sodem",
              "zapisano oba równania z poprawną stechiometrią i warunkami reakcji",
            ],
          },
          {
            id: "chem-m8-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz i wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Podczas chlorowania metanu pod wpływem światła wykryto wśród produktów śladowe ilości etanu ($\\ce{C2H6}$). Zapisz równanie etapu mechanizmu wyjaśniającego powstanie etanu i podaj nazwę tego etapu.",
            modelAnswer:
              "Śladowy etan powstaje w wyniku zderzenia dwóch rodników metylowych: <strong>$\\ce{CH3^{\\bullet} + CH3^{\\bullet} -> C2H6}$</strong>. Jest to jeden z procesów etapu <strong>terminacji (zakończenia łańcucha)</strong>, w którym zanikają wolne rodniki.",
            rubricChecklist: [
              "zapisano poprawne równanie rekombinacji dwóch rodników metylowych do etanu",
              "wskazano nazwę etapu: terminacja (zakończenie łańcucha)",
              "wyjaśniono, że w tym etapie zderzają się dwa wolne rodniki",
            ],
          },
          {
            id: "chem-m8-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Do całkowitego spalenia pewnej próbki alkanu zużyto dokładnie $6{,}5\\text{ mola }\\ce{O2}$ i otrzymano $4{,}0\\text{ mole }\\ce{CO2}$. Ustal wzór sumaryczny tego alkanu i zapisz równanie jego spalania całkowitego.",
            modelAnswer:
              "Ze stechiometrii pełnego spalania alkanu $\\ce{C_nH_{2n+2}}$ na $1\\text{ mol}$ węglowodoru przypada $\\frac{3n+1}{2}\\text{ moli }\\ce{O2}$ i powstaje $n\\text{ moli }\\ce{CO2}$, skąd stosunek $n(\\ce{O2}) : n(\\ce{CO2}) = \\frac{3n+1}{2n} = \\frac{6{,}5}{4{,}0} = \\frac{13}{8}$. Rozwiązując równanie $24n + 8 = 26n$, otrzymujemy $n = 4$. Wzór alkanu to <strong>butan ($\\ce{C4H10}$)</strong>, a równanie spalania: <strong>$\\ce{2 C4H10 + 13 O2 -> 8 CO2 + 10 H2O}$</strong>.",
            rubricChecklist: [
              "ułożono poprawną proporcję stechiometryczną z ogólnego równania spalania alkanu",
              "wyznaczono n = 4 i podano wzór C₄H₁₀",
              "zapisano poprawnie zbilansowane równanie spalania całkowitego",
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
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 3–4 pkt w każdym arkuszu",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-7-alkeny-izomeria-geometryczna-cis-trans-e-z-markownikow-i-utlenianie",
        relatedChapter: {
          label: "Alkeny: izomeria E/Z, reguła Markownikowa i utlenianie (Chemia 3)",
          href: "/theory/chemia/chem3-czesc-7-alkeny-izomeria-geometryczna-cis-trans-e-z-markownikow-i-utlenianie",
        },
        summary:
          "Addycja elektrofilowa AE zgodna z regułą Markownikowa i efekt nadtlenkowy dla HBr, odbarwianie wody bromowej i próba Baeyera vs ostre utlenianie KMnO₄/H⁺, reguła Zajcewa w eliminacji, reakcja Kuczerowa z tautomerią keto-enolową oraz kwasowość alkinów terminalnych (Ag⁺/Cu⁺).",
        coreExplanation: [
          "Wiązanie podwójne ($1\\sigma + 1\\pi$, $sp^2$) oraz potrójne ($1\\sigma + 2\\pi$, $sp$) umożliwiają alkenom i alkinom łatwe przyłączanie elektrofili w mechanizmie <strong>addycji elektrofilowej ($\\text{A}_{\\text{E}}$)</strong>. W przyłączaniu niesymetrycznych cząsteczek ($\\ce{HX}$, $\\ce{H2O}$ wobec $\\ce{H+}$) obowiązuje <strong>reguła Markownikowa</strong>: elektrofilowy proton $\\ce{H+}$ przyłącza się do tego atomu węgla wiązania wielokrotnego, który ma już więcej atomów wodoru, ponieważ tworzy się wtedy <strong>trwalszy karbokation o wyższej rzędowości</strong> ($3^\\circ \\gt 2^\\circ \\gt 1^\\circ$), atakowany następnie przez nukleofil ($\\ce{X-}$, $\\ce{H2O}$). Ważny kontrast CKE: w obecności nadtlenków organicznych ($\\ce{ROOR}$) addycja <strong>wyłącznie bromowodoru $\\ce{HBr}$</strong> biegnie według mechanizmu rodnikowego <strong>anty-Markownikowa</strong> (powstaje trwalszy rodnik II- lub III-rzędowy, więc atom bromu wchodzi na węgiel z większą liczbą wodorów; dla $\\ce{HCl}$ i $\\ce{HI}$ efekt nadtlenkowy nie działa!).",
          "Do wykrywania wiązań wielokrotnych służą dwie podstawowe próby: <strong>odbarwienie wody bromowej</strong> (lub $\\ce{Br2}$ w $\\ce{CCl4}$) w ciemności bez wydzielania $\\ce{HBr}$ oraz <strong>próba Baeyera</strong> — utlenianie na zimno obojętnym lub lekko zasadowym roztworem $\\ce{KMnO4}$. Fioletowy roztwór odbarwia się z wytrąceniem <strong>brunatnego osadu $\\ce{MnO2}$</strong>, a alken przechodzi w <strong>diol sąsiedni</strong> (np. eten daje etano-1,2-diol). W zakwaszonym gorącym roztworze $\\ce{KMnO4}$ następuje całkowite rozerwanie wiązania $\\ce{C=C}$: grupa $=\\ce{CH2}$ utlenia się do $\\ce{CO2}$, fragment $=\\ce{CHR}$ do kwasu karboksylowego $\\ce{RCOOH}$, a $=\\ce{CR2}$ do ketonu. Przy otrzymywaniu alkenów drogą eliminacji $\\ce{HX}$ (alkoholowy $\\ce{KOH}$, $T$) lub odwadniania alkoholi (stęż. $\\ce{H2SO4}$ lub $\\ce{Al2O3}$, $T$) rządzi <strong>reguła Zajcewa</strong>: odrywa się wodór z sąsiedniego atomu węgla o mniejszej liczbie atomów H, co daje bardziej podstawiony i trwalszy alken. $$[Markownikow, efekt nadtlenkowy HBr/ROOR oraz reguła Zajcewa | zestaw CKE]\\begin{aligned} \\ce{CH3-CH=CH2 + HBr} &\\ce{-> CH3-CH(Br)-CH3} \\quad\\text{(Markownikow, bez ROOR)} \\\\ \\ce{CH3-CH=CH2 + HBr} &\\ce{->[\\ce{ROOR}] CH3-CH2-CH2Br} \\quad\\text{(rodnikowo, anty-Markownikow)} \\\\ \\ce{CH3-CH(Br)-CH2-CH3 + KOH} &\\ce{->[\\text{EtOH},\\;T] CH3-CH=CH-CH3 + KBr + H2O} \\quad\\text{(Zajcew)} \\end{aligned}$$",
          "<strong>Alkiny</strong> przyłączają $\\ce{X2}$, $\\ce{HX}$ oraz $\\ce{H2}$ dwustopniowo (1 mol $\\to$ pochodna alkenu, 2 mole $\\to$ pochodna alkanu). Szczególną wagę ma <strong>reakcja Kuczerowa</strong> — hydratacja alkinów w obecności soli rtęci(II) $\\ce{HgSO4}$ i kwasu $\\ce{H2SO4}$. Powstający w pierwszym kroku nietrwały alkohol winylowy (<strong>enol</strong>, grupa $-\\ce{OH}$ przy wiązaniu $\\ce{C=C}$) ulega natychmiastowej <strong>tautomerii keto-enolowej</strong> (przesunięcie protonu i wiązania $\\pi$ do grupy karbonylowej $\\ce{C=O}$). Dlatego <strong>wyłącznie etyn daje aldehyd (etanal)</strong>, natomiast wszystkie wyższe alkiny (zgodnie z regułą Markownikowa) dają wyłącznie <strong>ketony</strong> (np. propyn daje propanon).",
          "<strong>Alkiny terminalne</strong> ($\\ce{R-C#C-H}$, z etynem włącznie) wykazują słaby charakter <strong>kwasowy</strong>, ponieważ atom węgla w hybrydyzacji $sp$ ma aż $50\\%$ udziału orbitalu $s$, co silnie przyciąga parę elektronową wiązania $\\equiv\\ce{C-H}$ i ułatwia oderwanie protonu przez bardzo mocne zasady (np. $\\ce{NaNH2}$, metaliczny sód). W obecności amoniakalnych roztworów soli $\\ce{Ag+}$ lub $\\ce{Cu+}$ alkiny terminalne strącają charakterystyczne osady acetylenków: z $[\\ce{Ag(NH3)2}]+$ biały osad $\\ce{R-C#CAg v}$, a z $[\\ce{Cu(NH3)2}]+$ ceglastoczerwony osad $\\ce{R-C#CCu v}$ (suche acetylenki ciężkich metali są wybuchowe). Alkiny wewnętrzne (np. but-2-yn) nie mają atomu H przy węglu $sp$ i nie dają tej reakcji! $$[Reakcja Kuczerowa (tautomeria) i kwasowość alkinów terminalnych | klucz CKE]\\begin{aligned} \\ce{CH3-C#CH + H2O} &\\ce{->[\\ce{Hg^2+ / H+}] [CH3-C(OH)=CH2] -> CH3-CO-CH3} \\\\ \\ce{R-C#CH + [Ag(NH3)2]+ + OH-} &\\ce{-> R-C#CAg v + 2 NH3 + H2O} \\end{aligned}$$",
        ],
        workedExamples: [
          {
            title: "Przykład 1: Kontrast Markownikowa, efektu nadtlenkowego i reguły Zajcewa",
            taskPrompt:
              "Zaproponuj dwuetapową przemianę 2-metylobut-1-enu w 2-metylobutan-2-ol oraz alternatywnie w 1-bromo-2-metylobutan, zapisując równania obu dróg z podaniem warunków.",
            givenAndEquation:
              "Substrat: $\\ce{CH2=C(CH3)-CH2-CH3}$ (niesymetryczny alken z węglem $3^\\circ$ i $1^\\circ$ przy $\\ce{C=C}$).",
            steps: [
              "Droga do 2-metylobutan-2-olu: bezpośrednia hydratacja w obecności katalizatora kwasowego ($\\ce{H2SO4}$ lub $\\ce{H3PO4}$); proton $\\ce{H+}$ wchodzi na C-1 ($=\\ce{CH2}$), tworząc najtrwalszy $3^\\circ$ karbokation na C-2, do którego przyłącza się woda.",
              "Równanie 1: $\\ce{CH2=C(CH3)CH2CH3 + H2O ->[\\ce{H+}] CH3-C(OH)(CH3)CH2CH3}$.",
              "Droga do 1-bromo-2-metylobutanu: zwykła addycja $\\ce{HBr}$ dałaby produkt Markownikowa (2-bromo-2-metylobutan), dlatego konieczne jest dodanie nadtlenków organicznych ($\\ce{ROOR}$).",
              "Równanie 2 (anty-Markownikow): $\\ce{CH2=C(CH3)CH2CH3 + HBr ->[\\ce{ROOR}] BrCH2-CH(CH3)CH2CH3}$.",
            ],
            finalAnswer:
              "Hydratacja kwasowa daje <strong>2-metylobutan-2-ol</strong> (Markownikow), a addycja $\\ce{HBr}$ wobec $\\ce{ROOR}$ daje <strong>1-bromo-2-metylobutan</strong> (anty-Markownikow).",
          },
          {
            title: "Przykład 2: Reakcja Kuczerowa i rozróżnianie izomerycznych butynów",
            taskPrompt:
              "Dane są dwa izomeryczne węglowodory o wzorze $\\ce{C4H6}$: but-1-yn i but-2-yn. Wskaż produkt reakcji Kuczerowa dla każdego z nich oraz podaj próbę chemiczną odróżniającą oba izomery w jednej probówce.",
            givenAndEquation:
              "But-1-yn ($\\ce{HC#C-CH2-CH3}$, terminalny) vs but-2-yn ($\\ce{CH3-C#C-CH3}$, wewnętrzny).",
            steps: [
              "W reakcji Kuczerowa ($\\ce{H2O}$, $\\ce{HgSO4}$, $\\ce{H2SO4}$) z but-1-ynu woda przyłącza się według Markownikowa do C-2, dając enol $\\ce{CH2=C(OH)-CH2-CH3}$, który tautomeryzuje do <strong>butanonu</strong>.",
              "Dla symetrycznego but-2-ynu oba atomy C wiązania potrójnego są równocenne — powstający enol $\\ce{CH3-C(OH)=CH-CH3}$ również tautomeryzuje do <strong>butanonu</strong> (ten sam keton!).",
              "Aby odróżnić but-1-yn od but-2-ynu, wykorzystujemy kwasowy atom H przy węglu $sp$: przepuszczamy oba gazy przez amoniakalny roztwór azotanu(V) srebra $[\\ce{Ag(NH3)2}]+$.",
              "Wyłącznie but-1-yn strąca <strong>biały osad</strong> acetylenku $\\ce{CH3CH2C#CAg v}$, podczas gdy dla but-2-ynu brak objawów reakcji.",
            ],
            finalAnswer:
              "Oba izomery dają w reakcji Kuczerowa <strong>butanon</strong>; odróżnia je reakcja z <strong>$[\\ce{Ag(NH3)2}]+$</strong> (biały osad wyłącznie dla but-1-ynu).",
          },
        ],
        comparisonMatrix: {
          title: "Zestawienie testów i reguł dla alkenów oraz alkinów w arkuszach CKE",
          headers: [
            "Reakcja / odczynnik",
            "Alkeny ($\\ce{C=C}$)",
            "Alkiny terminalne ($\\ce{R-C#CH}$)",
            "Alkiny wewnętrzne ($\\ce{R-C#C-R'}$)",
          ],
          rows: [
            [
              "Woda bromowa ($\\ce{Br2/H2O}$ lub $\\ce{CCl4}$) w ciemności",
              "Odbarwia (addycja 1 mol $\\ce{Br2}$)",
              "Odbarwia (addycja do 2 moli $\\ce{Br2}$)",
              "Odbarwia (addycja do 2 moli $\\ce{Br2}$)",
            ],
            [
              "Próba Baeyera (zimny, obojętny $\\ce{KMnO4}$)",
              "Odbarwienie + brunatny osad $\\ce{MnO2}$ (diol sąsiedni)",
              "Odbarwienie + brunatny osad $\\ce{MnO2}$",
              "Odbarwienie + brunatny osad $\\ce{MnO2}$",
            ],
            [
              "Hydratacja Kuczerowa ($\\ce{Hg^2+/H+}$)",
              "Nie wymaga $\\ce{Hg^2+}$ (z $\\ce{H2O/H+}$ daje alkohol)",
              "Etyn $\\to$ etanal; wyższe alkiny $\\to$ <strong>keton</strong>",
              "Daje <strong>keton</strong> (tautomeria keto-enolowa)",
            ],
            [
              "$\\ce{NaNH2}$ albo $[\\ce{Ag(NH3)2}]+$",
              "Brak reakcji (zbyt mała kwasowość C–H $sp^2$)",
              "Reaguje: wydziela $\\ce{NH3 ^}$ albo biały osad $\\ce{R-C#CAg v}$",
              "Brak reakcji (brak atomu H przy węglu $sp$)",
            ],
          ],
          caption:
            "Zarówno alkeny, jak i wszystkie alkiny odbarwiają wodę bromową i roztwór KMnO₄ — wyłącznie alkiny terminalne reagują z [Ag(NH₃)₂]⁺, [Cu(NH₃)₂]⁺ oraz NaNH₂.",
        },
        methodologyBox: {
          title:
            "Metodyka CKE: Doświadczalne odróżnienie alkinu terminalnego (etynu/but-1-ynu) od alkenu i alkinu wewnętrznego",
          scenario:
            "Uczniowie otrzymali dwa bezbarwne gazy w zbiornikach: eten oraz etyn. W pierwszym kroku oba gazy przepuszczono przez płuczki z wodą bromową — w obu płuczkach brunatny roztwór się odbarwił. Następnie oba gazy przepuszczono przez dwie probówki z bezbarwnym, amoniakalnym roztworem azotanu(V) srebra ($[\\ce{Ag(NH3)2}]+$). W probówce 1 (etyn) wytrącił się biały osad, natomiast w probówce 2 (eten) nie zaobserwowano zmian.",
          researchProblem:
            "Odróżnienie węglowodoru z wiązaniem potrójnym typu terminalnego ($\\equiv\\ce{C-H}$) od węglowodoru z wiązaniem podwójnym ($\\ce{C=C}$) na podstawie kwasowości atomu wodoru.",
          hypothesis:
            "Amoniakalny roztwór azotanu(V) srebra reaguje wyłącznie z alkinem terminalnym, strącając biały osad acetylenku srebra, natomiast nie reaguje z alkenem.",
          independentVariable:
            "Rodzaj gazu węglowodorowego wprowadzanego do roztworu $[\\ce{Ag(NH3)2}]+$ (etyn w probówce 1 vs eten w probówce 2).",
          dependentVariable:
            "Wytrącenie lub brak białego osadu acetylenku srebra $\\ce{Ag2C2 v}$.",
          controlSetup:
            "Równoległa probówka z samym roztworem $[\\ce{Ag(NH3)2}]+$, przez którą nie przepuszczono gazu (sprawdzenie stabilności odczynnika w tych warunkach) oraz identyczne ciśnienie i czas przepuszczania obu gazów.",
          expectedConclusion:
            "Woda bromowa potwierdza jedynie obecność wiązań $\\pi$ w obu gazach, natomiast wytrącenie białego osadu z $[\\ce{Ag(NH3)2}]+$ wyłącznie w probówce 1 dowodzi obecności kwasowego atomu wodoru przy węglu $sp$ etynu ($\\ce{HC#CH + 2 [Ag(NH3)2]+ + 2 OH- -> AgC#CAg v + 4 NH3 + 2 H2O}$).",
        },
        keyTakeaways: [
          "Addycja $\\ce{HX}$ i $\\ce{H2O}$ do niesymetrycznych alkenów i alkinów zachodzi zgodnie z regułą Markownikowa przez trwalszy karbokation ($3^\\circ \\gt 2^\\circ \\gt 1^\\circ$); tylko $\\ce{HBr}$ z nadtlenkami ($\\ce{ROOR}$) daje produkt anty-Markownikowa.",
          "Odbarwienie wody bromowej w ciemności i próba Baeyera (odbarwienie fioletowego $\\ce{KMnO4}$ + brunatny osad $\\ce{MnO2}$ + diol) wykrywają wiązania $\\pi$, ale nie odróżniają alkenów od alkinów.",
          "Gorący zakwaszony $\\ce{KMnO4}$ rozrywa wiązanie $\\ce{C=C}$: $=\\ce{CH2} \\to \\ce{CO2}$, $=\\ce{CHR} \\to \\ce{RCOOH}$, $=\\ce{CR2} \\to \\ce{R2C=O}$.",
          "Eliminacja z alkoholi lub haloalkanów biegnie zgodnie z regułą Zajcewa do bardziej podstawionego alkenu; w reakcji Kuczerowa etyn daje etanal, a wyższe alkiny przez tautomerię keto-enolową dają ketony.",
          "Alkiny terminalne mają słabo kwasowy atom H przy węglu $sp$ ($50\\%\\;s$), dzięki czemu reagują z $\\ce{NaNH2}$, $\\ce{Na}$ oraz strącają osady z $[\\ce{Ag(NH3)2}]+$ (biały) i $[\\ce{Cu(NH3)2}]+$ (ceglasty).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Hydratacja propynu w obecności jonów Hg²⁺ i H⁺ (reakcja Kuczerowa) prowadzi głównie do propanalu.",
            correctAnswer:
              "Zgodnie z regułą Markownikowa grupa $-\\ce{OH}$ przyłącza się do wewnętrznego atomu węgla C-2, tworząc prop-1-en-2-ol, który <strong>tautomeryzuje do propanonu (acetonu)</strong> — <strong>aldehyd powstaje wyłącznie z etynu</strong>.",
            examinerReason:
              "Automatyczne przenoszenie produktu hydratacji acetylenu (aldehydu) na wyższe homologi alkinów bez uwzględnienia reguły Markownikowa.",
          },
          {
            wrongAnswer:
              "But-2-yn reaguje z amidkiem sodu (NaNH₂), tworząc sól sodową i gazowy amoniak.",
            correctAnswer:
              "But-2-yn ($\\ce{CH3-C#C-CH3}$) jest <strong>alkinem wewnętrznym</strong> i nie ma kwasowego atomu wodoru przy węglu $sp$, dlatego <strong>nie reaguje</strong> z $\\ce{NaNH2}$ ani z $[\\ce{Ag(NH3)2}]+$ — reaguje jedynie izomeryczny but-1-yn.",
            examinerReason:
              "Przypisywanie właściwości kwasowych wszystkim alkinom zamiast wyłącznie alkinom terminalnym (typu R−C≡CH).",
          },
          {
            wrongAnswer:
              "W obecności nadtlenków organicznych (ROOR) zarówno HCl, jak i HBr przyłączają się do propenu wbrew regule Markownikowa.",
            correctAnswer:
              "Efekt nadtlenkowy (rodnikowa addycja anty-Markownikowa) zachodzi <strong>wyłącznie dla $\\ce{HBr}$</strong>; chlorowodór $\\ce{HCl}$ oraz jodowodór $\\ce{HI}$ nawet w obecności nadtlenków przyłączają się zgodnie z regułą Markownikowa.",
            examinerReason:
              "Uogólnianie efektu nadtlenkowego (efektu Kharascha) na wszystkie halogenowodory.",
          },
          {
            wrongAnswer:
              "Podczas próby Baeyera na zimno z obojętnym roztworem KMnO₄ etylen rozpada się aż do dwutlenku węgla i wody.",
            correctAnswer:
              "Zimny, obojętny lub lekko zasadowy $\\ce{KMnO4}$ utlenia alken łagodnie wyłącznie do <strong>diolu sąsiedniego (etano-1,2-diolu)</strong> z wytrąceniem brunatnego $\\ce{MnO2}$; rozerwanie łańcucha do $\\ce{CO2}$ wymaga <strong>gorącego zakwaszonego $\\ce{KMnO4}$</strong>.",
            examinerReason:
              "Mylenie warunków łagodnej próby Baeyera z ostrym utlenianiem w gorącym roztworze kwasowym.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m8-l3-tf-1",
            type: "tf",
            statement:
              "Podczas odwadniania butan-2-olu w obecności stężonego $\\ce{H2SO4}$ w podwyższonej temperaturze produktem głównym jest but-1-en.",
            isTrue: false,
            explanation:
              "Fałsz — zgodnie z regułą Zajcewa głównym produktem eliminacji jest bardziej podstawiony (trwalszy) alken, czyli but-2-en (mieszanina izomerów E i Z).",
          },
          {
            id: "chem-m8-l3-tf-2",
            type: "tf",
            statement:
              "W reakcji utleniania 2-metylopropenu gorącym zakwaszonym roztworem $\\ce{KMnO4}$ produktami organicznymi/węglowymi są propanon (aceton) oraz tlenek węgla(IV).",
            isTrue: true,
            explanation:
              "Prawda — podczas rozerwania wiązania C=C fragment =C(CH₃)₂ utlenia się do ketonu (propanonu), a terminalny fragment =CH₂ aż do CO₂.",
          },
          {
            id: "chem-m8-l3-mcq-1",
            type: "mcq",
            question:
              "Który zestaw odczynników pozwala w jednym doświadczeniu jednoznacznie odróżnić but-1-yn od but-2-ynu?",
            options: [
              "Woda bromowa ($\\ce{Br2_{(aq)}}$) w ciemności",
              "Obojętny roztwór $\\ce{KMnO4}$ na zimno (próba Baeyera)",
              "Amoniakalny roztwór azotanu(V) srebra ($[\\ce{Ag(NH3)2}]+$)",
              "Wodór w obecności katalizatora platynowego ($\\ce{H2/Pt}$)",
            ],
            correctIndex: 2,
            explanation:
              "Oba alkiny odbarwiają wodę bromową, oba dają pozytywną próbę Baeyera i oba przyłączają wodór, lecz tylko alkin terminalny (but-1-yn) strąca biały osad acetylenku srebra w reakcji z [Ag(NH₃)₂]⁺.",
          },
          {
            id: "chem-m8-l3-open-1",
            type: "open-rubric",
            operationalVerb: "Zapisz i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz równanie reakcji propenu z bromowodorem bez udziału nadtlenków, wskaż główny produkt i uzasadnij jego powstawanie na podstawie trwałości produktu pośredniego.",
            modelAnswer:
              "Równanie: <strong>$\\ce{CH3-CH=CH2 + HBr -> CH3-CH(Br)-CH3}$</strong> (<strong>2-bromopropan</strong>). Przyłączenie protonu $\\ce{H+}$ do terminalnego atomu węgla C-1 daje trwalszy, <strong>II-rzędowy karbokation ($\\ce{CH3-CH+-CH3}$)</strong>, stabilizowany silniej przez dwie grupy alkilowe niż alternatywny I-rzędowy karbokation $\\ce{CH3-CH2-CH2+}$.",
            rubricChecklist: [
              "zapisano poprawne równanie tworzenia 2-bromopropanu jako produktu głównego",
              "wskazano powstawanie pośredniego II-rzędowego karbokationu",
              "wyjaśniono, że karbokation II-rzędowy jest trwalszy energetycznie od I-rzędowego",
            ],
          },
          {
            id: "chem-m8-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz i nazwij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz ciąg przemian obrazujący hydratację propynu w obecności jonów $\\ce{Hg^2+}$ i $\\ce{H+}$ z zaznaczeniem nietrwałego produktu pośredniego oraz nazwij zjawisko przekształcające ten produkt pośredni w produkt końcowy.",
            modelAnswer:
              "Równanie: <strong>$\\ce{CH3-C#CH + H2O ->[\\ce{Hg^2+ / H+}] [CH3-C(OH)=CH2] -> CH3-CO-CH3}$</strong> (<strong>propanon</strong>). Nietrwały enol (prop-1-en-2-ol) ulega natychmiastowemu przegrupowaniu zwanemu <strong>tautomerią keto-enolową</strong>.",
            rubricChecklist: [
              "poprawnie uwzględniono regułę Markownikowa i zapisano nietrwały enol CH₃−C(OH)=CH₂",
              "zapisano produkt końcowy jako keton (propanon / aceton)",
              "nazwano proces przekształcenia enolu w keton tautomerią keto-enolową",
            ],
          },
          {
            id: "chem-m8-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij na podstawie hybrydyzacji atomu węgla, dlaczego etyn reaguje z amidkiem sodu ($\\ce{NaNH2}$) i z $[\\ce{Ag(NH3)2}]+$, podczas gdy eten w tych samych warunkach nie wykazuje właściwości kwasowych.",
            modelAnswer:
              "W etynie atom węgla ma <strong>hybrydyzację $sp$ ($50\\%$ udziału orbitalu $s$)</strong>, natomiast w etenie hybrydyzację $sp^2$ ($33{,}3\\%$ udziału orbitalu $s$). Większy udział orbitalu $s$ sprawia, że elektrony wiążące $\\ce{C-H}$ znajdują się bliżej jądra atomu węgla (wyższa efektywna elektroujemność węgla $sp$), dzięki czemu oderwanie protonu $\\ce{H+}$ z etynu i powstanie anionu acetylenkowego jest <strong>energetycznie znacznie łatwiejsze</strong>.",
            rubricChecklist: [
              "wskazano hybrydyzację sp w etynie (50% s) oraz sp² w etenie (33% s)",
              "powiązano większy udział orbitalu s z silniejszym przyciąganiem elektronów wiązania C–H przez węgiel",
              "wyjaśniono ułatwione odszczepienie protonu H⁺ (stabilniejszy karboanion sp)",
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
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 3–5 pkt w części organicznej",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-9-areny-benzen-toluen-substytucja-elektrofilowa-i-podstawniki",
        relatedChapter: {
          label: "Areny: benzen, toluen, substytucja elektrofilowa i podstawniki (Chemia 3)",
          href: "/theory/chemia/chem3-czesc-9-areny-benzen-toluen-substytucja-elektrofilowa-i-podstawniki",
        },
        summary:
          "Aromatyczność benzenu i odporność na wodę bromową oraz KMnO₄, substytucja elektrofilowa SE z katalizatorem kwasu Lewisa (FeBr₃, AlCl₃), reaktywność toluenu (SE w pierścieniu z FeBr₃ vs SR w grupie CH₃ pod wpływem hν), podstawniki aktywujące o/p, dezaktywujące meta i halogeny o/p-dezaktywujące oraz konkurencja SN vs E w haloalkanach.",
        coreExplanation: [
          "<strong>Benzen ($\\ce{C6H6}$)</strong> tworzy płaski pierścień sześciu atomów węgla w hybrydyzacji $sp^2$ ze zdelokalizowanym sekstetem $6$ elektronów $\\pi$ (spełniającym regułę Hückla $4n+2$ dla $n=1$; wszystkie wiązania C–C są równocenne o długości $139\\text{ pm}$). Dzięki energii stabilizacji aromatycznej benzen <strong>nie odbarwia wody bromowej ani roztworu $\\ce{KMnO4}$</strong> (w przeciwieństwie do styrenu mającego wiązanie $\\ce{C=C}$ w podstawniku!). Jego typową przemianą z zachowaniem układu aromatycznego jest <strong>substytucja elektrofilowa ($\\text{S}_{\\text{E}}$)</strong>: bromowanie wymaga kwasu Lewisa ($\\ce{FeBr3}$, $\\ce{AlCl3}$ lub opiłków Fe tworzących $\\ce{FeBr3}$ <em>in situ</em>), nitrowanie — mieszaniny nitrującej (stęż. $\\ce{HNO3}$ + stęż. $\\ce{H2SO4}$ generującej elektrofilowy kation nitroniowy $\\ce{NO2+}$), a alkilowanie Friedela–Craftsa — halogenoalkanu i bezwodnego $\\ce{AlCl3}$. $$[Generowanie elektrofili w substytucji SE benzenu | klucz CKE]\\ce{HNO3 + 2 H2SO4 <=> NO2+ + H3O+ + 2 HSO4-} \\qquad | \\qquad \\ce{Br2 + FeBr3 <=> [FeBr4]- + Br+}$$",
          "Podstawniki obecne w pierścieniu dzielimy na trzy grupy pod względem <strong>szybkości reakcji</strong> oraz <strong>miejsca kierowania</strong> drugiego podstawnika: (1) <strong>podstawniki I rodzaju aktywujące (orto/para)</strong> — grupy elektrondonorowe z wolnymi parami ($-\\ce{OH}$, $-\\ce{OR}$, $-\\ce{NH2}$, $-\\ce{NHR}$) oraz grupy alkilowe ($-\\ce{CH3}$, $-\\ce{C2H5}$), które przyspieszają $\\text{S}_{\\text{E}}$ względem benzenu i kierują w pozycje <strong>orto- (2-) i para- (4-)</strong>; (2) <strong>halogeny ($-\\ce{F}$, $-\\ce{Cl}$, $-\\ce{Br}$, $-\\ce{I}$)</strong> — w podręcznikach CKE również zaliczane do podstawników <strong>orto/para-kierujących</strong> dzięki wolnym parom (efekt $+M$), ale jednocześnie <strong>dezaktywujących pierścień</strong> z powodu silnego ujemnego efektu indukcyjnego ($-I$), przez co chlorobenzen reaguje wolniej od benzenu; (3) <strong>podstawniki II rodzaju dezaktywujące (meta)</strong> — grupy silnie elektronoprzyciągające ($-\\ce{NO2}$, $-\\ce{SO3H}$, $-\\ce{CN}$, $-\\ce{CHO}$, $-\\ce{COR}$, $-\\ce{COOH}$, $-\\ce{COOR}$, $-\\ce{NH3+}$), które spowalniają reakcję i kierują w pozycję <strong>meta- (3-)</strong>. Uwaga: silnie zdezaktywowany pierścień (np. nitrobenzen) nie ulega alkilowaniu Friedela–Craftsa!",
          "<strong>Toluen (metylobenzen)</strong> jest klasycznym przykładem dualizmu warunków: z $\\ce{Br2}$ wobec kwasu Lewisa ($\\ce{FeBr3}$, ciemność) ulega $\\text{S}_{\\text{E}}$ w pierścieniu (mieszanina 2-bromo- i 4-bromotoluenu), natomiast z $\\ce{Br2}$ pod wpływem <strong>światła ($h\\nu$)</strong> ulega <strong>substytucji rodnikowej ($\\text{S}_{\\text{R}}$) w łańcuchu bocznym</strong> do bromku benzylu ($\\ce{C6H5CH2Br}$), ponieważ rodnik benzylowy jest stabilizowany rezonansowo przez pierścień. Z kolei gorący zakwaszony $\\ce{KMnO4}$ utlenia łańcuch boczny toluenu (lub etylobenzenu, o ile przy węglu benzylowym znajduje się co najmniej jeden atom H!) aż do <strong>kwasu benzoesowego ($\\ce{C6H5COOH}$)</strong>, pozostawiając pierścień nietknięty. $$[Toluen: FeBr₃ (pierścień SE) vs hν (łańcuch SR) vs KMnO₄ | kontrast CKE]\\begin{aligned} \\ce{C6H5CH3 + Br2} &\\ce{->[\\ce{FeBr3}] o/p-BrC6H4CH3 + HBr} \\\\ \\ce{C6H5CH3 + Br2} &\\ce{->[h\\nu] C6H5CH2Br + HBr} \\\\ \\ce{5 C6H5CH3 + 6 MnO4- + 18 H+} &\\ce{-> 5 C6H5COOH + 6 Mn^2+ + 14 H2O} \\end{aligned}$$",
          "W <strong>fluorowcopochodnych (haloalkanach $\\ce{R-X}$)</strong> rozpuszczalnik i stężenie zasady sterują konkurencją między <strong>substytucją nukleofilową ($\\text{S}_{\\text{N}}$)</strong> a <strong>eliminacją ($\\text{E}$)</strong>: rozcieńczony <strong>wodny roztwór zasady ($\\ce{NaOH_{(aq)}}$, $\\ce{KOH_{(aq)}}$)</strong> sprzyja substytucji nukleofilowej do <strong>alkoholu</strong>, natomiast stężony <strong>alkoholowy roztwór zasady ($\\ce{KOH/EtOH}$, ogrzewanie)</strong> wymusza eliminację $\\ce{HX}$ zgodną z regułą Zajcewa do <strong>alkenu</strong>. Rzędowość haloalkanu dodatkowo decyduje o przebiegu $\\text{S}_{\\text{N}}$: haloalkany I-rzędowe preferują jednoetapowy mechanizm $\\text{S}_{\\text{N}}2$ (z inwersją konfiguracji), a III-rzędowe dwuetapowy $\\text{S}_{\\text{N}}1$ przez karbokation (z racemizacją) oraz łatwo przechodzą w eliminację. W przeciwieństwie do nich halogenobenzeny (np. $\\ce{C6H5Cl}$) i halogenki winylu mają wiązanie $\\ce{C(sp^2)-X}$ wzmocnione delokalizacją i nie hydrolizują w łagodnych warunkach.",
        ],
        workedExamples: [
          {
            title: "Przykład 1: Kolejność etapów syntezy izomerycznych pochodnych benzenu",
            taskPrompt:
              "Wychodząc z benzenu, zaproponuj trzypunktowe ścieżki syntezy: (A) kwasu 3-nitrobenzoesowego oraz (B) kwasu 4-nitrobenzoesowego, i wyjaśnij rolę kolejności wprowadzania podstawników.",
            givenAndEquation:
              "Klucz: $-\\ce{CH3}$ kieruje <em>orto/para</em>, natomiast $-\\ce{COOH}$ kieruje <em>meta</em>.",
            steps: [
              "W obu ścieżkach najpierw alkilujemy benzen metodą Friedela–Craftsa: $\\ce{C6H6 + CH3Cl ->[\\ce{AlCl3}] C6H5CH3 + HCl}$ (nie można zacząć od nitrowania, bo $-\\ce{NO2}$ dezaktywuje pierścień i blokuje reakcję Friedela–Craftsa!).",
              "Ścieżka A (izomer 3- / meta): najpierw utleniamy toluen ($\\ce{KMnO4 / H+}$, $T$) do kwasu benzoesowego ($-\\ce{COOH}$ to podstawnik II rodzaju, kierujący <em>meta</em>), a następnie nitrujemy mieszaniną nitrującą ($\\ce{HNO3 + H2SO4}$) do kwasu 3-nitrobenzoesowego.",
              "Ścieżka B (izomer 4- / para): najpierw nitrujemy toluen ($-\\ce{CH3}$ to podstawnik I rodzaju, kierujący <em>orto/para</em>), uzyskując m.in. 4-nitrotoluen, który po oddzieleniu utleniamy za pomocą $\\ce{KMnO4 / H+}$ na gorąco do kwasu 4-nitrobenzoesowego.",
              "W ten sposób sama zamiana kolejności utleniania i nitrowania pozwala selektywnie otrzymać żądany izomer konstytucyjny!",
            ],
            finalAnswer:
              "(A) <strong>benzen → toluen → kwas benzoesowy → kwas 3-nitrobenzoesowy</strong>; (B) <strong>benzen → toluen → 4-nitrotoluen → kwas 4-nitrobenzoesowy</strong>.",
          },
          {
            title: "Przykład 2: Przewidywanie produktu i stereochemii haloalkanu w NaOH(aq) vs KOH/EtOH",
            taskPrompt:
              "Optycznie czynny (<em>R</em>)-2-bromobutan poddano osobno dwóm reakcjom: (I) z rozcieńczonym wodnym roztworem $\\ce{NaOH}$ (mechanizm $\\text{S}_{\\text{N}}2$) oraz (II) z alkoholowym roztworem $\\ce{KOH}$ na gorąco. Zapisz równania obu reakcji oraz określ główny produkt organiczny i jego konfigurację/izomerię.",
            givenAndEquation:
              "Substrat: (<em>R</em>)-2-bromobutan ($\\ce{CH3-CH(Br)-CH2-CH3}$, węgiel II-rzędowy).",
            steps: [
              "W probówce I ($\\ce{NaOH_{(aq)}}$) przebiega substytucja nukleofilowa $\\text{S}_{\\text{N}}2$ z utworzeniem butan-2-olu: $\\ce{CH3CH(Br)CH2CH3 + NaOH ->[\\text{H2O}] CH3CH(OH)CH2CH3 + NaBr}$.",
              "Ponieważ w mechanizmie $\\text{S}_{\\text{N}}2$ jon $\\ce{OH-}$ atakuje od strony przeciwnej do odchodzącego jonu $\\ce{Br-}$, następuje inwersja konfiguracji i powstaje enancjomer (<em>S</em>)-butan-2-ol.",
              "W probówce II ($\\ce{KOH/EtOH}$, $T$) zachodzi eliminacja $\\ce{HBr}$: $\\ce{CH3CH(Br)CH2CH3 + KOH ->[\\text{EtOH},\\;T] CH3-CH=CH-CH3 + KBr + H2O}$.",
              "Zgodnie z regułą Zajcewa głównym produktem jest bardziej podstawiony alken — but-2-en (mieszanina izomerów (<em>E</em>)- i (<em>Z</em>)-but-2-enu).",
            ],
            finalAnswer:
              "Probówka I: <strong>(<em>S</em>)-butan-2-ol</strong> (inwersja w $\\text{S}_{\\text{N}}2$); probówka II: głównie <strong>but-2-en</strong> (eliminacja według Zajcewa).",
          },
        ],
        comparisonMatrix: {
          title: "Podstawniki w pierścieniu benzenowym oraz konkurencja SN vs E",
          headers: [
            "Grupa / czynnik",
            "Wpływ na szybkość reakcji",
            "Kierowanie / główny mechanizm",
            "Przykłady CKE",
          ],
          rows: [
            [
              "Podstawniki I rodzaju aktywujące",
              "Przyspieszają $\\text{S}_{\\text{E}}$ względem benzenu",
              "Kierują w pozycje <strong>orto- i para-</strong>",
              "$-\\ce{NH2}$, $-\\ce{OH}$, $-\\ce{OR}$, $-\\ce{CH3}$, $-\\ce{C2H5}$",
            ],
            [
              "Halogeny w pierścieniu ($-\\ce{X}$)",
              "Spowalniają $\\text{S}_{\\text{E}}$ (efekt $-I$)",
              "Kierują w pozycje <strong>orto- i para-</strong> (efekt $+M$)",
              "$-\\ce{F}$, $-\\ce{Cl}$, $-\\ce{Br}$, $-\\ce{I}$ (np. nitrochlorobenzeny)",
            ],
            [
              "Podstawniki II rodzaju",
              "Silnie spowalniają $\\text{S}_{\\text{E}}$ (blokują Friedela–Craftsa)",
              "Kierują w pozycję <strong>meta-</strong>",
              "$-\\ce{NO2}$, $-\\ce{SO3H}$, $-\\ce{COOH}$, $-\\ce{CHO}$, $-\\ce{CN}$",
            ],
            [
              "Haloalkan + $\\ce{NaOH_{(aq)}}$ vs $\\ce{KOH/EtOH}$",
              "Woda sprzyja $\\text{S}_{\\text{N}}$; EtOH + $T$ sprzyja $\\text{E}$",
              "$\\ce{NaOH_{(aq)}}$ daje alkohol ($\\text{S}_{\\text{N}}$); $\\ce{KOH/EtOH}$ daje alken ($\\text{E}$)",
              "2-bromobutan $\\to$ butan-2-ol vs but-2-en",
            ],
          ],
          caption:
            "Halogeny są jedynym wyjątkiem łączącym dezaktywację pierścienia z kierowaniem w położenia orto i para; wszystkie silne akceptory (–NO₂, –COOH, –CHO) kierują meta.",
        },
        methodologyBox: {
          title:
            "Metodyka CKE: Odróżnianie węglowodoru aromatycznego (benzenu), alkilobenzenu (toluenu) i alkenu (cykloheksenu/styrenu)",
          scenario:
            "W trzech probówkach znajdują się trzy bezbarwne ciecze: cykloheksen (probówka 1), toluen (probówka 2) i benzen (probówka 3). W pierwszym doświadczeniu do wszystkich probówek dodano w ciemności wody bromowej i wstrząśnięto — odbarwiła się wyłącznie warstwa w probówce 1. W drugim doświadczeniu do świeżych próbek dodano zakwaszonego roztworu $\\ce{KMnO4}$ i ogrzano we wrzącej łaźni wodnej — roztwór $\\ce{KMnO4}$ odbarwił się w probówkach 1 i 2, natomiast w probówce 3 pozostał fioletowy.",
          researchProblem:
            "Zróżnicowanie reaktywności układu alkenowego, pierścienia aromatycznego oraz alkilobenzenu wobec bromu i manganianu(VII) potasu.",
          hypothesis:
            "Alken odbarwia wodę bromową już na zimno w ciemności, alkilobenzen utlenia się dopiero gorącym zakwaszonym $\\ce{KMnO4}$, a czysty benzen pozostaje odporny na oba utleniacze.",
          independentVariable:
            "Budowa chemiczna badanego węglowodoru (cykloheksen vs toluen vs benzen) oraz rodzaj odczynnika i temperatura.",
          dependentVariable:
            "Odbarwienie wody bromowej w ciemności oraz odbarwienie gorącego zakwaszonego roztworu $\\ce{KMnO4}$.",
          controlSetup:
            "Równoległa probówka z samym zakwaszonym roztworem $\\ce{KMnO4}$ i wodą destylowaną ogrzewana w tej samej łaźni wodnej (kontrola wykluczająca samorzutne odbarwienie $\\ce{KMnO4}$ pod wpływem ogrzewania).",
          expectedConclusion:
            "Cykloheksen reaguje z $\\ce{Br2}$ już w ciemności dzięki wiązaniu $\\ce{C=C}$, toluen odbarwia dopiero gorący zakwaszony $\\ce{KMnO4}$ wskutek utleniania grupy $-\\ce{CH3}$ do $-\\ce{COOH}$, a benzen dzięki stabilizacji aromatycznej sekstetu $\\pi$ nie reaguje w żadnym z tych testów.",
        },
        keyTakeaways: [
          "Benzen ma zdelokalizowany sekstet $6\\,\\pi$ elektronów, dlatego nie odbarwia wody bromowej ani $\\ce{KMnO4}$, a jego typową reakcją jest substytucja elektrofilowa ($\\text{S}_{\\text{E}}$) wobec kwasu Lewisa ($\\ce{FeBr3}$, $\\ce{AlCl3}$) lub mieszaniny nitrującej.",
          "Podstawniki I rodzaju ($-\\ce{OH}$, $-\\ce{NH2}$, $-\\ce{R}$) aktywują pierścień i kierują w pozycje <em>orto/para</em>; halogeny ($-\\ce{Cl}$, $-\\ce{Br}$) kierują <em>orto/para</em>, ale dezaktywują; podstawniki II rodzaju ($-\\ce{NO2}$, $-\\ce{COOH}$, $-\\ce{CHO}$) dezaktywują i kierują <em>meta</em>.",
          "Toluen reaguje z $\\ce{Br2/FeBr3}$ w pierścieniu ($\\text{S}_{\\text{E}}$ do o/p-bromotoluenu), z $\\ce{Br2/h\\nu}$ w grupie metylowej ($\\text{S}_{\\text{R}}$ do bromku benzylu), a z gorącym $\\ce{KMnO4}$ utlenia się do kwasu benzoesowego.",
          "W haloalkanach wodny $\\ce{NaOH}$ daje alkohol ($\\text{S}_{\\text{N}}$), natomiast gorący alkoholowy $\\ce{KOH}$ daje alken ($\\text{E}$ według Zajcewa).",
          "Chlorowcoareny ($\\ce{C6H5Cl}$) w łagodnych warunkach nie ulegają hydrolizie nukleofilowej ze względu na wzmocnienie wiązania $\\ce{C(sp^2)-Cl}$ sprzężeniem z pierścieniem.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Bromowanie toluenu w obecności FeBr₃ prowadzi do powstania bromofenylometanu (C₆H₅CH₂Br) i wydzielenia HBr.",
            correctAnswer:
              "Katalizator $\\ce{FeBr3}$ kieruje reakcję na mechanizm <strong>substytucji elektrofilowej w pierścieniu</strong> (powstają 2-bromotoluen i 4-bromotoluen); bromowanie łańcucha bocznego do $\\ce{C6H5CH2Br}$ wymaga <strong>światła ($h\\nu$) bez katalizatora $\\ce{FeBr3}$</strong>.",
            examinerReason:
              "Mylenie warunków substytucji elektrofilowej w pierścieniu (katalizator kwas Lewisa) z warunkami substytucji rodnikowej w grupie alkilowej (światło).",
          },
          {
            wrongAnswer:
              "Nitrowanie kwasu benzoesowego mieszaniną nitrującą daje głównie kwas 4-nitrobenzoesowy (izomer para).",
            correctAnswer:
              "Grupa karboksylowa $-\\ce{COOH}$ jest <strong>podstawnikiem II rodzaju</strong> (silnie elektronoprzyciągającym), dlatego kieruje grupę nitrową w położenie <strong>meta</strong> — głównym produktem jest <strong>kwas 3-nitrobenzoesowy</strong>.",
            examinerReason:
              "Błędne rozpoznanie charakteru kierującego grupy karboksylowej jako podstawnika orto/para-kierującego.",
          },
          {
            wrongAnswer:
              "Chlorobenzen ulega łatwo alkilowaniu Friedela–Craftsa z jeszcze większą szybkością niż benzen, bo atom chloru jest podstawnikiem orto/para-kierującym.",
            correctAnswer:
              "Mimo że chlor kieruje w pozycje <em>orto/para</em>, jest on podstawnikiem <strong>dezaktywującym pierścień</strong> wskutek silnego ujemnego efektu indukcyjnego ($-I$), przez co chlorobenzen reaguje w $\\text{S}_{\\text{E}}$ <strong>wolniej niż benzen</strong>.",
            examinerReason:
              "Automatyczne utożsamianie kierowania orto/para z aktywacją pierścienia w przypadku fluorowców.",
          },
          {
            wrongAnswer:
              "Styren (winylobenzen) jest węglowodorem aromatycznym, więc podobnie jak benzen nie odbarwia wody bromowej w ciemności.",
            correctAnswer:
              "Styren zawiera <strong>niearomatyczne wiązanie podwójne $\\ce{C=C}$ w podstawniku winylowym</strong>, dlatego błyskawicznie <strong>odbarwia wodę bromową i roztwór $\\ce{KMnO4}$</strong>, tworząc 1,2-dibromo-1-fenyloetan (pierścień pozostaje nietknięty).",
            examinerReason:
              "Ignorowanie wiązania podwójnego w łańcuchu bocznym pochodnych benzenu.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m8-l4-tf-1",
            type: "tf",
            statement:
              "Chlorobenzen ($\\ce{C6H5Cl}$) poddany działaniu wodnego roztworu $\\ce{NaOH}$ w temperaturze pokojowej szybko hydrolizuje do fenolu, podobnie jak chloroetan do etanolu.",
            isTrue: false,
            explanation:
              "Fałsz — wiązanie C(sp²)–Cl w chlorobenzenie jest wzmocnione przez sprzężenie wolnych par chloru z układem π pierścienia, dlatego chlorowcoareny są skrajnie odporne na hydrolizę nukleofilową w łagodnych warunkach.",
          },
          {
            id: "chem-m8-l4-tf-2",
            type: "tf",
            statement:
              "Nitrowanie fenolu zachodzi w znacznie łagodniejszych warunkach niż nitrowanie benzenu i prowadzi głównie do izomerów 2-nitrofenolu oraz 4-nitrofenolu.",
            isTrue: true,
            explanation:
              "Prawda — grupa hydroksylowa −OH jest silnie aktywującym podstawnikiem I rodzaju (+M), który zwiększa gęstość elektronową w pierścieniu w pozycjach orto i para.",
          },
          {
            id: "chem-m8-l4-mcq-1",
            type: "mcq",
            question:
              "Jakie produkty organiczne powstaną w dwóch równoległych probówkach, jeśli do obu dodano 2-bromobutan, ale do probówki I dolano rozcieńczony wodny roztwór $\\ce{NaOH}$, a do probówki II alkoholowy roztwór $\\ce{KOH}$ i ogrzano?",
            options: [
              "W obu probówkach powstanie głównie butan-2-ol.",
              "W probówce I powstanie głównie butan-2-ol ($\\text{S}_{\\text{N}}$), a w probówce II głównie but-2-en ($\\text{E}$).",
              "W probówce I powstanie but-1-en, a w probówce II butan-2-ol.",
              "W probówce I powstanie mieszanina but-1-enu i but-2-enu, a w probówce II eter etylowo-sek-butylowy.",
            ],
            correctIndex: 1,
            explanation:
              "Wodne środowisko z rozcieńczoną zasadą sprzyja substytucji nukleofilowej do alkoholu (butan-2-olu), natomiast alkoholowy roztwór KOH na gorąco wymusza eliminację HBr zgodną z regułą Zajcewa do but-2-enu.",
          },
          {
            id: "chem-m8-l4-open-1",
            type: "open-rubric",
            operationalVerb: "Zaproponuj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wychodząc z benzenu, zaproponuj ścieżkę syntezy kwasu 3-nitrobenzoesowego (<em>meta</em>-nitrobenzoesowego) oraz wyjaśnij, dlaczego kolejność odwrotna (najpierw nitrowanie, potem alkilowanie Friedela–Craftsa) nie prowadzi do zamierzonego produktu.",
            modelAnswer:
              "Najpierw przeprowadzamy alkilowanie Friedela–Craftsa benzenu ($\\ce{C6H6 + CH3Cl ->[\\ce{AlCl3}] C6H5CH3 + HCl}$), następnie utleniamy toluen za pomocą $\\ce{KMnO4}$ w środowisku kwasowym do kwasu benzoesowego ($\\ce{C6H5COOH}$), a na końcu nitrujemy kwas benzoesowy mieszaniną nitrującą (stęż. $\\ce{HNO3}$ + stęż. $\\ce{H2SO4}$), uzyskując głównie izomer <em>meta</em> — <strong>kwas 3-nitrobenzoesowy</strong> (grupa $-\\ce{COOH}$ jest podstawnikiem II rodzaju). Kolejność odwrotna nie działa, ponieważ wprowadzona w pierwszym kroku grupa $-\\ce{NO2}$ <strong>silnie dezaktywuje pierścień i uniemożliwia zajście alkilowania Friedela–Craftsa</strong>.",
            rubricChecklist: [
              "wskazano właściwą kolejność prowadzącą do grupy −COOH w pierścieniu przed nitrowaniem (alkilowanie do toluenu, utlenienie do kwasu benzoesowego, a następnie nitrowanie)",
              "wykorzystano fakt, że grupa −COOH kieruje w pozycję meta (dając kwas 3-nitrobenzoesowy)",
              "wyjaśniono, że grupa −NO₂ silnie dezaktywuje pierścień i uniemożliwia reakcję alkilowania Friedela–Craftsa",
            ],
          },
          {
            id: "chem-m8-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz i określ",
            pointsLabel: "0–2 pkt",
            prompt:
              "Napisz równania dwóch różnych reakcji toluenu z bromem: (1) w obecności $\\ce{FeBr3}$ w ciemności oraz (2) pod wpływem światła ($h\\nu$) bez katalizatora. Dla każdej z reakcji określ typ mechanizmu.",
            modelAnswer:
              "(1) Wobec $\\ce{FeBr3}$: <strong>$\\ce{C6H5CH3 + Br2 ->[\\ce{FeBr3}] o/p-BrC6H4CH3 + HBr}$</strong> (powstaje 2-bromotoluen i 4-bromotoluen) — mechanizm <strong>substytucji elektrofilowej ($\\text{S}_{\\text{E}}$)</strong>. (2) Pod wpływem światła: <strong>$\\ce{C6H5CH3 + Br2 ->[h\\nu] C6H5CH2Br + HBr}$</strong> (powstaje bromek benzylu) — mechanizm <strong>substytucji rodnikowej ($\\text{S}_{\\text{R}}$)</strong>.",
            rubricChecklist: [
              "zapisano poprawne równanie bromowania w pierścieniu (pozycje orto/para) z FeBr₃ i wskazano mechanizm SE",
              "zapisano poprawne równanie bromowania w grupie metylowej (C₆H₅CH₂Br) pod wpływem światła i wskazano mechanizm SR",
              "uwzględniono produkt uboczny HBr w obu równaniach",
            ],
          },
          {
            id: "chem-m8-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, dlaczego tert-butylobenzen ($\\ce{C6H5-C(CH3)3}$) w przeciwieństwie do toluenu i izopropylobenzenu nie utlenia się do kwasu benzoesowego pod wpływem gorącego zakwaszonego roztworu $\\ce{KMnO4}$.",
            modelAnswer:
              "Utlenienie łańcucha bocznego alkilobenzenu do kwasu benzoesowego wymaga obecności <strong>co najmniej jednego atomu wodoru przy węglu benzylowym</strong> (atomie węgla bezpośrednio związanym z pierścieniem). W tert-butylobenzenie węgiel benzylowy jest <strong>IV-rzędowy (nie posiada ani jednego atomu H)</strong>, dlatego jest odporny na działanie $\\ce{KMnO4}$ w tych warunkach.",
            rubricChecklist: [
              "wskazano konieczność obecności co najmniej jednego atomu wodoru przy węglu benzylowym",
              "stwierdzono brak atomu H przy węglu benzylowym w grupie tert-butylowej",
              "powiązano tę budowę z brakiem utleniania do kwasu benzoesowego",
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
