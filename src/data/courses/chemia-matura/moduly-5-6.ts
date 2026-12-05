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

export const CHEM_MODULY_5_6: SportNotesModule[] = [
  {
    id: "chem-mod-5",
    title: "Moduł 5: Roztwory, pH, Hydroliza, Bufory i Kso",
    isFreePreview: false,
    lessons: [
      makeChemLesson({
        id: "chem-m5-l1",
        title:
          "Stężenia Cp i Cm, przeliczanie stężeń, mieszanie roztworów, krzywe rozpuszczalności i hydraty",
        estimatedMinutes: 16,
        examWeightLabel: "Pewniak CKE • 3–5 pkt obliczeniowych",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-7-roztwory-rozpuszczalnosc-stezenia-i-mieszanie-roztworow",
        relatedChapter: {
          label:
            "Roztwory właściwe, stężenia Cp ↔ Cm i krystalizacja (Chemia 2)",
          href: "/theory/chemia/chem2-czesc-7-roztwory-rozpuszczalnosc-stezenia-i-mieszanie-roztworow",
        },
        summary:
          "Bezbłędne przeliczanie stężeń Cp i Cm przez próbkę 1 dm³ roztworu, bilans masy przy mieszaniu, odczyt krzywych rozpuszczalności oraz rozliczanie wody krystalizacyjnej hydratów.",
        coreExplanation: [
          "Przeliczanie <strong>stężenia procentowego ($C_p$)</strong> na <strong>molowe ($C_m$)</strong> i odwrotnie najbezpieczniej wykonywać na próbce $V = 1\\text{ dm}^3 = 1000\\text{ cm}^3$ roztworu, której masa wynosi $m_r = 1000 \\cdot d_{\\text{g/cm}^3}$. Przykładowo dla 98-procentowego kwasu siarkowego(VI) o gęstości $d = 1{,}84\\text{ g/cm}^3$ ($M = 98\\text{ g/mol}$) masa $1\\text{ dm}^3$ wynosi $1840\\text{ g}$, masa czystego $\\ce{H2SO4}$ to $0{,}98 \\cdot 1840 = 1803{,}2\\text{ g}$, co daje $C_m = 18{,}4\\text{ mol/dm}^3$ (równoważnie ze wzoru $C_m = \\frac{C_p \\cdot d \\cdot 10}{M_{\\text{mol}}}$).",
          "Przy <strong>mieszaniu roztworów</strong>, rozcieńczaniu wodą ($C_p = 0\\%$) oraz zatężaniu przez dodanie czystej substancji ($C_p = 100\\%$) albo odparowanie wody obowiązuje bezwzględna zasada zachowania masy substancji rozpuszczonej: $m_{s1} + m_{s2} = m_{sk}$. Jeśli zadanie operuje stężeniami molowymi różnych cieczy (np. etanol + woda), nie wolno zakładać addytywności objętości ze względu na kontrakcję — najpierw wyznacz masy przez gęstości, a dopiero z masy całkowitej i końcowej gęstości $d_k$ oblicz $V_k$.",
          "$$[Przeliczanie stężeń, mieszanie i rozpuszczalność | d w g/cm³]C_m = \\frac{C_p \\cdot d \\cdot 10}{M_{\\text{mol}}}, \\qquad C_1 m_{r1} + C_2 m_{r2} = C_k (m_{r1} + m_{r2}), \\qquad C_{p,\\text{nas}} = \\frac{R}{100 + R} \\cdot 100\\%$$",
          "<strong>Krzywe rozpuszczalności ($R$)</strong> podają maksymalną masę substancji bezwodnej w $100\\text{ g}$ czystego rozpuszczalnika w zadanej temperaturze. Gdy rozpuszczamy <strong>hydrat</strong> (np. $\\ce{CuSO4 * 5H2O}$), do masy substancji rozpuszczonej $m_s$ zaliczamy wyłącznie masę soli bezwodnej ($n \\cdot M_{\\text{CuSO}_4}$), podczas gdy woda krystalizacyjna powiększa masę rozpuszczalnika; z kolei przy oziębianiu roztworu nasyconego i wytrącaniu kryształów hydratu ubywa zarówno soli bezwodnej, jak i wody z roztworu macierzystego.",
        ],
        keyTakeaways: [
          "Przyjmuj próbkę 1 dm³ = 1000 cm³ roztworu (m_r = 1000 · d [g/cm³]), aby nigdy nie pomylić współczynnika 10 w przeliczaniu Cp ↔ Cm.",
          "Wartość rozpuszczalności R dotyczy zawsze 100 g wody, dlatego stężenie procentowe roztworu nasyconego wynosi R / (100 + R) · 100%.",
          "Dla hydratów typu CuSO₄·5H₂O przy rozpuszczaniu woda krystalizacyjna przechodzi do rozpuszczalnika, a przy krystalizacji hydratu wchodzi w skład masy osadu.",
          "Objętości roztworów o różnych stężeniach nie są addytywne — bilansuj zawsze masy roztworów oraz mole lub masy substancji.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Po rozpuszczeniu 25 g CuSO₄·5H₂O w 75 g wody stężenie procentowe roztworu wynosi Cp = 25 / 100 · 100% = 25%.",
            correctAnswer:
              "W 25 g hydratu CuSO₄·5H₂O (M = 250 g/mol) znajduje się tylko 16 g bezwodnego CuSO₄ (M = 160 g/mol) oraz 9 g wody krystalizacyjnej, więc Cp = 16 / 100 · 100% = 16%.",
            examinerReason:
              "Klucz CKE wymaga wyrażenia stężenia procentowego soli na substancję bezwodną (chyba że treść wprost pyta o stężenie w przeliczeniu na hydrat).",
          },
          {
            wrongAnswer:
              "Po ochłodzeniu gorącego roztworu nasyconego masę wykrystalizowanego osadu odejmujemy wyłącznie od masy substancji rozpuszczonej, zostawiając początkową masę wody i roztworu.",
            correctAnswer:
              "Wytrącenie osadu (szczególnie hydratu!) zmniejsza masę całego roztworu m_r, a w przypadku krystalohydratu obniża także masę wody obecnej w roztworze nasyconym.",
            examinerReason:
              "Pominięcie ubytku masy roztworu lub wody krystalizacyjnej w mianowniku proporcji rozpuszczalności daje błędny wynik końcowy (0 pkt za etap obliczeniowy).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m5-l1-tf",
            type: "tf",
            statement:
              "Podczas mieszania stężonego roztworu kwasu siarkowego(VI) lub etanolu z wodą objętość końcowa roztworu może różnić się od sumy objętości składników z powodu kontrakcji objętości.",
            isTrue: true,
            explanation:
              "Prawda — silne oddziaływania międzycząsteczkowe i hydratacja jonów powodują kontrakcję objętości, dlatego bilans prowadzimy zawsze na masach i molach, a końcową objętość wyznaczamy z gęstości końcowej.",
          },
          {
            id: "chem-m5-l1-mcq",
            type: "mcq",
            question:
              "W 75,0 g wody rozpuszczono całkowicie 25,0 g pięciowodnego siarczanu(VI) miedzi(II) CuSO₄·5H₂O (M = 250 g/mol; M(CuSO₄) = 160 g/mol). Jakie jest stężenie procentowe CuSO₄ w otrzymanym roztworze?",
            options: ["16,0%", "25,0%", "21,3%", "33,3%"],
            correctIndex: 0,
            explanation:
              "25,0 g hydratu to 0,10 mola CuSO₄·5H₂O, co odpowiada 0,10 · 160 = 16,0 g czystego CuSO₄. Całkowita masa roztworu wynosi 25,0 + 75,0 = 100,0 g, zatem Cp = (16,0 / 100,0) · 100% = 16,0%.",
          },
          {
            id: "chem-m5-l1-open",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Rozpuszczalność azotanu(V) potasu KNO₃ w temperaturze 50 °C wynosi 80 g, a w temperaturze 20 °C spada do 32 g na 100 g wody. Oblicz masę osadu KNO₃, który wykrystalizuje po oziębieniu 360 g roztworu nasyconego z 50 °C do 20 °C.",
            modelAnswer:
              "W 50 °C na 100 g wody przypada 80 g KNO₃, co tworzy 180 g roztworu nasyconego. W 360 g tego roztworu znajduje się więc 160 g KNO₃ i 200 g wody. W 20 °C w 200 g wody może rozpuścić się maksymalnie 2 · 32 g = 64 g KNO₃. Po oziębieniu wykrystalizuje 160 g − 64 g = 96 g KNO₃.",
            rubricChecklist: [
              "wyznaczono masy KNO₃ (160 g) i wody (200 g) w 360 g roztworu nasyconego w 50 °C",
              "obliczono maksymalną masę KNO₃ rozpuszczalną w 200 g wody w 20 °C (64 g)",
              "obliczono prawidłową masę wykrystalizowanego osadu (96 g)",
            ],
          },
        ],
        audioSummaryScript:
          "Przy przeliczaniu stężeń procentowego i molowego najbezpieczniej założyć próbkę jednego decymetra sześciennego roztworu, którego masa w gramach równa się tysiąc razy gęstość w gramach na centymetr sześcienny. Mieszając roztwory, zawsze sumuj masy i mole substancji, nigdy objętości, ponieważ często występuje kontrakcja objętości. Krzywe rozpuszczalności podają gramy substancji bezwodnej na sto gramów czystej wody. Pamiętaj też o pułapce hydratów: rozpuszczając uwodnioną sól, do masy substancji liczysz wyłącznie sól bezwodną, woda krystalizacyjna przechodzi do rozpuszczalnika, a podczas krystalizacji po ochłodzeniu ubywa również wody z roztworu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2022 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2022-maj-f2015",
            taskHint:
              "Zadania obliczeniowe na stężenia roztworów, gęstość i hydraty",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2019 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2019-maj-f2015",
            taskHint:
              "Zadanie z krzywą rozpuszczalności i bilansem krystalizacji po ochłodzeniu",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m5-l2",
        title:
          "Teorie kwasów i zasad (Arrheniusa, Brønsteda-Lowry'ego, Lewisa), dysocjacja stopniowa i prawo Ostwalda (α, Ka, Kb)",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 2–4 pkt z równowag kwas–zasada",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-1-roztwory-wodne-ph-hydroliza-i-bufory",
        relatedChapter: {
          label:
            "Teorie kwasów i zasad, prawo Ostwalda i bufory (Chemia 2)",
          href: "/theory/chemia/chem2-czesc-1-roztwory-wodne-ph-hydroliza-i-bufory",
        },
        summary:
          "Porównanie definicji Arrheniusa, Brønsteda–Lowry'ego i Lewisa, sprzężone pary kwas–zasada, stopniowa dysocjacja kwasów wieloprotonowych oraz ilościowe prawo rozcieńczeń Ostwalda.",
        coreExplanation: [
          "Klasyfikacja kwasowo-zasadowa obejmuje trzy komplementarne teorie. <strong>Teoria Arrheniusa</strong> ogranicza się do roztworów wodnych (kwas dostarcza $\\ce{H+}$, zasada $\\ce{OH-}$). <strong>Teoria Brønsteda–Lowry'ego</strong> definiuje kwas jako donora protonu $\\ce{H+}$, a zasadę jako akceptora protonu, dzięki czemu tłumaczy zasadowość amoniaku ($\\ce{NH3 + H2O <=> NH4+ + OH-}$) oraz amfiprotyczność jonów takich jak $\\ce{HCO3-}$ czy $\\ce{H2PO4-}$. Najszersza <strong>teoria Lewisa</strong> opisuje reakcje bez udziału protonów: <strong>kwas Lewisa</strong> ma pusty orbital i przyjmuje parę elektronową ($\\ce{BF3}$, $\\ce{AlCl3}$, $\\ce{Fe^3+}$, $\\ce{Cu^2+}$), a <strong>zasada Lewisa</strong> jest donorem wolnej pary elektronowej ($\\ce{NH3}$, $\\ce{H2O}$, $\\ce{Cl-}$).",
          "W każdej reakcji protolizy Brønsteda uczestniczą dwie <strong>sprzężone pary kwas–zasada</strong> różniące się dokładnie jednym protonem $\\ce{H+}$ (np. $\\ce{CH3COOH / CH3COO-}$ oraz $\\ce{H3O+ / H2O}$). Dla każdej sprzężonej pary w roztworze wodnym w $25\\,^\\circ\\text{C}$ zachodzi ścisła zależność $K_a \\cdot K_b = K_w = 10^{-14}$: im mocniejszy jest kwas, tym słabsza jest sprzężona z nim zasada, a równowaga protolizy zawsze przesuwa się w kierunku tworzenia słabszego kwasu i słabszej zasady.",
          "$$[Prawo rozcieńczeń Ostwalda i dysocjacja stopniowa | α ≤ 5% ⇒ c₀/K ≥ 400]K_a = \\frac{\\alpha^2 \\cdot c_0}{1 - \\alpha}, \\qquad K_{a1}(\\ce{H3PO4}) \\gg K_{a2}(\\ce{H2PO4-}) \\gg K_{a3}(\\ce{HPO4^2-})$$",
          "Kwasy wieloprotonowe dysocjują <strong>stopniowo</strong>, a wartości kolejnych stałych maleją o kilka rzędów wielkości, ponieważ oderwanie kolejnego kationu $\\ce{H+}$ z coraz bardziej ujemnie naładowanego anionu wymaga większego nakładu energii. Z <strong>prawa rozcieńczeń Ostwalda</strong> wynika natomiast, że rozcieńczanie słabego elektrolitu w stałej temperaturze powoduje <strong>wzrost stopnia dysocjacji $\\alpha$</strong> (spadek częstości zderzeń rekombinacyjnych jonów), lecz nigdy nie zmienia stałej dysocjacji $K_a$ ani $K_b$, która zależy wyłącznie od temperatury.",
        ],
        keyTakeaways: [
          "Sprzężona para Brønsteda (np. H₂PO₄⁻ / HPO₄²⁻) różni się dokładnie jednym protonem H⁺; iloczyn Ka · Kb = Kw = 10⁻¹⁴ (25 °C).",
          "Kwas Lewisa to akceptor pary elektronowej z luką oktetową (BF₃, AlCl₃, kationy bloku d), a zasada Lewisa to donor wolnej pary (NH₃, H₂O, OH⁻).",
          "Dla kwasów wieloprotonowych Ka1 ≫ Ka2 ≫ Ka3; w obliczeniach pH roztworu samego H₃PO₄ lub H₂CO₃ decyduje praktycznie pierwszy etap dysocjacji.",
          "Rozcieńczanie słabego kwasu zwiększa stopień dysocjacji α, ale wartość stałej Ka pozostaje niezmienna w stałej temperaturze.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Rozcieńczenie wodnego roztworu kwasu octowego powoduje wzrost stopnia dysocjacji α oraz wzrost stałej dysocjacji Ka.",
            correctAnswer:
              "Rozcieńczenie roztworu zwiększa stopień dysocjacji α (zgodnie z prawem Ostwalda), natomiast stała dysocjacji Ka w stałej temperaturze pozostaje stała.",
            examinerReason:
              "Stałe równowagi (Ka, Kb, Kc, Kw) są funkcjami wyłącznie temperatury — zmiana stężenia początkowego c₀ nie wpływa na wartość Ka.",
          },
          {
            wrongAnswer:
              "Tlenek węgla(IV) CO₂ i chlorek glinu AlCl₃ nie mogą pełnić roli kwasów, ponieważ ich cząsteczki nie zawierają atomów wodoru.",
            correctAnswer:
              "Według teorii Lewisa AlCl₃ i CO₂ są kwasami (akceptorami par elektronowych), mimo że nie są donorami protonów w sensie Brønsteda ani Arrheniusa.",
            examinerReason:
              "Zadania maturalne często sprawdzają rozróżnienie definicji Lewisa (para elektronowa) od definicji protonowych (Arrhenius, Brønsted–Lowry).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m5-l2-tf",
            type: "tf",
            statement:
              "W stałej temperaturze 25 °C dziesięciokrotne rozcieńczenie wodnego roztworu kwasu octowego powoduje zarówno wzrost stopnia dysocjacji α, jak i wzrost wartości stałej dysocjacji Ka.",
            isTrue: false,
            explanation:
              "Fałsz — przy rozcieńczaniu rośnie wyłącznie stopień dysocjacji α (oraz maleje stężenie jonów H₃O⁺), natomiast stała dysocjacji Ka nie ulega zmianie, bo zależy tylko od temperatury.",
          },
          {
            id: "chem-m5-l2-mcq",
            type: "mcq",
            question:
              "W równaniu reakcji H₂PO₄⁻(aq) + H₂O(l) ⇌ HPO₄²⁻(aq) + H₃O⁺(aq) wskaż zasadę Brønsteda sprzężoną z kwasem H₂PO₄⁻:",
            options: ["HPO₄²⁻", "H₃PO₄", "PO₄³⁻", "H₃O⁺"],
            correctIndex: 0,
            explanation:
              "Po oddaniu jednego protonu H⁺ kwas H₂PO₄⁻ przekształca się w sprzężoną z nim zasadę HPO₄²⁻. Jon H₃O⁺ tworzy natomiast sprzężoną parę z cząsteczką H₂O.",
          },
          {
            id: "chem-m5-l2-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij na podstawie teorii Lewisa mechanizm powstawania adduktu H₃N·BF₃ z gazowego amoniaku i fluorku boru oraz wskaż w tej reakcji kwas i zasadę Lewisa.",
            modelAnswer:
              "Atom boru w cząsteczce BF₃ ma niepełny oktet (pusty orbital walencyjny 2p) i pełni rolę kwasu Lewisa (akceptora pary elektronowej), natomiast atom azotu w cząsteczce NH₃ dysponuje wolną parą elektronową i jest zasadą Lewisa (donorem pary), tworząc z borem wiązanie koordynacyjne.",
            rubricChecklist: [
              "wskazano BF₃ jako kwas Lewisa (akceptor pary elektronowej / pusty orbital atomu boru)",
              "wskazano NH₃ jako zasadę Lewisa (donor wolnej pary elektronowej atomu azotu)",
              "powiązano oddziaływanie z utworzeniem wiązania koordynacyjnego między N a B",
            ],
          },
        ],
        audioSummaryScript:
          "Kwas i zasada mają trzy definicje o rosnącym zakresie. Arrhenius opisuje tylko wodne jony wodorowe i wodorotlenkowe. Brønsted mówi o przekazywaniu protonu, co wprowadza sprzężone pary kwas–zasada oraz jony amfiprotyczne zdolne i oddać, i przyjąć proton. Lewis sięga jeszcze szerzej: jego kwas przyjmuje parę elektronową na pusty orbital, a zasada tej pary dostarcza. Zapamiętaj dwie pułapki CKE: kwasy wieloprotonowe dysocjują stopniowo ze spadającymi stałymi, a rozcieńczanie słabego elektrolitu zwiększa stopień dysocjacji alfa, nie zmieniając samej stałej dysocjacji zależnej tylko od temperatury.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Zadania z teorii Brønsteda–Lowry'ego oraz prawa rozcieńczeń Ostwalda",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2021 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2021-maj-f2015",
            taskHint:
              "Przeliczanie stopnia dysocjacji α i stałej Ka dla słabych kwasów",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m5-l3",
        title:
          "Iloczyn jonowy wody (Kw), skala pH oraz obliczenia pH mocnych i słabych elektrolitów",
        estimatedMinutes: 18,
        examWeightLabel: "Pewniak CKE • 3–5 pkt w każdym arkuszu",
        isFreePreview: false,
        figureId: "fig-chem-miareczkowanie-bufory",
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-8-miareczkowanie-alkacymetryczne-wskazniki-ph-i-krzywe-zobojetniania",
        relatedChapter: {
          label:
            "Skala pH, wskaźniki i miareczkowanie alkacymetryczne (Chemia 2)",
          href: "/theory/chemia/chem2-czesc-8-miareczkowanie-alkacymetryczne-wskazniki-ph-i-krzywe-zobojetniania",
        },
        summary:
          "Termodynamika autoprotolizy wody (zmiana Kw z temperaturą), obliczenia pH mocnych kwasów i zasad wielowodorotlenowych oraz kontrola warunku uproszczenia c₀/K ≥ 400 dla słabych elektrolitów.",
        coreExplanation: [
          "Autoprotoliza wody $\\ce{2 H2O(l) <=> H3O+(aq) + OH-(aq)}$ jest procesem endotermicznym ($\\Delta H > 0$), dlatego <strong>iloczyn jonowy wody $K_w = [\\ce{H3O+}][\\ce{OH-}]$</strong> rośnie wraz ze wzrostem temperatury. W $25\\,^\\circ\\text{C}$ wynosi $K_w = 1{,}0 \\cdot 10^{-14}$ ($\\text{pH} + \\text{pOH} = 14$, punkt obojętny $\\text{pH} = 7$), lecz w wyższej temperaturze (np. $50\\,^\\circ\\text{C}$, gdzie $K_w \\approx 5{,}5 \\cdot 10^{-14}$) odczyn obojętny ($[\\ce{H3O+}] = [\\ce{OH-}]$) odpowiada $\\text{pH} < 7$!",
          "Dla <strong>mocnych kwasów</strong> jednoprotonowych ($\\ce{HCl}$, $\\ce{HNO3}$, $\\ce{HBr}$, $\\ce{HClO4}$) przy umiarkowanych stężeniach zachodzi $[\\ce{H3O+}] = c_k$ oraz $\\text{pH} = -\\log[\\ce{H3O+}]$. W przypadku mocnych wodorotlenków metali grupy 2. ($\\ce{Ba(OH)2}$, $\\ce{Ca(OH)2}$) należy uwzględnić stechiometrię dysocjacji: $[\\ce{OH-}] = 2 \\cdot c_z$. Z kolei przy skrajnym rozcieńczeniu mocnego kwasu ($c_k \\le 10^{-6}\\text{ mol/dm}^3$) nie wolno pomijać jonów z autoprotolizy wody ($10^{-7}\\text{ mol/dm}^3$) — rozcieńczony kwas nigdy nie uzyska $\\text{pH} > 7$.",
          "$$[Obliczanie pH słabych elektrolitów | warunek przybliżenia c₀/K ≥ 400]K_a = \\frac{[\\ce{H3O+}]^2}{c_0 - [\\ce{H3O+}]} \\quad \\xrightarrow{c_0 / K_a \\ge 400} \\quad [\\ce{H3O+}] \\approx \\sqrt{K_a \\cdot c_0}, \\qquad [\\ce{OH-}] = \\frac{K_w}{[\\ce{H3O+}]}$$",
          "W zadaniach na <strong>pH słabego kwasu lub zasady</strong> pierwszym krokiem ocenianym w kluczu CKE jest sprawdzenie warunku $\\alpha \\le 5\\%$ (równoważnie $c_0 / K \\ge 400$). Jeśli warunek nie jest spełniony (np. dla $0{,}02\\text{ mol/dm}^3$ $\\ce{HF}$ o $K_a = 6{,}8 \\cdot 10^{-4}$ iloraz $c_0 / K_a \\approx 29{,}4 < 400$), konieczne jest rozwiązanie pełnego równania kwadratowego $[\\ce{H3O+}]^2 + K_a[\\ce{H3O+}] - K_a c_0 = 0$. Pamiętaj też o regule rozcieńczania: 10-krotne rozcieńczenie mocnego kwasu zwiększa pH o 1, a dla słabego kwasu ($c_0/K_a \\ge 400$) pH rośnie o 1 dopiero po 100-krotnym rozcieńczeniu.",
        ],
        keyTakeaways: [
          "W temperaturze innej niż 25 °C wartość Kw się zmienia, więc roztwór obojętny ([H₃O⁺] = [OH⁻]) nie ma już pH = 7.",
          "Dla Ba(OH)₂ stężenie jonów wodorotlenowych wynosi 2 · c₀, więc pOH = −log(2 · c₀), a pH = 14 − pOH (w 25 °C).",
          "Przed użyciem wzoru [H₃O⁺] = √(Ka · c₀) zawsze oblicz i zapisz iloraz c₀ / Ka ≥ 400; poniżej 400 rozwiąż równanie kwadratowe.",
          "Aby podnieść pH słabego kwasu o 1 jednostkę (w zakresie prawa uproszczonego), musisz rozcieńczyć roztwór aż 100-krotnie.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Wodny roztwór HCl o stężeniu 10⁻⁸ mol/dm³ ma pH = −log(10⁻⁸) = 8, czyli odczyn zasadowy.",
            correctAnswer:
              "Przy stężeniu HCl wynoszącym 10⁻⁸ mol/dm³ wkład jonów H₃O⁺ z autoprotolizy wody (~10⁻⁷ mol/dm³) dominuje, więc [H₃O⁺] ≈ 1,05 · 10⁻⁷ mol/dm³, a pH ≈ 6,98 (lekko kwasowe).",
            examinerReason:
              "Rozcieńczanie kwasu wodą może zbliżyć pH do 7, ale nigdy nie przekroczy granicy odczynu obojętnego w 25 °C.",
          },
          {
            wrongAnswer:
              "Dla 0,02 mol/dm³ kwasu HF (Ka = 6,8·10⁻⁴) można od razu policzyć [H₃O⁺] = √(Ka · c₀) = 3,69·10⁻³ mol/dm³.",
            correctAnswer:
              "Stosunek c₀ / Ka ≈ 29,4 < 400 (α ≈ 17% > 5%), więc należy rozwiązać pełne równanie kwadratowe x² + Ka·x − Ka·c₀ = 0, co daje [H₃O⁺] ≈ 3,36·10⁻³ mol/dm³ (pH ≈ 2,47).",
            examinerReason:
              "Brak weryfikacji warunku stosowalności wzoru uproszczonego powoduje błąd rachunkowy wykraczający poza widełki tolerancji klucza CKE.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m5-l3-tf",
            type: "tf",
            statement:
              "Wodny roztwór kwasu solnego HCl o stężeniu 10⁻⁸ mol/dm³ w temperaturze 25 °C ma wartość pH równą 8,0.",
            isTrue: false,
            explanation:
              "Fałsz — przy tak niskim stężeniu kwasu należy uwzględnić autodysocjację wody (10⁻⁷ mol/dm³), przez co łączne [H₃O⁺] jest nieco większe od 10⁻⁷ mol/dm³, a pH wynosi około 6,98.",
          },
          {
            id: "chem-m5-l3-mcq",
            type: "mcq",
            question:
              "Jakie jest pH wodnego roztworu wodorotlenku baru Ba(OH)₂ o stężeniu 0,005 mol/dm³ w temperaturze 25 °C (przy założeniu całkowitej dysocjacji)?",
            options: ["12,0", "11,7", "2,0", "11,3"],
            correctIndex: 0,
            explanation:
              "Z 1 mola Ba(OH)₂ powstają 2 mole jonów OH⁻, więc [OH⁻] = 2 · 0,005 = 0,010 = 10⁻² mol/dm³. Stąd pOH = 2,0, a pH = 14 − 2,0 = 12,0.",
          },
          {
            id: "chem-m5-l3-open",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Oblicz pH wodnego roztworu kwasu fluorowodorowego HF (Ka = 6,8 · 10⁻⁴) o stężeniu c₀ = 0,020 mol/dm³ w temperaturze 25 °C. Uzasadnij wybór zastosowanej metody obliczeniowej.",
            modelAnswer:
              "Sprawdzenie warunku przybliżenia: c₀ / Ka = 0,020 / (6,8 · 10⁻⁴) ≈ 29,4 < 400, więc nie można stosować wzoru uproszczonego i należy rozwiązać równanie kwadratowe. Z równania x² + 6,8·10⁻⁴·x − 1,36·10⁻⁵ = 0 otrzymujemy Δ ≈ 5,486·10⁻⁵, √Δ ≈ 7,407·10⁻³ oraz x = [H₃O⁺] ≈ 3,36·10⁻³ mol/dm³. Stąd pH = −log(3,36·10⁻³) ≈ 2,47.",
            rubricChecklist: [
              "sprawdzono warunek c₀ / Ka < 400 i wykluczono wzór uproszczony",
              "zapisano i rozwiązano pełne równanie kwadratowe dla równowagi dysocjacji HF",
              "obliczono [H₃O⁺] ≈ 3,36·10⁻³ mol/dm³ oraz pH ≈ 2,47",
            ],
          },
        ],
        audioSummaryScript:
          "Autoprotoliza wody jest procesem endotermicznym, więc iloczyn jonowy wody rośnie z temperaturą, a skala pH równa siedem oznacza odczyn obojętny tylko w dwudziestu pięciu stopniach Celsjusza. Licząc pH mocnych zasad dwuwodorotlenowych, takich jak wodorotlenek baru, zawsze mnóż stężenie zasady przez dwa. Przy słabych kwasach i zasadach najpierw sprawdź, czy stężenie początkowe podzielone przez stałą dysocjacji wynosi co najmniej czterysta. Jeśli wynik jest mniejszy, nie wolno używać pierwiastka i musisz rozwiązać pełne równanie kwadratowe. Pamiętaj też, że skrajnie rozcieńczony kwas ma pH zawsze poniżej siedmiu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Obliczanie pH słabego elektrolitu z równania kwadratowego bez uproszczeń",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2020 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2020-maj-f2015",
            taskHint:
              "Wpływ rozcieńczania na pH roztworów mocnych i słabych kwasów",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m5-l4",
        title:
          "Hydroliza soli, bufory (Henderson-Hasselbalch), miareczkowanie alkacymetryczne i iloczyn rozpuszczalności (Kso)",
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 4–6 pkt (Formuła 2023)",
        isFreePreview: false,
        figureId: "fig-chem-iloczyn-rozpuszczalnosci-kso",
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-2-iloczyn-rozpuszczalnosci-kso-i-reakcje-straceniowe",
        relatedChapter: {
          label:
            "Iloczyn rozpuszczalności (Kso) i reakcje strąceniowe (Chemia 2)",
          href: "/theory/chemia/chem2-czesc-2-iloczyn-rozpuszczalnosci-kso-i-reakcje-straceniowe",
        },
        summary:
          "Jonowe równania hydrolizy soli, obliczanie pH buforów z równania Hendersona–Hasselbalcha, dobór wskaźników miareczkowania oraz iloczyn rozpuszczalności Kso i efekt wspólnego jonu.",
        coreExplanation: [
          "W <strong>hydrolizie soli</strong> z wodą reagują wyłącznie jony pochodzące od słabych elektrolitów (zapis jonowy skrócony bez jonów widmowych $\\ce{Na+}$, $\\ce{K+}$, $\\ce{Cl-}$, $\\ce{NO3-}$!). Sole mocnych zasad i słabych kwasów (np. $\\ce{CH3COONa}$, $\\ce{Na2CO3}$) dają <strong>odczyn zasadowy</strong> ($\\ce{CH3COO- + H2O <=> CH3COOH + OH-}$), sole mocnych kwasów i słabych zasad ($\\ce{NH4Cl}$, $\\ce{AlCl3}$, $\\ce{Fe(NO3)3}$) dają <strong>odczyn kwasowy</strong> ($\\ce{[Al(H2O)6]^3+ + H2O <=> [Al(OH)(H2O)5]^2+ + H3O+}$), a sole mocnych kwasów i mocnych zasad ($\\ce{NaCl}$, $\\ce{KNO3}$) nie hydrolizują ($\\text{pH} = 7$ w $25\\,^\\circ\\text{C}$).",
          "<strong>Roztwór buforowy</strong> (sprzężona para słaby kwas/słaba zasada i jej sól, np. $\\ce{CH3COOH / CH3COONa}$ albo $\\ce{NH3 * H2O / NH4Cl}$) utrzymuje niemal stałe pH po dodaniu małych porcji mocnego kwasu lub zasady oraz po umiarkowanym rozcieńczeniu. Wartość pH wyznaczamy z równania Hendersona–Hasselbalcha, a w <strong>miareczkowaniu alkacymetrycznym</strong> dobieramy wskaźnik do odczynu soli powstającej w punkcie równoważnikowym (PR): przy $\\ce{CH3COOH + NaOH}$ w PR jest zasadowo ($\\text{pH} > 7$ → fenoloftaleina), a przy $\\ce{NH3 * H2O + HCl}$ kwasowo ($\\text{pH} < 7$ → oranż metylowy). W połowie miareczkowania słabego kwasu ($V = \\frac{1}{2}V_{\\text{PR}}$) zachodzi $\\text{pH} = \\text{p}K_a$.",
          "$$[Bufor Hendersona–Hasselbalcha oraz iloczyn rozpuszczalności Kso | Formuła 2023]\\text{pH} = \\text{p}K_a + \\log\\frac{[\\ce{A-}]}{[\\ce{HA}]}, \\qquad K_{\\text{so}}(\\ce{M_aX_b}) = [\\ce{M^{b+}}]^a [\\ce{X^{a-}}]^b = a^a b^b S^{a+b}$$",
          "W nowej podstawie programowej (Formuła 2023) kluczowy jest <strong>iloczyn rozpuszczalności $K_{\\text{so}}$</strong>, zależny wyłącznie od temperatury. Zależność od rozpuszczalności molowej $S$ [mol/dm³] w czystej wodzie zależy od typu stechiometrycznego: dla $\\ce{AB}$ ($\\ce{AgCl}$) $K_{\\text{so}} = S^2$, dla $\\ce{AB2}$ lub $\\ce{A2B}$ ($\\ce{PbI2}$, $\\ce{Ag2CrO4}$) $K_{\\text{so}} = 4S^3$, a dla $\\ce{AB3}$ ($\\ce{Al(OH)3}$) $K_{\\text{so}} = 27S^4$. Oceniając, czy po zmieszaniu dwóch roztworów wytrąci się osad, zawsze najpierw przelicz stężenia jonów w <strong>całkowitej objętości $V_1 + V_2$</strong>, a dopiero potem porównaj iloczyn stężeń jonów $I_j$ z $K_{\\text{so}}$ (osad powstaje dla $I_j > K_{\\text{so}}$). Dodatek wspólnego jonu (np. $\\ce{NaCl}$ do nasyconego $\\ce{AgCl}$) cofa dysocjację i obniża rozpuszczalność soli.",
        ],
        keyTakeaways: [
          "W równaniu hydrolizy soli zapisuj wyłącznie jony od słabych elektrolitów i strzałkę równowagi ⇌.",
          "Bufor ma maksymalną pojemność buforową przy równomolowym składzie ([A⁻] = [HA]), gdzie pH = pKa.",
          "Nie porównuj rozpuszczalności soli różnych typów stechiometrycznych bezpośrednio po Kso — zawsze wyznacz rozpuszczalność molową S.",
          "Przed sprawdzeniem warunku strącenia osadu (Ij > Kso) przelicz stężenia obu jonów na całkowitą objętość mieszaniny V₁ + V₂.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Ponieważ Kso(Ag₂CrO₄) = 1,1·10⁻¹² jest mniejsze niż Kso(AgCl) = 1,8·10⁻¹⁰, chromian(VI) srebra ma mniejszą rozpuszczalność molową niż chlorek srebra.",
            correctAnswer:
              "Dla AgCl (typ AB) S = √(1,8·10⁻¹⁰) ≈ 1,34·10⁻⁵ mol/dm³, a dla Ag₂CrO₄ (typ A₂B) S = ∛(1,1·10⁻¹² / 4) ≈ 6,5·10⁻⁵ mol/dm³ — zatem Ag₂CrO₄ rozpuszcza się lepiej!",
            examinerReason:
              "Bezpośrednie porównywanie Kso bez wyliczenia rozpuszczalności molowej S jest poprawne wyłącznie dla soli tego samego typu stechiometrycznego.",
          },
          {
            wrongAnswer:
              "Po zmieszaniu równych objętości roztworów AgNO₃ (2·10⁻⁵ mol/dm³) i NaCl (2·10⁻⁵ mol/dm³) iloczyn Ij wynosi 4·10⁻¹⁰ > Kso(AgCl), więc wytrąci się osad.",
            correctAnswer:
              "Podwojenie objętości po zmieszaniu zmniejsza dwukrotnie stężenia obu jonów (do 1·10⁻⁵ mol/dm³), więc Ij = 1·10⁻¹⁰ < Kso = 1,8·10⁻¹⁰ i osad AgCl nie powstanie.",
            examinerReason:
              "Nieuwzględnienie wzajemnego rozcieńczenia roztworów przed policzeniem iloczynu jonowego Ij to najczęstszy błąd rachunkowy w zadaniach z Kso.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m5-l4-tf",
            type: "tf",
            statement:
              "Porównując sole trudno rozpuszczalne o różnych typach stechiometrycznych (np. AgCl typu AB oraz Ag₂CrO₄ typu A₂B), sól o większej wartości Kso zawsze wykazuje większą rozpuszczalność molową S w czystej wodzie.",
            isTrue: false,
            explanation:
              "Fałsz — wykładniki w wyrażeniu na Kso są różne (S² vs 4S³), dlatego o rozpuszczalności molowej decyduje dopiero wyliczona wartość S.",
          },
          {
            id: "chem-m5-l4-mcq",
            type: "mcq",
            question:
              "Podczas miareczkowania wodnego roztworu amoniaku NH₃·H₂O mianowanym roztworem HCl w punkcie równoważnikowym powstaje roztwór NH₄Cl. Jaki odczyn ma mieszanina w tym punkcie i jaki wskaźnik należy dobrać?",
            options: [
              "Odczyn kwasowy (pH < 7) — oranż metylowy",
              "Odczyn zasadowy (pH > 7) — fenoloftaleina",
              "Odczyn obojętny (pH = 7) — błękit bromotymolowy",
              "Odczyn kwasowy (pH < 7) — fenoloftaleina",
            ],
            correctIndex: 0,
            explanation:
              "Kation amonowy NH₄⁺ ulega hydrolizie kationowej (NH₄⁺ + H₂O ⇌ NH₃·H₂O + H⁺), obniżając pH poniżej 7. Skok miareczkowania przypada w obszarze kwasowym, gdzie zmienia barwę oranż metylowy (pH 3,1–4,4).",
          },
          {
            id: "chem-m5-l4-open",
            type: "open-rubric",
            operationalVerb: "Rozstrzygnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Do 100 cm³ roztworu AgNO₃ o stężeniu 2,0 · 10⁻⁵ mol/dm³ dolano 100 cm³ roztworu NaCl o stężeniu 2,0 · 10⁻⁵ mol/dm³ w temperaturze 25 °C (Kso(AgCl) = 1,8 · 10⁻¹⁰). Rozstrzygnij, czy wytrąci się osad AgCl, i uzasadnij odpowiedź obliczeniami.",
            modelAnswer:
              "Rozstrzygnięcie: Osad AgCl nie wytrąci się. Po zmieszaniu całkowita objętość wynosi 200 cm³ (wzrosła dwukrotnie), dlatego stężenia początkowe jonów spadają do [Ag⁺] = 1,0 · 10⁻⁵ mol/dm³ oraz [Cl⁻] = 1,0 · 10⁻⁵ mol/dm³. Chwilowy iloczyn stężeń jonów wynosi Ij = [Ag⁺][Cl⁻] = 1,0 · 10⁻¹⁰ < Kso = 1,8 · 10⁻¹⁰, więc roztwór pozostaje nienasycony i klarowny.",
            rubricChecklist: [
              "uwzględniono wzrost całkowitej objętości do 200 cm³ i dwukrotny spadek stężeń jonów Ag⁺ oraz Cl⁻",
              "obliczono chwilowy iloczyn stężeń jonów Ij = 1,0 · 10⁻¹⁰",
              "prawidłowo porównano Ij < Kso i sformułowano jednoznaczne rozstrzygnięcie o braku osadu",
            ],
          },
        ],
        audioSummaryScript:
          "W hydrolizie soli z wodą reagują wyłącznie jony pochodzące od słabych kwasów lub słabych zasad, dlatego zapis skrócony nigdy nie zawiera jonów sodu, potasu ani chlorkowych. Ta sama zasada rządzi doborem wskaźnika w miareczkowaniu: przy słabym kwasie i mocnej zasadzie w punkcie równoważnikowym jest zasadowo i wybierasz fenoloftaleinę, a przy słabej zasadzie i mocnym kwasie oranż metylowy. W zadaniach z iloczynu rozpuszczalności pamiętaj o dwóch regułach: porównuj sole różnych typów stechiometrycznych przez rozpuszczalność molową S, a przed sprawdzeniem warunku strącenia osadu zawsze przelicz stężenia na sumaryczną objętość mieszaniny.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Zadanie na iloczyn rozpuszczalności Kso i efekt wspólnego jonu",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Hydroliza soli, roztwory buforowe i krzywa miareczkowania",
          },
        ],
      }),
    ],
  },
  {
    id: "chem-mod-6",
    title: "Moduł 6: Systematyka Nieorganiczna i Pierwiastki s, p, d",
    isFreePreview: false,
    lessons: [
      makeChemLesson({
        id: "chem-m6-l1",
        title:
          "Tlenki (kwasowe, zasadowe, amfoteryczne, obojętne), nadtlenki i wodorki",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 2–4 pkt z systematyki nieorganicznej",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-207-systematyka-tlenkow-wodorkow-i-wodorotlenkow-amfoterycznosc",
        relatedChapter: {
          label:
            "Systematyka tlenków, wodorków i wodorotlenków (Chemia 1)",
          href: "/theory/chemia/chem1-czesc-207-systematyka-tlenkow-wodorkow-i-wodorotlenkow-amfoterycznosc",
        },
        summary:
          "Klasyfikacja tlenków na podstawie reakcji z kwasami i zasadami (w tym SiO₂ i NO₂), zmienność charakteru w funkcji stopnia utlenienia, reakcje nadtlenków oraz hydroliza wodorków.",
        coreExplanation: [
          "Przynależność tlenku do jednej z czterech grup określa się przez jego zachowanie wobec <strong>mocnych kwasów</strong> i <strong>mocnych zasad</strong> (nigdy przez samą rozpuszczalność w wodzie!). <strong>Tlenki zasadowe</strong> ($\\ce{Na2O}$, $\\ce{CaO}$, $\\ce{CuO}$, $\\ce{FeO}$) reagują z kwasami, tworząc sól i wodę. <strong>Tlenki kwasowe</strong> ($\\ce{CO2}$, $\\ce{SO3}$, $\\ce{P4O10}$, $\\ce{CrO3}$, $\\ce{Mn2O7}$) reagują z zasadami — należy do nich także $\\ce{SiO2}$ (nie reaguje z wodą, lecz reaguje na gorąco ze stężonym $\\ce{NaOH}$ do $\\ce{Na2SiO3}$ oraz z kwasem $\\ce{HF}$) i $\\ce{NO2}$ (dysproporcjonuje w zasadach i wodzie na azotany(III) i (V)).",
          "<strong>Tlenki amfoteryczne</strong> ($\\ce{Al2O3}$, $\\ce{ZnO}$, $\\ce{Cr2O3}$, $\\ce{BeO}$, $\\ce{PbO}$) nie reagują z wodą, lecz roztwarzają się zarówno w kwasach, jak i w mocnych zasadach z utworzeniem hydroksokompleksów, natomiast <strong>tlenki obojętne</strong> ($\\ce{CO}$, $\\ce{NO}$, $\\ce{N2O}$) w warunkach normalnych nie reagują ani z wodą, ani z kwasami i zasadami. Dla pierwiastków o zmiennej wartościowości charakter kwasowy tlenku rośnie wraz ze wzrostem stopnia utlenienia (np. $\\ce{CrO}$ zasadowy → $\\ce{Cr2O3}$ amfoteryczny → $\\ce{CrO3}$ kwasowy).",
          "$$[Reakcje tlenków kwasowych, nadtlenków i wodorków | stopień utlenienia O = −I w nadtlenkach]\\ce{2 Na2O2 + 2 CO2 -> 2 Na2CO3 + O2 ^}, \\qquad \\ce{CaH2 + 2 H2O -> Ca(OH)2 + 2 H2 ^}$$",
          "<strong>Nadtlenki</strong> ($\\ce{Na2O2}$, $\\ce{BaO2}$, $\\ce{H2O2}$) zawierają wiązanie nadtlenkowe $-\\text{O}-\\text{O}-$, w którym tlen ma stopień utlenienia $-I$, dzięki czemu $\\ce{H2O2}$ wykazuje dualizm redoks (jest utleniaczem wobec $\\ce{I-}$ i $\\ce{Fe^2+}$, ale reduktorem wobec $\\ce{MnO4-}$ w kwasie). W <strong>wodorkach jonowych</strong> ($\\ce{NaH}$, $\\ce{CaH2}$) wodór występuje na stopniu utlenienia $-I$ i gwałtownie redukuje wodę z wydzieleniem gazowego $\\ce{H2}$ i utworzeniem silnie zasadowego roztworu, podczas gdy wodorki kowalencyjne mogą być zasadowe ($\\ce{NH3}$), obojętne ($\\ce{CH4}$, $\\ce{SiH4}$) lub kwasowe ($\\ce{H2S}$, $\\ce{HCl}$).",
        ],
        keyTakeaways: [
          "SiO₂ jest tlenkiem kwasowym (reaguje ze stopionym NaOH i gorącym stęż. NaOH), a NO₂ jest tlenkiem kwasowym ulegającym dysproporcjonowaniu.",
          "Zapamiętaj trzy klasyczne tlenki obojętne CKE: CO, NO oraz N₂O.",
          "Dla tego samego metalu przejściowego (Cr, Mn) tlenki na niskich stopniach utlenienia (+II) są zasadowe, na +III/+IV amfoteryczne, a na +VI/+VII kwasowe.",
          "Wodorki jonowe (NaH, CaH₂) reagują z wodą jako bardzo silne zasady i reduktory z wydzieleniem wodoru H₂.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Tlenek krzemu(IV) SiO₂ oraz tlenek miedzi(II) CuO są tlenkami obojętnymi, ponieważ nie reagują z wodą.",
            correctAnswer:
              "SiO₂ jest tlenkiem kwasowym (reaguje z mocnymi zasadami i stopionymi wodorotlenkami), a CuO jest tlenkiem zasadowym (roztwarza się w kwasach, tworząc sole Cu²⁺).",
            examinerReason:
              "Kryterium klasyfikacji tlenku to reakcja z kwasem i zasadą, a nie z wodą — większość tlenków metali ciężkich i kowalencyjnych sieciowych nie reaguje z wodą.",
          },
          {
            wrongAnswer:
              "W reakcji nadtlenku sodu Na₂O₂ z wodą powstaje wyłącznie wodorotlenek sodu i woda utleniona bez wydzielenia gazu.",
            correctAnswer:
              "W temperaturze pokojowej nadtlenek sodu reaguje z wodą lub CO₂ z wydzieleniem gazowego tlenu O₂ (2 Na₂O₂ + 2 H₂O → 4 NaOH + O₂↑).",
            examinerReason:
              "W zadaniach redoks CKE wydzielanie O₂ z Na₂O₂ (oraz zastosowanie do regeneracji powietrza z CO₂) stanowi klasyczny schemat dysproporcjonowania tlenu na −I stopniu utlenienia.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m6-l1-tf",
            type: "tf",
            statement:
              "Tlenek krzemu(IV) SiO₂ nie reaguje z ciekłą wodą w warunkach normalnych, dlatego zalicza się go do tlenków obojętnych obok CO i NO.",
            isTrue: false,
            explanation:
              "Fałsz — SiO₂ reaguje na gorąco ze stężonym NaOH lub stopionymi zasadami (tworząc krzemiany Na₂SiO₃), co klasyfikuje go jednoznacznie jako tlenek kwasowy.",
          },
          {
            id: "chem-m6-l1-mcq",
            type: "mcq",
            question:
              "Który szereg zawiera wyłącznie tlenki ułożone w kolejności od tlenku zasadowego przez amfoteryczny do kwasowego?",
            options: [
              "CrO, Cr₂O₃, CrO₃",
              "CrO₃, Cr₂O₃, CrO",
              "Na₂O, MgO, CaO",
              "CO, CO₂, NO",
            ],
            correctIndex: 0,
            explanation:
              "Wraz ze wzrostem stopnia utlenienia chromu (+II → +III → +VI) rośnie elektroujemność atomu centralnego w wiązaniu z tlenem: CrO jest zasadowy, Cr₂O₃ amfoteryczny, a CrO₃ kwasowy.",
          },
          {
            id: "chem-m6-l1-open",
            type: "open-rubric",
            operationalVerb: "Zapisz",
            pointsLabel: "0–1 pkt",
            prompt:
              "Zapisz w formie cząsteczkowej równanie reakcji nadtlenku sodu Na₂O₂ z tlenkiem węgla(IV) oraz podaj stopień utlenienia tlenu w nadtlenku.",
            modelAnswer:
              "2 Na₂O₂ + 2 CO₂ → 2 Na₂CO₃ + O₂↑; stopień utlenienia tlenu w nadtlenku Na₂O₂ wynosi −I.",
            rubricChecklist: [
              "zapisano poprawne substraty i produkty reakcji (Na₂CO₃ i O₂)",
              "dobrano poprawne współczynniki stechiometryczne (2 : 2 : 2 : 1)",
              "określono stopień utlenienia tlenu w Na₂O₂ jako −I",
            ],
          },
        ],
        audioSummaryScript:
          "Charakter tlenku rozpoznajesz po jego reakcjach z mocnymi kwasami i zasadami, a nie po rozpuszczalności w wodzie. Dlatego dwutlenek krzemu jest tlenkiem kwasowym, a tlenek miedzi dwa tlenkiem zasadowym. Jedynymi tlenkami obojętnymi na maturze są tlenek węgla dwa, tlenek azotu jeden i tlenek azotu dwa. W szeregach jednego metalu, na przykład chromu lub manganu, wzrost stopnia utlenienia zawsze zwiększa kwasowość tlenku. Pamiętaj także o nadtlenkach z tlenem na minus pierwszym stopniu utlenienia oraz o wodorkach jonowych z wodorem na minus pierwszym, które burzliwie uwalniają gazowy wodór z wody.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2021 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2021-maj-f2015",
            taskHint:
              "Klasyfikacja tlenków i reakcje charakterystyczne tlenków kwasowych",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2018 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2018-maj-f2015",
            taskHint:
              "Charakter chemiczny wodorków i reakcje nadtlenków",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m6-l2",
        title:
          "Wodorotlenki amfoteryczne (Al(OH)₃, Zn(OH)₂, Cr(OH)₃) i moc kwasów tlenowych/beztlenowych",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 2–4 pkt z amfoteryczności i mocy kwasów",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-208-kwasy-tlenowe-beztlenowe-sole-wodorosole-azotki-i-wegliki",
        relatedChapter: {
          label:
            "Kwasy tlenowe i beztlenowe, amfoteryczność i systematyka (Chemia 1)",
          href: "/theory/chemia/chem1-czesc-208-kwasy-tlenowe-beztlenowe-sole-wodorosole-azotki-i-wegliki",
        },
        summary:
          "Roztwarzanie wodorotlenków amfoterycznych w kwasach i zasadach do hydroksokompleksów, selektywność wobec wody amoniakalnej oraz porównywanie mocy kwasów beztlenowych i tlenowych (reguła Paulinga).",
        coreExplanation: [
          "<strong>Wodorotlenki amfoteryczne</strong> — na maturze CKE przede wszystkim $\\ce{Al(OH)3}$, $\\ce{Zn(OH)2}$, $\\ce{Cr(OH)3}$, $\\ce{Be(OH)2}$ oraz $\\ce{Pb(OH)2}$ — są praktycznie nierozpuszczalne w wodzie, ale roztwarzają się zarówno w mocnych kwasach (do akwakationów metalu), jak i w nadmiarze mocnych zasad ($\\ce{NaOH}$, $\\ce{KOH}$), tworząc rozpuszczalne <strong>hydroksokompleksy</strong>: bezbarwne $\\ce{[Al(OH)4]-}$ oraz $\\ce{[Zn(OH)4]^2-}$, a dla chromu szmaragdowozielony $\\ce{[Cr(OH)4]-}$ (lub $\\ce{[Cr(OH)6]^3-}$). W przeciwieństwie do nich wodorotlenki $\\ce{Mg(OH)2}$ i $\\ce{Fe(OH)3}$ mają charakter wyłącznie zasadowy i nie roztwarzają się w nadmiarze $\\ce{NaOH}$.",
          "W zadaniach doświadczalnych CKE często pojawiają się dwie próby różnicujące: stopniowe wkraplanie $\\ce{NaOH}$ do roztworu $\\ce{Al^3+}$ najpierw strąca biały, galaretowaty osad $\\ce{Al(OH)3}$, który w nadmiarze zasady roztwarza się do klarownego roztworu $\\ce{[Al(OH)4]-}$ (przepuszczenie $\\ce{CO2}$ przez ten roztwór wytrąca osad z powrotem!). Ponadto wobec stężonej wody amoniakalnej ($\\ce{NH3 * H2O}$) osad $\\ce{Zn(OH)2}$ (podobnie jak $\\ce{Cu(OH)2}$) roztwarza się do aminakompleksu $\\ce{[Zn(NH3)4]^2+}$, natomiast $\\ce{Al(OH)3}$ i $\\ce{Cr(OH)3}$ pozostają nierozpuszczone.",
          "$$[Amfoteryczność i reguła Paulinga dla mocy kwasów | n = liczba nieskoordynowanych tlenów]\\ce{Al(OH)3(s) + OH-(aq) -> [Al(OH)4]-(aq)}, \\qquad \\ce{HClO} < \\ce{HClO2} < \\ce{HClO3} < \\ce{HClO4}$$",
          "Moc <strong>kwasów beztlenowych</strong> w obrębie grupy rośnie w dół (np. $\\ce{HF} < \\ce{HCl} < \\ce{HBr} < \\ce{HI}$, a także $\\ce{H2O} < \\ce{H2S}$), ponieważ przy większym promieniu anionu maleje energia wiązania $\\text{H–X}$ i rośnie stabilność sprzężonego anionu ($\ce{HF}$ jest kwasem słabym!). Dla <strong>kwasów tlenowych</strong> o ogólnym wzorze $\\ce{EO}_n(\\ce{OH})_m$ o mocy decyduje <strong>reguła Paulinga</strong>: im większa liczba $n$ atomów tlenu niepołączonych z wodorem ($n=0$ bardzo słaby $\\ce{HClO}$; $n=1$ słaby $\\ce{H3PO4}$, $\\ce{H2SO3}$; $n=2$ mocny $\\ce{H2SO4}$, $\\ce{HNO3}$; $n=3$ bardzo mocny $\\ce{HClO4}$), tym silniej tleny odciągają gęstość elektronową od wiązania $\\text{O–H}$ i stabilizują anion.",
        ],
        keyTakeaways: [
          "Pięć najważniejszych wodorotlenków amfoterycznych CKE: Al(OH)₃, Zn(OH)₂, Cr(OH)₃, Be(OH)₂, Pb(OH)₂; natomiast Mg(OH)₂ i Fe(OH)₃ NIE są amfoteryczne.",
          "Wodny roztwór amoniaku roztwarza Zn(OH)₂ i Cu(OH)₂ (tworząc aminakompleksy), lecz NIE roztwarza Al(OH)₃ ani Cr(OH)₃.",
          "Kwas HF jest słabym elektrolitem, a moc halogenowodorów rośnie w dół grupy: HF < HCl < HBr < HI.",
          "W kwasach tlenowych EO_n(OH)_m moc rośnie skokowo z liczbą wolnych atomów tlenu n: H₃PO₄ (n = 1) < H₂SO₄ (n = 2) < HClO₄ (n = 3).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Świeżo strącony osad Al(OH)₃ roztwarza się zarówno po dodaniu nadmiaru NaOH, jak i nadmiaru stężonej wody amoniakalnej NH₃·H₂O.",
            correctAnswer:
              "Osad Al(OH)₃ roztwarza się tylko w mocnych zasadach (NaOH, KOH) do [Al(OH)₄]⁻; wodny roztwór amoniaku jest za słabą zasadą i nie tworzy aminakompleksów z Al³⁺.",
            examinerReason:
              "Zdolność do tworzenia rozpuszczalnych aminakompleksów w nadmiarze NH₃·H₂O wykazują jony bloku d/końca bloku d (Zn²⁺, Cu²⁺, Ag⁺, Ni²⁺), a nie glin Al³⁺.",
          },
          {
            wrongAnswer:
              "Kwas HF jest najmocniejszym kwasem beztlenowym w 17. grupie, ponieważ fluor ma najwyższą elektroujemność.",
            correctAnswer:
              "HF jest jedynym słabym kwasem wśród halogenowodorów (Ka ≈ 6,8·10⁻⁴), bo wiązanie H–F jest bardzo krótkie i silne, a jony F⁻ tworzą w wodzie trwałe pary asocjacyjne przez wiązania wodorowe.",
            examinerReason:
              "O mocy kwasów beztlenowych w grupie decyduje energia dysocjacji wiązania H–X i energia hydratacji dużych anionów, a nie sama elektroujemność atomu.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m6-l2-tf",
            type: "tf",
            statement:
              "Kwas fluorowodorowy HF w roztworze wodnym jest znacznie słabszym kwasem niż HCl, HBr i HI ze względu na dużą energię wiązania H–F oraz silne wiązania wodorowe.",
            isTrue: true,
            explanation:
              "Prawda — HF jako jedyny halogenowodorowiec w wodzie jest kwasem słabym, podczas gdy HCl, HBr i HI dysocjują praktycznie całkowicie.",
          },
          {
            id: "chem-m6-l2-mcq",
            type: "mcq",
            question:
              "Do czterech probówek zawierających świeżo strącone osady Mg(OH)₂, Fe(OH)₃, Al(OH)₃ oraz Cu(OH)₂ dodano nadmiar stężonego roztworu NaOH. W której probówce osad całkowicie się roztworzył, tworząc klarowny, bezbarwny roztwór?",
            options: ["Al(OH)₃", "Mg(OH)₂", "Fe(OH)₃", "Cu(OH)₂"],
            correctIndex: 0,
            explanation:
              "Wyłącznie Al(OH)₃ jest wodorotlenkiem amfoterycznym i roztwarza się w nadmiarze NaOH z utworzeniem bezbarwnego anionu [Al(OH)₄]⁻. Mg(OH)₂, Fe(OH)₃ i Cu(OH)₂ (w warunkach standardowych) pozostają jako osady.",
          },
          {
            id: "chem-m6-l2-open",
            type: "open-rubric",
            operationalVerb: "Uszereguj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Uszereguj kwasy tlenowe: HClO, HClO₄, H₃PO₄, H₂SO₄ według rosnącej mocy w roztworze wodnym i uzasadnij tę kolejność na podstawie liczby nieskoordynowanych z wodorem atomów tlenu w cząsteczce.",
            modelAnswer:
              "Kolejność rosnącej mocy: HClO < H₃PO₄ < H₂SO₄ < HClO₄. We wzorach strukturalnych typu EO_n(OH)_m liczba nieskoordynowanych atomów tlenu n rośnie kolejno: HClO (n = 0) < PO(OH)₃ (n = 1) < SO₂(OH)₂ (n = 2) < ClO₃(OH) (n = 3); większa liczba silnie elektroujemnych atomów tlenu silniej polaryzuje wiązanie O–H i stabilizuje sprzężony anion.",
            rubricChecklist: [
              "podano poprawny szereg rosnącej mocy kwasów: HClO < H₃PO₄ < H₂SO₄ < HClO₄",
              "określono liczbę nieskoordynowanych atomów tlenu n (0, 1, 2, 3) we wzorach EO_n(OH)_m",
              "powiązano wzrost liczby tlenów z polaryzacją wiązania O–H lub stabilizacją anionu",
            ],
          },
        ],
        audioSummaryScript:
          "Wodorotlenki glinu, cynku i chromu trzy to klasyczne osady amfoteryczne: roztwarzają się zarówno w kwasach, jak i w nadmiarze mocnych zasad z utworzeniem rozpuszczalnych hydroksokompleksów. Pamiętaj, że wodorotlenek magnezu i żelaza trzy amfoteryczne nie są, a woda amoniakalna roztwarza cynk i miedź, ale nie roztwarza osadu glinu. W drugiej części zapamiętaj dwie reguły mocy kwasów. Wśród kwasów beztlenowych moc rośnie w dół grupy, więc fluorowodór jest kwasem słabym. W kwasach tlenowych o mocy decyduje liczba atomów tlenu niepołączonych z wodorem: im jest ich więcej, tym łatwiej odrywa się proton.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Zadanie z doświadczeniem odróżniania osadów wodorotlenków za pomocą NaOH i NH₃",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2017 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2017-maj-f2015",
            taskHint:
              "Porównywanie mocy kwasów tlenowych i zapisy jonowe kompleksów glinu/cynku",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m6-l3",
        title:
          "Sole: 10 metod otrzymywania, zapisy jonowe skrócone, wodorosole, hydroksosole i rozkład termiczny",
        estimatedMinutes: 16,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z równań jonowych i soli",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-208-kwasy-tlenowe-beztlenowe-sole-wodorosole-azotki-i-wegliki",
        relatedChapter: {
          label:
            "Metody otrzymywania soli, wodorosole i związki binarne (Chemia 1)",
          href: "/theory/chemia/chem1-czesc-208-kwasy-tlenowe-beztlenowe-sole-wodorosole-azotki-i-wegliki",
        },
        summary:
          "Dziesięć metod syntezy soli i reguła nieodwracalności, bezbłędne zapisy jonowe skrócone CKE, otrzymywanie wodorosoli i hydroksosoli oraz termiczny rozkład węglanów, azotanów(V) i soli amonowych.",
        coreExplanation: [
          "Wybór jednej z <strong>10 metod otrzymywania soli</strong> w zadaniach projektowych CKE musi gwarantować przebieg reakcji: (1) metal aktywny + kwas nieutleniający (metale za wodorem reagują dopiero z $\\ce{HNO3}$ lub gorącym stęż. $\\ce{H2SO4}$!), (2) metal + niemetal (synteza bezpośrednia, np. $\\ce{2 Fe + 3 Cl2 -> 2 FeCl3}$), (3) tlenek zasadowy + kwas, (4) tlenek kwasowy + zasada, (5) tlenek zasadowy + tlenek kwasowy, (6) zasada/wodorotlenek + kwas, (7) sól₁ + sól₂ (obie dobrze rozpuszczalne → powstaje osad!), (8) sól + kwas (kwas mocniejszy/mniej lotny wypiera słabszy, wyjątek: strącanie niezwykle trudno rozpuszczalnego $\\ce{CuS}$ za pomocą $\\ce{H2S}$), (9) sól + zasada (strącenie osadu lub wydzielenie $\\ce{NH3}$), (10) metal aktywniejszy + rozpuszczalna sól metalu mniej aktywnego.",
          "W <strong>zapisach jonowych skróconych</strong> rozpisujemy na jony wyłącznie substancje dobrze rozpuszczalne i silnie zdysocjowane. W formie nierozpisanej (cząsteczkowej lub krystalicznej) pozostawiamy: <strong>osady</strong> ($\\ce{CaCO3}$, $\\ce{BaSO4}$, $\\ce{AgCl}$, wodorotlenki amfoteryczne), <strong>gazy</strong> ($\\ce{CO2}$, $\\ce{H2S}$), <strong>tlenki</strong>, metale oraz <strong>słabe elektrolity</strong> ($\\ce{H2O}$, $\\ce{HF}$, $\\ce{CH3COOH}$, $\\ce{NH3 * H2O}$, $\\ce{H3PO4}$). Reakcji bez udziału wody (np. $\\ce{CaO + CO2}$) nie zapisujemy w formie jonowej.",
          "$$[Wodorosole, hydroksosole i rozkład azotanów(V) | stechiometria w roztworze]\\ce{Ca(HCO3)2(aq) ->[T] CaCO3 v + CO2 ^ + H2O}, \\qquad \\ce{2 Cu(NO3)2(s) ->[T] 2 CuO(s) + 4 NO2(g) + O2(g)}$$",
          "<strong>Wodorosole</strong> ($\\ce{NaHCO3}$, $\\ce{NaH2PO4}$, $\\ce{Na2HPO4}$) powstają przy niedomiarze zasady względem kwasu wieloprotonowego lub nadmiarze tlenku kwasowego (np. $\\ce{CaCO3 v + CO2 + H2O -> Ca(HCO3)2(aq)}$) i mogą reagować zarówno z kwasem, jak i z zasadą; <strong>hydroksosole</strong> (np. $\\ce{Cu2(OH)2CO3}$) powstają przy niedomiarze kwasu. W <strong>rozkładzie termicznym soli</strong> zapamiętaj trzy grupy azotanów(V): Na/K przechodzą w azotany(III) + $\\ce{O2}$; Mg–Cu dają tlenek metalu + $\\ce{NO2}$ + $\\ce{O2}$; natomiast Ag/Hg rozkładają się do wolnego metalu + $\\ce{NO2}$ + $\\ce{O2}$.",
        ],
        keyTakeaways: [
          "Reakcja strąceniowa sól₁ + sól₂ wymaga, aby oba substraty były rozpuszczalne w wodzie (sprawdź tablicę rozpuszczalności CKE!), a jeden z produktów był osadem.",
          "W równaniu jonowym skróconym NIE rozpisuj osadów, gazów, tlenków ani słabych kwasów (HF, CH₃COOH, H₃PO₄, H₂S).",
          "Przemijającą twardość wody wywołują rozpuszczalne Ca(HCO₃)₂ i Mg(HCO₃)₂, które podczas gotowania przechodzą w osad węglanów.",
          "Prażenie azotanów(V) zależy od położenia metalu w szeregu aktywności: K/Na → azotyn + O₂; Mg–Cu → tlenek + NO₂ + O₂; Ag → metal + NO₂ + O₂.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Zapis jonowy skrócony reakcji węglanu wapnia z kwasem octowym ma postać: CO₃²⁻ + 2 H⁺ → CO₂↑ + H₂O.",
            correctAnswer:
              "CaCO₃ jest osadem, a CH₃COOH słabym kwasem, dlatego poprawne równanie jonowe skrócone brzmi: CaCO₃(s) + 2 CH₃COOH(aq) → Ca²⁺(aq) + 2 CH₃COO⁻(aq) + CO₂↑ + H₂O(l).",
            examinerReason:
              "Rozpisanie trudno rozpuszczalnej soli lub słabego elektrolitu w zapisie jonowym skutkuje automatycznym odebraniem punktu na arkuszu CKE.",
          },
          {
            wrongAnswer:
              "Miedź reaguje z rozcieńczonym kwasem solnym z wydzieleniem wodoru, tworząc chlorek miedzi(II).",
            correctAnswer:
              "Miedź ma dodatni potencjał standardowy (leży za wodorem w szeregu aktywności), więc nie wypiera H₂ z kwasów nieutleniających; CuCl₂ otrzymujemy np. z CuO + 2 HCl albo Cu(OH)₂ + 2 HCl.",
            examinerReason:
              "Użycie niemożliwej reakcji metalu szlachetnego lub półszlachetnego z kwasem solnym przekreśla cały schemat otrzymywania soli.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m6-l3-tf",
            type: "tf",
            statement:
              "W zapisie jonowym skróconym reakcji osadu węglanu wapnia z wodnym roztworem kwasu octowego zarówno CaCO₃, jak i cząsteczki CH₃COOH pozostawia się w formie niezdysocjowanej.",
            isTrue: true,
            explanation:
              "Prawda — CaCO₃ jest praktycznie nierozpuszczalny w wodzie, a CH₃COOH jest słabym elektrolitem, więc rozpisaniu ulega wyłącznie dobrze rozpuszczalna sól (CH₃COO)₂Ca.",
          },
          {
            id: "chem-m6-l3-mcq",
            type: "mcq",
            question:
              "Które równanie poprawnie przedstawia reakcję termicznego rozkładu bezwodnego azotanu(V) miedzi(II) podczas prażenia?",
            options: [
              "2 Cu(NO₃)₂ → 2 CuO + 4 NO₂ + O₂",
              "2 Cu(NO₃)₂ → 2 Cu(NO₂)₂ + O₂",
              "Cu(NO₃)₂ → Cu + 2 NO₂ + O₂",
              "2 Cu(NO₃)₂ → Cu₂O + 4 NO₂ + 1,5 O₂",
            ],
            correctIndex: 0,
            explanation:
              "Metale o średniej aktywności (od Mg do Cu włącznie) podczas prażenia azotanów(V) tworzą tlenek metalu, dwutlenek azotu oraz tlen: 2 Cu(NO₃)₂ → 2 CuO + 4 NO₂↑ + O₂↑.",
          },
          {
            id: "chem-m6-l3-open",
            type: "open-rubric",
            operationalVerb: "Zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zaproponuj dwie różne metody otrzymania trudno rozpuszczalnego fosforanu(V) wapnia Ca₃(PO₄)₂: pierwszą jako reakcję strąceniową w roztworze wodnym (zapis jonowy skrócony) oraz drugą z użyciem tlenku wapnia (zapis cząsteczkowy).",
            modelAnswer:
              "1) Reakcja strąceniowa (np. CaCl₂ + Na₃PO₄), zapis jonowy skrócony: 3 Ca²⁺(aq) + 2 PO₄³⁻(aq) → Ca₃(PO₄)₂↓. 2) Z tlenkiem zasadowym i kwasem lub tlenkiem kwasowym: 3 CaO + 2 H₃PO₄ → Ca₃(PO₄)₂↓ + 3 H₂O (lub 6 CaO + P₄O₁₀ → 2 Ca₃(PO₄)₂).",
            rubricChecklist: [
              "zapisano poprawny zapis jonowy skrócony reakcji strąceniowej: 3 Ca²⁺ + 2 PO₄³⁻ → Ca₃(PO₄)₂↓",
              "zapisano poprawną reakcję cząsteczkową z udziałem tlenku wapnia CaO (z H₃PO₄ lub P₄O₁₀)",
              "zachowano poprawne współczynniki stechiometryczne w obu równaniach",
            ],
          },
        ],
        audioSummaryScript:
          "Projektując otrzymywanie soli, pilnuj warunku wykonalności: w roztworze musi powstać osad, gaz albo słaby elektrolit taki jak woda, a w metodzie z udziałem kwasu nieutleniającego nie wolno używać miedzi ani srebra. W zapisie jonowym skróconym nigdy nie rozpisuj osadów, gazów, tlenków ani słabych kwasów takich jak kwas octowy lub fluorowodorowy. Pamiętaj też o proporcjach stechiometrycznych tworzących wodorosole oraz o trzech schematach prażenia azotanów pięć: litowce przechodzą w azotyny i tlen, metale od magnezu do miedzi dają tlenek, dwutlenek azotu i tlen, a srebro rozkłada się do wolnego metalu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2022 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2022-maj-f2015",
            taskHint:
              "Metody otrzymywania soli i zapisy jonowe skrócone reakcji strąceniowych",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2016 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2016-maj-f2015",
            taskHint:
              "Rozkład termiczny soli oraz zapis równań powstawania wodorosoli",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m6-l4",
        title:
          "Pierwiastki bloków s, p, d (litowce, azotowce, tlenowce, fluorowce, Cr, Mn, Fe, Cu, Ag) + kompleksy i barwy CKE",
        estimatedMinutes: 19,
        examWeightLabel: "Pewniak CKE • 4–6 pkt z pierwiastków i probówek",
        isFreePreview: false,
        figureId: "fig-chem-barwy-manganu-i-chromu-redoks",
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-12-pierwiastki-bloku-d-mangan-chrom-zelazo-miedz-i-zwiazki-kompleksowe",
        relatedChapter: {
          label:
            "Pierwiastki bloku d (Mn, Cr, Fe, Cu) i związki kompleksowe (Chemia 2)",
          href: "/theory/chemia/chem2-czesc-12-pierwiastki-bloku-d-mangan-chrom-zelazo-miedz-i-zwiazki-kompleksowe",
        },
        summary:
          "Trendy aktywności pierwiastków s i p (litowce, fluorowce, kwasy utleniające HNO₃/H₂SO₄), zależne od pH barwy manganu i chromu, identyfikacja Fe²⁺ vs Fe³⁺ oraz charakterystyczne kompleksy Cu i Ag.",
        coreExplanation: [
          "W bloku $s$ aktywność redukująca rośnie w dół grupy: <strong>litowce</strong> reagują z wodą do zasad i $\\ce{H2}$ (barwiąc płomień: Na — żółty, K — fioletowy), a w grupie 2. w dół rośnie rozpuszczalność wodorotlenków ($\\ce{Mg(OH)2} < \\ce{Ca(OH)2} < \\ce{Ba(OH)2}$), lecz <strong>maleje</strong> rozpuszczalność siarczanów(VI) ($\\ce{MgSO4}$ dobrze rozpuszczalny, $\\ce{BaSO4}$ nierozpuszczalny osad). W bloku $p$ zapamiętaj: zdolność utleniająca fluorowców spada w dół ($\\ce{Cl2 > Br2 > I2}$ — chlor wypiera bromki i jodki); żelazo i glin ulegają na zimno pasywacji w stęż. $\\ce{HNO3}$ i stęż. $\\ce{H2SO4}$, natomiast miedź reaguje ze stęż. $\\ce{HNO3}$ do brunatnego $\\ce{NO2}$, a z rozcieńczonym $\\ce{HNO3}$ do bezbarwnego $\\ce{NO}$ (brunatniejącego przy kontakcie z $\\ce{O2}$ z powietrza!).",
          "<strong>Mangan</strong> tworzy fioletowy jon $\\ce{MnO4-}$ ($+VII$), którego produkt redukcji i obserwowana barwa w probówce zależą ściśle od pH roztworu: w środowisku silnie kwasowym powstaje jasnoróżowy/praktycznie bezbarwny $\\ce{Mn^2+}$ ($+II$), w środowisku obojętnym wytrąca się brunatny osad $\\ce{MnO2 v}$ ($+IV$), a w silnie zasadowym (stęż. $\\ce{OH-}$) roztwór staje się szmaragdowozielony od $\\ce{MnO4^2-}$ ($+VI$).",
          "$$[Kluczowe barwy Cr i Fe oraz kompleksy Cu i Ag w CKE | LK(Cu) = 4, LK(Ag) = 2]\\ce{2 \\underset{\\text{żółty}}{CrO4^2-} + 2 H+ <=> \\underset{\\text{pomarańczowy}}{Cr2O7^2-} + H2O}, \\qquad \\ce{Cu(OH)2(s) + 4 NH3(aq) -> \\underset{\\text{szafirowy}}{[Cu(NH3)4]^2+} + 2 OH-}$$",
          "Dla <strong>chromu</strong> przejście $\\ce{CrO4^2-}$ (żółty) $\\rightleftharpoons$ $\\ce{Cr2O7^2-}$ (pomarańczowy) jest odwracalną równowagą kwasowo-zasadową <strong>bez zmiany stopnia utlenienia ($+VI$)</strong>; w środowisku kwasowym $\\ce{Cr2O7^2-}$ redukuje się do zielonego $\\ce{Cr^3+}$, natomiast w zasadzie $\\ce{H2O2}$ utlenia szmaragdowozielone $\\ce{[Cr(OH)4]-}$ z powrotem do żółtego $\\ce{CrO4^2-}$. Kation $\\ce{Fe^2+}$ daje z $\\ce{NaOH}$ brudnozielony osad $\\ce{Fe(OH)2}$ brunatniejący na powietrzu, zaś $\\ce{Fe^3+}$ daje od razu rdzawobrunatny $\\ce{Fe(OH)3}$ oraz krwistoczerwony kompleks z $\\ce{SCN-}$. Z kolei osady $\\ce{Cu(OH)2}$ i $\\ce{AgCl}$ roztwarzają się w nadmiarze $\\ce{NH3(aq)}$ odpowiednio do szafirowego $\\ce{[Cu(NH3)4]^2+}$ oraz bezbarwnego $\\ce{[Ag(NH3)2]+}$.",
        ],
        keyTakeaways: [
          "Produkt redukcji fioletowego MnO₄⁻ zależy od odczynu: kwas → bezbarwny Mn²⁺; obojętny → brunatny osad MnO₂; stęż. zasada → zielony MnO₄²⁻.",
          "Przemiana CrO₄²⁻ (żółty) ↔ Cr₂O₇²⁻ (pomarańczowy) zachodzi przez zmianę pH bez udziału elektronów (oba jony mają chrom na +VI).",
          "Fe³⁺ wykrywamy rodankiem potasu KSCN (krwistoczerwone zabarwienie [Fe(SCN)₃] / [Fe(SCN)(H₂O)₅]²⁺), co odróżnia go jednoznacznie od Fe²⁺.",
          "Nadmiar NH₃(aq) roztwarza niebieski Cu(OH)₂ do szafirowego [Cu(NH₃)₄]²⁺ oraz biały AgCl do bezbarwnego [Ag(NH₃)₂]⁺.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Zakwaszenie żółtego roztworu K₂CrO₄ kwasem siarkowym(VI) powoduje redukcję chromu(+VI) do pomarańczowego dichromianu.",
            correctAnswer:
              "W obu anionach (CrO₄²⁻ i Cr₂O₇²⁻) chrom ma stopień utlenienia +VI; zmiana barwy z żółtej na pomarańczową jest skutkiem przesunięcia równowagi kwasowo-zasadowej po wzroście [H⁺].",
            examinerReason:
              "Klucz CKE bezwzględnie wymaga odróżniania równowag kwasowo-zasadowych (+VI ↔ +VI) od reakcji redoks (np. Cr₂O₇²⁻ → Cr³⁺ w obecności reduktora).",
          },
          {
            wrongAnswer:
              "Dodanie roztworu Na₂SO₃ do obojętnego lub zasadowego roztworu KMnO₄ powoduje całkowite odbarwienie roztworu do jonów Mn²⁺.",
            correctAnswer:
              "Do niemal bezbarwnego Mn²⁺ mangan(VII) redukuje się tylko w środowisku silnie kwasowym; w obojętnym powstaje brunatny osad MnO₂, a w silnie zasadowym zielony jon MnO₄²⁻.",
            examinerReason:
              "Podanie błędnych obserwacji barwnych z probówki bez powiązania z odczynem środowiska to klasyczna strata punktu w zadaniach doświadczalnych.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m6-l4-tf",
            type: "tf",
            statement:
              "Przemiana żółtego roztworu chromianu(VI) potasu K₂CrO₄ w pomarańczowy roztwór K₂Cr₂O₇ po zakwaszeniu kwasem siarkowym(VI) jest reakcją utleniania i redukcji.",
            isTrue: false,
            explanation:
              "Fałsz — w jonach CrO₄²⁻ i Cr₂O₇²⁻ chrom zachowuje ten sam stopień utlenienia +VI; zachodzi wyłącznie kondensacja w równowadze kwasowo-zasadowej.",
          },
          {
            id: "chem-m6-l4-mcq",
            type: "mcq",
            question:
              "Do fioletowego roztworu KMnO₄ dodano reduktor Na₂SO₃ w trzech środowiskach. W którym układzie zaobserwujesz zmianę barwy roztworu z fioletowej na szmaragdowozieloną (bez wytrącenia brunatnego osadu)?",
            options: [
              "W środowisku silnie zasadowym (stęż. NaOH) — powstaje MnO₄²⁻",
              "W środowisku silnie kwasowym (H₂SO₄) — powstaje Mn²⁺",
              "W środowisku obojętnym — powstaje MnO₂",
              "W środowisku kwasowym z dodatkiem KSCN — powstaje [Mn(SCN)₃]",
            ],
            correctIndex: 0,
            explanation:
              "W środowisku silnie zasadowym fioletowy jon MnO₄⁻ ulega redukcji tylko o jeden elektron do trwałego w wysokim pH, zielonego anionu manganianu(VI) MnO₄²⁻.",
          },
          {
            id: "chem-m6-l4-open",
            type: "open-rubric",
            operationalVerb: "Opisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Do probówki z wodnym roztworem CuSO₄ dodano najpierw niewielką ilość roztworu NaOH, a następnie do powstałej zawiesiny wprowadzono nadmiar stężonego roztworu amoniaku NH₃(aq). Opisz obserwacje z obu etapów i zapisz oba równania w formie jonowej skróconej.",
            modelAnswer:
              "Etap 1: Wytrąca się jasnoniebieski, galaretowaty osad wodorotlenku miedzi(II): Cu²⁺(aq) + 2 OH⁻(aq) → Cu(OH)₂↓. Etap 2: Osad roztwarza się, a roztwór przyjmuje intensywną szafirową (ciemnoniebieską) barwę wskutek powstania jonu kompleksowego: Cu(OH)₂(s) + 4 NH₃(aq) → [Cu(NH₃)₄]²⁺(aq) + 2 OH⁻(aq).",
            rubricChecklist: [
              "opisano wytrącenie niebieskiego osadu Cu(OH)₂ oraz podano zapis jonowy Cu²⁺ + 2 OH⁻ → Cu(OH)₂↓",
              "opisano roztworzenie osadu i powstanie szafirowego (ciemnoniebieskiego) roztworu",
              "zapisano poprawne równanie jonowe tworzenia kationu [Cu(NH₃)₄]²⁺",
            ],
          },
        ],
        audioSummaryScript:
          "W probówkach maturalnych z bloków s, p i d o punktach decydują barwy oraz środowisko reakcji. Pamiętaj, że chromian i dichromian różnią się tylko odczynem, a nie stopniem utlenienia, bo oba mają chrom na plus szóstym. Natomiast fioletowy nadmanganian redukuje się w kwasie do bezbarwnych jonów manganu dwa, w roztworze obojętnym daje brunatny osad tlenku manganu cztery, a w stężonej zasadzie zielony jon manganianowy sześć. Zapamiętaj także próby rozpoznawcze: krwistoczerwony kompleks rodanku z żelazem trzy oraz szafirowy kompleks tetraaminamiedzi dwa po roztworzeniu osadu wodorotlenku miedzi w nadmiarze amoniaku.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Reakcje redoks manganu i chromu w zależności od odczynu środowiska",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Związki kompleksowe metali bloku d, obserwacje barwne i zapisy jonowe",
          },
        ],
      }),
    ],
  },
];
