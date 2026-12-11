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
        estimatedMinutes: 20,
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
          "Bezbłędne przeliczanie stężeń Cp i Cm przez próbkę 1 dm³ roztworu, bilans masy przy mieszaniu i odparowaniu wody, odczyt krzywych rozpuszczalności R oraz rozliczanie wody krystalizacyjnej hydratów podczas rozpuszczania i krystalizacji.",
        coreExplanation: [
          "Przeliczanie <strong>stężenia procentowego ($C_p$)</strong> na <strong>stężenie molowe ($C_m$)</strong> i odwrotnie najbezpieczniej wykonywać metodą próbki wzorcowej o objętości $V = 1\\text{ dm}^3 = 1000\\text{ cm}^3$ roztworu. Masa takiej próbki w gramach wynosi dokładnie $m_r = 1000\\text{ cm}^3 \\cdot d_{\\text{g/cm}^3}$, masa substancji rozpuszczonej to $m_s = \\frac{C_p}{100\\%} \\cdot m_r$, a jej liczba moli równa się liczbowo stężeniu molowemu $C_m = \\frac{m_s}{M_{\\text{mol}} \\cdot 1\\text{ dm}^3}$. Przykładowo dla $98\\%$ kwasu siarkowego(VI) o gęstości $d = 1{,}84\\text{ g/cm}^3$ ($M = 98\\text{ g/mol}$) w $1\\text{ dm}^3$ o masie $1840\\text{ g}$ znajduje się $0{,}98 \\cdot 1840 = 1803{,}2\\text{ g}$ czystego $\\ce{H2SO4}$, co daje $18{,}4\\text{ mol}$, czyli $C_m = 18{,}4\\text{ mol/dm}^3$ (równoważnie ze wzoru skróconego $C_m = \\frac{C_p \\cdot d \\cdot 10}{M_{\\text{mol}}}$).",
          "Podczas <strong>mieszania roztworów</strong>, <strong>rozcieńczania wodą</strong> ($C_p = 0\\%$), <strong>zatężania przez dodanie czystej substancji</strong> ($C_p = 100\\%$) oraz <strong>odparowania części rozpuszczalnika</strong> ($\\Delta m_{\\text{H}_2\\text{O}}$ ubywa z mianownika, podczas gdy $m_s$ pozostaje stałe) obowiązuje bezwzględna zasada zachowania masy substancji: $m_{s1} + m_{s2} = m_{sk}$ oraz $m_{r1} + m_{r2} = m_{rk}$. W zadaniach ze stężeniami molowymi różnych roztworów (np. stężonego kwasu i wody lub alkoholu i wody) nie wolno zakładać addytywności objętości ze względu na zjawisko <strong>kontrakcji objętości</strong> — najpierw przelicz każdy roztwór przez jego gęstość na masę, zsumuj masy całkowite i dopiero z końcowej gęstości $d_k$ wyznacz rzeczywistą objętość $V_k = \\frac{m_{rk}}{d_k}$.",
          "$$[Przeliczanie stężeń, mieszanie i rozpuszczalność | d w g/cm³]C_m = \\frac{C_p \\cdot d \\cdot 10}{M_{\\text{mol}}}, \\qquad C_{p1} m_{r1} + C_{p2} m_{r2} = C_{pk} (m_{r1} + m_{r2}), \\qquad C_{p,\\text{nas}} = \\frac{R}{100 + R} \\cdot 100\\%$$",
          "<strong>Krzywe rozpuszczalności ($R$)</strong> określają maksymalną masę substancji bezwodnej (w gramach), która w danej temperaturze rozpuszcza się w $100\\text{ g}$ czystego rozpuszczalnika (wody), tworząc $100 + R$ gramów roztworu nasyconego. Dla każdego punktu leżącego poniżej krzywej roztwór jest nienasycony (aby go nasycić, można dosypać substancji lub odparować wodę), natomiast punkty powyżej krzywej odpowiadają układowi roztworu nasyconego i nadmiarowego osadu (lub nietrwałemu roztworowi przesyconemu). Przy oziębianiu gorącego roztworu nasyconego soli bezwodnej od $T_2$ do $T_1$ masa wody pozostaje stała, więc ubytek masy substancji z roztworu stanowi wprost masę wykrystalizowanych kryształów.",
          "Szczególną ostrożność zachowaj przy <strong>hydratach (krystalohydratach)</strong>, takich jak $\\ce{CuSO4 * 5H2O}$ ($M = 250\\text{ g/mol}$: $160\\text{ g/mol}$ soli bezwodnej $\\ce{CuSO4}$ i $90\\text{ g/mol}$ wody krystalizacyjnej) lub $\\ce{Na2CO3 * 10H2O}$. Gdy rozpuszczamy hydrat w wodzie, do masy substancji rozpuszczonej $m_s$ zaliczamy wyłącznie masę soli bezwodnej ($m_s = m_{\\text{hydrat}} \\cdot \\frac{M_{\\text{bezw}}}{M_{\\text{hydrat}}}$), natomiast woda krystalizacyjna powiększa masę rozpuszczalnika. Odwrotnie, gdy z roztworu nasyconego oziębianego z $T_2$ do $T_1$ wytrąca się osad hydratu o nieznanej masie $m_{\\text{os}}$ (lub $n$ molach), ubywa zarówno soli bezwodnej, jak i wody krystalizacyjnej — równanie proporcji do rozpuszczalności $R(T_1)$ zapisujemy wtedy w postaci $\\frac{m_{s,\\text{pocz}} - n \\cdot M_{\\text{bezw}}}{m_{\\text{H}_2\\text{O},\\text{pocz}} - n \\cdot M_{\\text{wody kryst.}}} = \\frac{R(T_1)}{100}$.",
        ],
        workedExamples: [
          {
            title: "Rozcieńczanie stężonego roztworu i przeliczenie Cp → Cm z gęstością",
            taskPrompt:
              "Do $50{,}0\\text{ cm}^3$ wodnego roztworu $\\ce{HNO3}$ o stężeniu $C_{p1} = 63{,}0\\%$ i gęstości $d_1 = 1{,}40\\text{ g/cm}^3$ ($M = 63{,}0\\text{ g/mol}$) dolano $150{,}0\\text{ cm}^3$ wody destylowanej ($d_w = 1{,}00\\text{ g/cm}^3$). Otrzymany roztwór ma gęstość $d_k = 1{,}10\\text{ g/cm}^3$. Oblicz stężenie procentowe $C_{pk}$ i molowe $C_{mk}$ kwasu w otrzymanym roztworze.",
            givenAndEquation:
              "$V_1 = 50{,}0\\text{ cm}^3$, $d_1 = 1{,}40\\text{ g/cm}^3$, $C_{p1} = 63{,}0\\%$, $m_{\\text{H}_2\\text{O}} = 150{,}0\\text{ g}$, $d_k = 1{,}10\\text{ g/cm}^3$; brak addytywności objętości.",
            steps: [
              "Oblicz masę początkowego roztworu kwasu oraz masę czystego $\\ce{HNO3}$: $m_{r1} = 50{,}0 \\cdot 1{,}40 = 70{,}0\\text{ g}$, skąd $m_s = 0{,}630 \\cdot 70{,}0 = 44{,}1\\text{ g}$ ($n_{\\ce{HNO3}} = \\frac{44{,}1}{63{,}0} = 0{,}700\\text{ mol}$).",
              "Wyznacz masę całkowitą roztworu po rozcieńczeniu: $m_{rk} = m_{r1} + m_{\\text{H}_2\\text{O}} = 70{,}0 + 150{,}0 = 220{,}0\\text{ g}$.",
              "Oblicz końcowe stężenie procentowe: $C_{pk} = \\frac{44{,}1\\text{ g}}{220{,}0\\text{ g}} \\cdot 100\\% = 20{,}05\\%$.",
              "Wyznacz rzeczywistą objętość końcową roztworu przez jego gęstość $d_k$ (nie sumuj $50 + 150$!): $V_k = \\frac{220{,}0\\text{ g}}{1{,}10\\text{ g/cm}^3} = 200{,}0\\text{ cm}^3 = 0{,}200\\text{ dm}^3$, stąd $C_{mk} = \\frac{0{,}700\\text{ mol}}{0{,}200\\text{ dm}^3} = 3{,}50\\text{ mol/dm}^3$.",
            ],
            finalAnswer:
              "<strong>Stężenie procentowe wynosi $20{,}05\\%$, a stężenie molowe $3{,}50\\text{ mol/dm}^3$.</strong>",
          },
          {
            title: "Krystalizacja hydratu CuSO₄·5H₂O z bilansem soli i wody",
            taskPrompt:
              "Rozpuszczalność bezwodnego $\\ce{CuSO4}$ wynosi $52{,}5\\text{ g}$ na $100\\text{ g}$ wody w temperaturze $80\\,^\\circ\\text{C}$ oraz $25{,}0\\text{ g}$ na $100\\text{ g}$ wody w temperaturze $25\\,^\\circ\\text{C}$. Oblicz masę pięciowodnego siarczanu(VI) miedzi(II) $\\ce{CuSO4 * 5H2O}$ ($M = 250\\text{ g/mol}$, $M(\\ce{CuSO4}) = 160\\text{ g/mol}$), która wykrystalizuje po ochłodzeniu $305{,}0\\text{ g}$ roztworu nasyconego z $80\\,^\\circ\\text{C}$ do $25\\,^\\circ\\text{C}$.",
            givenAndEquation:
              "$R(80\\,^\\circ\\text{C}) = 52{,}5\\text{ g}/100\\text{ g H}_2\\text{O}$; $R(25\\,^\\circ\\text{C}) = 25{,}0\\text{ g}/100\\text{ g H}_2\\text{O}$; $m_{r,\\text{pocz}} = 305{,}0\\text{ g}$; ubytek przy $n$ molach $\\ce{CuSO4 * 5H2O}$: $160n\\text{ g}$ soli i $90n\\text{ g}$ wody.",
            steps: [
              "Wyznacz skład roztworu nasyconego w $80\\,^\\circ\\text{C}$: na $100\\text{ g}$ wody przypada $52{,}5\\text{ g}$ $\\ce{CuSO4}$, co daje $152{,}5\\text{ g}$ roztworu. W $305{,}0\\text{ g}$ ($2 \\cdot 152{,}5\\text{ g}$) znajduje się $m_{s,\\text{pocz}} = 105{,}0\\text{ g}$ bezwodnego $\\ce{CuSO4}$ i $m_{\\text{H}_2\\text{O},\\text{pocz}} = 200{,}0\\text{ g}$ wody.",
              "Oznacz przez $n$ liczbę moli wykrystalizowanego hydratu $\\ce{CuSO4 * 5H2O}$: wytrącenie osadu zabiera z roztworu $160n$ gramów $\\ce{CuSO4}$ oraz $5 \\cdot 18n = 90n$ gramów wody.",
              "Ułóż równanie nasycenia roztworu macierzystego w $25\\,^\\circ\\text{C}$: $\\frac{105{,}0 - 160n}{200{,}0 - 90n} = \\frac{25{,}0}{100{,}0} = 0{,}25$.",
              "Rozwiąż równanie: $105{,}0 - 160n = 50{,}0 - 22{,}5n \\implies 137{,}5n = 55{,}0 \\implies n = 0{,}400\\text{ mol}$, skąd masa osadu hydratu $m_{\\text{hydrat}} = 0{,}400 \\cdot 250 = 100{,}0\\text{ g}$.",
            ],
            finalAnswer:
              "<strong>Po ochłodzeniu wykrystalizuje $100{,}0\\text{ g}$ hydratu $\\ce{CuSO4 * 5H2O}$</strong> (w roztworze pozostanie $41{,}0\\text{ g}$ $\\ce{CuSO4}$ w $164{,}0\\text{ g}$ wody).",
          },
        ],
        comparisonMatrix: {
          title: "Porównanie metod obliczeniowych w zadaniach z roztworów",
          headers: [
            "Typ operacji",
            "Wielkość zachowana (stała)",
            "Równanie bilansu CKE",
            "Najczęstszy błąd",
          ],
          rows: [
            [
              "Przeliczenie $C_p \\leftrightarrow C_m$",
              "Skład próbki $1\\text{ dm}^3$",
              "$m_r = 1000 \\cdot d$, $C_m = \\frac{C_p \\cdot d \\cdot 10}{M}$",
              "Pominięcie gęstości $d$ lub pomyłka czynnika $10$",
            ],
            [
              "Mieszanie dwóch roztworów",
              "Masa substancji $m_s$ i masa $m_r$",
              "$C_{p1} m_{r1} + C_{p2} m_{r2} = C_{pk}(m_{r1} + m_{r2})$",
              "Sumowanie objętości $V_1 + V_2$ mimo kontrakcji",
            ],
            [
              "Odparowanie części wody",
              "Masa substancji $m_s$",
              "$C_{pk} = \\frac{m_s}{m_{r,\\text{pocz}} - m_{\\text{H}_2\\text{O},\\text{odp}}} \\cdot 100\\%$",
              "Odjęcie odparowanej wody tylko od $m_w$ bez zmiany $m_r$",
            ],
            [
              "Rozpuszczanie hydratu",
              "Liczba moli soli bezwodnej",
              "$m_s = n_{\\text{hydrat}} \\cdot M_{\\text{bezw}}$, woda kryst. $\\to$ rozpuszczalnik",
              "Przyjęcie masy całego hydratu jako masy $m_s$",
            ],
            [
              "Krystalizacja hydratu przy chłodzeniu",
              "Stosunek $R(T_1)/100$ w roztworze",
              "$\\frac{m_{s,\\text{pocz}} - 160n}{m_{w,\\text{pocz}} - 90n} = \\frac{R(T_1)}{100}$",
              "Nieuwzględnienie wody krystalizacyjnej zabranej w osadzie",
            ],
          ],
          caption:
            "Zestawienie bilansów masy i rozpuszczalności obowiązujących w zadaniach rachunkowych CKE.",
        },
        methodologyBox: {
          title:
            "Doświadczalne badanie wpływu temperatury na stan nasycenia roztworu azotanu(V) potasu",
          scenario:
            "Uczeń przygotował dwie probówki zawierające identyczne ilości klarownego, nasyconego w $50\\,^\\circ\\text{C}$ roztworu $\\ce{KNO3}$ ($R_{50\\,^\\circ\\text{C}} = 85\\text{ g}/100\\text{ g H}_2\\text{O}$, $R_{15\\,^\\circ\\text{C}} = 26\\text{ g}/100\\text{ g H}_2\\text{O}$). Probówkę 1 pozostawił w łaźni wodnej o temperaturze $50\\,^\\circ\\text{C}$, a probówkę 2 umieścił w zlewce z wodą i lodem ($15\\,^\\circ\\text{C}$) na 10 minut.",
          researchProblem:
            "Czy obniżenie temperatury nasyconego roztworu azotanu(V) potasu powoduje krystalizację części rozpuszczonej soli?",
          hypothesis:
            "Obniżenie temperatury nasyconego roztworu azotanu(V) potasu powoduje wytrącenie się stałego osadu $\\ce{KNO3}$ ze względu na spadek jego rozpuszczalności wraz ze spadkiem temperatury.",
          independentVariable:
            "Temperatura układu (pozostawienie w $50\\,^\\circ\\text{C}$ vs ochłodzenie do $15\\,^\\circ\\text{C}$).",
          dependentVariable:
            "Pojawienie się białego, krystalicznego osadu na dnie probówki (obserwacja) oraz masa wykrystalizowanej soli.",
          controlSetup:
            "Probówka 1 utrzymywana w stałej temperaturze $50\\,^\\circ\\text{C}$ o identycznej objętości i stężeniu początkowym roztworu $\\ce{KNO3}$.",
          expectedConclusion:
            "Obserwacja: w probówce 1 roztwór pozostaje klarowny i bezbarwny, natomiast w probówce 2 wytrąca się biały, krystaliczny osad. Wniosek: rozpuszczalność $\\ce{KNO3}$ w wodzie maleje wraz ze spadkiem temperatury, dlatego roztwór w $15\\,^\\circ\\text{C}$ staje się przesycony względem nadmiaru soli i następuje krystalizacja.",
        },
        keyTakeaways: [
          "Przyjmuj próbkę $1\\text{ dm}^3 = 1000\\text{ cm}^3$ roztworu ($m_r = 1000 \\cdot d\\text{ [g/cm}^3\\text{]}$), aby nigdy nie pomylić współczynnika $10$ w przeliczaniu $C_p \\leftrightarrow C_m$.",
          "Wartość rozpuszczalności $R$ dotyczy zawsze $100\\text{ g}$ czystej wody, dlatego stężenie procentowe roztworu nasyconego wynosi $\\frac{R}{100 + R} \\cdot 100\\%$.",
          "Dla hydratów typu $\\ce{CuSO4 * 5H2O}$ przy rozpuszczaniu woda krystalizacyjna przechodzi do rozpuszczalnika, a przy krystalizacji hydratu ubywa z roztworu w proporcji stechiometrycznej.",
          "Objętości roztworów o różnych stężeniach nie są addytywne — bilansuj zawsze masy roztworów oraz mole lub masy substancji, a na końcu dziel przez $d_k$.",
          "Przy odparowaniu wody masa substancji rozpuszczonej $m_s$ pozostaje niezmienna (o ile roztwór nie przekroczy stanu nasycenia), natomiast masa roztworu $m_r$ maleje o masę odparowanej wody.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Po rozpuszczeniu 25 g CuSO₄·5H₂O w 75 g wody stężenie procentowe roztworu wynosi Cp = 25 / 100 · 100% = 25%.",
            correctAnswer:
              "<strong>Stężenie procentowe soli wyraża się w przeliczeniu na substancję bezwodną</strong>: w $25\\text{ g}$ hydratu $\\ce{CuSO4 * 5H2O}$ ($M = 250\\text{ g/mol}$) znajduje się $16\\text{ g}$ bezwodnego $\\ce{CuSO4}$ ($M = 160\\text{ g/mol}$) oraz $9\\text{ g}$ wody krystalizacyjnej, więc $C_p = \\frac{16}{100} \\cdot 100\\% = 16\\%$.",
            examinerReason:
              "Klucz CKE wymaga wyrażenia stężenia procentowego soli na substancję bezwodną (chyba że treść wprost pyta o stężenie w przeliczeniu na hydrat).",
          },
          {
            wrongAnswer:
              "Po ochłodzeniu gorącego roztworu nasyconego masę wykrystalizowanego osadu hydratu odejmujemy wyłącznie od masy soli bezwodnej, zostawiając początkową masę wody.",
            correctAnswer:
              "<strong>Wytrącenie krystalohydratu obniża zarówno masę soli bezwodnej, jak i masę wody w roztworze nasyconym</strong> — każda cząsteczka osadu wiąże wodę krystalizacyjną i wyprowadza ją z fazy ciekłej.",
            examinerReason:
              "Pominięcie ubytku wody krystalizacyjnej w mianowniku proporcji rozpuszczalności daje błędny wynik końcowy (0 pkt za etap obliczeniowy).",
          },
          {
            wrongAnswer:
              "Po zmieszaniu 100 cm³ 96-procentowego kwasu siarkowego(VI) ze 100 cm³ wody objętość końcowa wynosi dokładnie 200 cm³.",
            correctAnswer:
              "<strong>Objętości roztworów nie są addytywne ze względu na kontrakcję objętości</strong> — mieszanie $\\ce{H2SO4}$ z wodą zmniejsza łączną objętość poniżej $200\\text{ cm}^3$, dlatego $V_k$ należy obliczyć z całkowitej masy i końcowej gęstości $d_k$.",
            examinerReason:
              "Założenie addytywności objętości przy mieszaniu stężonych elektrolitów lub alkoholi z wodą jest częstą pułapką w zadaniach z gęstością.",
          },
          {
            wrongAnswer:
              "Aby obliczyć masę wody, którą trzeba odparować z 200 g 10-procentowego roztworu, aby uzyskać roztwór 20-procentowy, wystarczy odparować 10% masy wody, czyli 20 g.",
            correctAnswer:
              "<strong>Masa substancji rozpuszczonej $m_s = 20\\text{ g}$ pozostaje stała</strong>, więc masa końcowego roztworu 20-procentowego musi wynosić $m_{rk} = \\frac{20\\text{ g}}{0{,}20} = 100\\text{ g}$, co oznacza konieczność odparowania $200 - 100 = 100\\text{ g}$ wody.",
            examinerReason:
              "Błędne operowanie różnicą procentów zamiast bilansem stałej masy substancji rozpuszczonej $m_s$.",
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
            id: "chem-m5-l1-tf-2",
            type: "tf",
            statement:
              "Jeżeli w temperaturze 40 °C rozpuszczalność pewnej soli wynosi 60 g na 100 g wody, to stężenie procentowe jej roztworu nasyconego w tej temperaturze jest równe 60%.",
            isTrue: false,
            explanation:
              "Fałsz — rozpuszczalność 60 g dotyczy 100 g wody, więc całkowita masa roztworu nasyconego wynosi 160 g, a stężenie procentowe Cp = (60 / 160) · 100% = 37,5%.",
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
              "W 50 °C na 100 g wody przypada 80 g KNO₃, co tworzy 180 g roztworu nasyconego. W 360 g tego roztworu znajduje się więc <strong>160 g KNO₃ i 200 g wody</strong>. W 20 °C w 200 g wody może rozpuścić się maksymalnie 2 · 32 g = 64 g KNO₃. Po oziębieniu wykrystalizuje <strong>160 g − 64 g = 96 g KNO₃</strong>.",
            rubricChecklist: [
              "wyznaczono masy KNO₃ (160 g) i wody (200 g) w 360 g roztworu nasyconego w 50 °C",
              "obliczono maksymalną masę KNO₃ rozpuszczalną w 200 g wody w 20 °C (64 g)",
              "obliczono prawidłową masę wykrystalizowanego osadu (96 g)",
            ],
          },
          {
            id: "chem-m5-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Ile gramów wody należy odparować z 400 g 15-procentowego roztworu NaCl, aby otrzymać roztwór o stężeniu 25%?",
            modelAnswer:
              "Masa czystego NaCl w roztworze początkowym wynosi $m_s = 0{,}15 \\cdot 400\\text{ g} = 60{,}0\\text{ g}$ i nie zmienia się podczas odparowania wody. Masa roztworu końcowego o stężeniu $25\\%$ wynosi <strong>$m_{rk} = \\frac{60{,}0\\text{ g}}{0{,}25} = 240{,}0\\text{ g}$</strong>, zatem należy odparować <strong>$400{,}0\\text{ g} - 240{,}0\\text{ g} = 160{,}0\\text{ g}$ wody</strong>.",
            rubricChecklist: [
              "obliczono stałą masę substancji rozpuszczonej NaCl (60,0 g)",
              "wyznaczono masę końcową roztworu 25-procentowego (240,0 g)",
              "obliczono masę odparowanej wody (160,0 g)",
            ],
          },
          {
            id: "chem-m5-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Oblicz stężenie molowe wodnego roztworu kwasu siarkowego(VI) o stężeniu procentowym 49,0% i gęstości d = 1,39 g/cm³ (M(H₂SO₄) = 98,0 g/mol). Podaj wynik z dokładnością do dwóch miejsc po przecinku.",
            modelAnswer:
              "Zakładamy próbkę $V = 1{,}00\\text{ dm}^3 = 1000\\text{ cm}^3$ roztworu, której masa wynosi <strong>$m_r = 1000 \\cdot 1{,}39 = 1390\\text{ g}$</strong>. Masa czystego $\\ce{H2SO4}$ w tej objętości to $m_s = 0{,}490 \\cdot 1390 = 681{,}1\\text{ g}$, co odpowiada $n = \\frac{681{,}1}{98{,}0} = 6{,}95\\text{ mol}$. Stąd <strong>stężenie molowe wynosi $C_m = 6{,}95\\text{ mol/dm}^3$</strong>.",
            rubricChecklist: [
              "wyznaczono masę 1 dm³ roztworu (1390 g) z gęstości",
              "obliczono masę czystego kwasu (681,1 g) i liczbę moli (6,95 mol)",
              "podano prawidłową wartość stężenia molowego 6,95 mol/dm³",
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
        estimatedMinutes: 19,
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
          "Porównanie definicji Arrheniusa, Brønsteda–Lowry'ego i Lewisa, sprzężone pary kwas–zasada i jony amfiprotyczne, stopniowa dysocjacja kwasów wieloprotonowych oraz ilościowe prawo rozcieńczeń Ostwalda z kontrolą przybliżenia c₀/K ≥ 400.",
        coreExplanation: [
          "Klasyfikacja kwasowo-zasadowa na maturze rozszerzonej obejmuje trzy teorie o rosnącym zakresie ogólności. <strong>Teoria Arrheniusa</strong> ogranicza się wyłącznie do roztworów wodnych: kwas dostarcza jonów $\\ce{H+}$, a zasada jonów $\\ce{OH-}$. <strong>Teoria Brønsteda–Lowry'ego</strong> definiuje kwas jako donora protonu $\\ce{H+}$, a zasadę jako akceptora protonu, dzięki czemu tłumaczy zasadowość amoniaku ($\\ce{NH3 + H2O <=> NH4+ + OH-}$) oraz reakcje niewodne (np. w ciekłym amoniaku). Wskazuje też drobiny <strong>amfiprotyczne</strong> (np. $\\ce{H2O}$, $\\ce{HCO3-}$, $\\ce{H2PO4-}$, $\\ce{HS-}$), które wobec silniejszego kwasu przyjmują proton, a wobec silniejszej zasady go oddają. Najszersza <strong>teoria Lewisa</strong> opisuje reakcje bez udziału protonu: <strong>kwas Lewisa</strong> jest akceptorem pary elektronowej (ma pusty orbital, np. $\\ce{BF3}$, $\\ce{AlCl3}$, $\\ce{Fe^3+}$, $\\ce{Cu^2+}$, $\\ce{H+}$), a <strong>zasada Lewisa</strong> jest donorem wolnej pary elektronowej ($\\ce{NH3}$, $\\ce{H2O}$, $\\ce{Cl-}$, $\\ce{OH-}$), tworząc wiązanie koordynacyjne.",
          "W każdej reakcji protolizy Brønsteda–Lowry'ego biorą udział dwie <strong>sprzężone pary kwas–zasada</strong> różniące się dokładnie jednym protonem $\\ce{H+}$ (np. $\\ce{CH3COOH / CH3COO-}$ oraz $\\ce{H3O+ / H2O}$). W roztworze wodnym w temperaturze $25\\,^\\circ\\text{C}$ dla każdej sprzężonej pary spełniona jest zależność $K_a \\cdot K_b = K_w = 1{,}0 \\cdot 10^{-14}$: im mocniejszy kwas, tym słabsza sprzężona z nim zasada, a stan równowagi reakcji protolizy zawsze przesuwa się w stronę powstania słabszego kwasu i słabszej zasady (np. $\\ce{CH3COO- + HCl -> CH3COOH + Cl-}$).",
          "$$[Prawo rozcieńczeń Ostwalda i dysocjacja stopniowa | α ≤ 5% ⇒ c₀/K ≥ 400]K_a = \\frac{\\alpha^2 \\cdot c_0}{1 - \\alpha}, \\qquad K_a \\cdot K_b = K_w, \\qquad K_{a1}(\\ce{H3PO4}) \\gg K_{a2}(\\ce{H2PO4-}) \\gg K_{a3}(\\ce{HPO4^2-})$$",
          "<strong>Kwasy wieloprotonowe</strong> (np. $\\ce{H3PO4}$, $\\ce{H2SO3}$, $\\ce{H2S}$, $\\ce{H2CO3}$) dysocjują w wodzie <strong>stopniowo</strong>, a wartości kolejnych stałych dysocjacji maleją o kilka rzędów wielkości ($K_{a1} \\gg K_{a2} \\gg K_{a3}$). Wynika to z przyciągania elektrostatycznego: oderwanie dodatnio naładowanego protonu $\\ce{H+}$ od ujemnie naładowanego anionu $\\ce{H2PO4-}$ lub tym bardziej podwójnie ujemnego $\\ce{HPO4^2-}$ wymaga znacznie większego nakładu energii niż od obojętnej cząsteczki $\\ce{H3PO4}$. W konsekwencji w roztworze samego kwasu wieloprotonowego stężenie $\\ce{H3O+}$ zależy niemal wyłącznie od pierwszego etapu dysocjacji.",
          "<strong>Prawo rozcieńczeń Ostwalda</strong> wiąże stałą dysocjacji $K_a$ (lub $K_b$) słabego elektrolitu ze stopniem dysocjacji $\\alpha = \\frac{n_{\\text{zdys}}}{n_0}$ i stężeniem początkowym $c_0$: $K_a = \\frac{c_0 \\alpha^2}{1 - \\alpha}$. Gdy spełnione jest kryterium <strong>$\\frac{c_0}{K} \\ge 400$</strong> ($\\alpha \\le 5\\%$), mianownik $1 - \\alpha \\approx 1$ i można stosować postać uproszczoną $\\alpha \\approx \\sqrt{\\frac{K}{c_0}}$; w przeciwnym razie ($\\frac{c_0}{K} \\lt 400$) obowiązkowe jest rozwiązanie <strong>pełnego równania kwadratowego</strong> $c_0\\alpha^2 + K\\alpha - K = 0$. Z prawa Ostwalda wynika także reguła CKE: rozcieńczanie słabego elektrolitu zwiększa $\\alpha$ (rzadsze zderzenia rekombinacyjne jonów), lecz nigdy nie zmienia wartości stałej $K_a$ w stałej temperaturze.",
        ],
        workedExamples: [
          {
            title: "Prawo Ostwalda z kontrolą warunku c₀/Ka ≥ 400 oraz obliczenie Kb",
            taskPrompt:
              "Oblicz stopień dysocjacji $\\alpha$ kwasu octowego $\\ce{CH3COOH}$ ($K_a = 1{,}8 \\cdot 10^{-5}$ w $25\\,^\\circ\\text{C}$) w roztworze o stężeniu $c_0 = 0{,}20\\text{ mol/dm}^3$ oraz wyznacz stałą zasadowości $K_b$ jonu octanowego $\\ce{CH3COO-}$ w tej samej temperaturze.",
            givenAndEquation:
              "$c_0 = 0{,}20\\text{ mol/dm}^3$, $K_a = 1{,}8 \\cdot 10^{-5}$, $K_w = 1{,}0 \\cdot 10^{-14}$; $\\ce{CH3COOH + H2O <=> CH3COO- + H3O+}$.",
            steps: [
              "Sprawdź warunek stosowalności uproszczenia Ostwalda: $\\frac{c_0}{K_a} = \\frac{0{,}20}{1{,}8 \\cdot 10^{-5}} \\approx 1{,}11 \\cdot 10^4 \\ge 400$, więc przybliżenie $1 - \\alpha \\approx 1$ jest w pełni uprawnione.",
              "Oblicz stopień dysocjacji ze wzoru uproszczonego: $\\alpha \\approx \\sqrt{\\frac{K_a}{c_0}} = \\sqrt{\\frac{1{,}8 \\cdot 10^{-5}}{0{,}20}} = \\sqrt{9{,}0 \\cdot 10^{-5}} = 9{,}49 \\cdot 10^{-3} \\approx 0{,}95\\%$.",
              "Wyznacz stałą zasadowości $K_b$ sprzężonego anionu $\\ce{CH3COO-}$ ze związku $K_a \\cdot K_b = K_w$: $K_b = \\frac{1{,}0 \\cdot 10^{-14}}{1{,}8 \\cdot 10^{-5}} \\approx 5{,}56 \\cdot 10^{-10}$.",
            ],
            finalAnswer:
              "<strong>Stopień dysocjacji $\\alpha \\approx 0{,}95\\%$ ($9{,}49 \\cdot 10^{-3}$), a stała zasadowości $K_b(\\ce{CH3COO-}) \\approx 5{,}56 \\cdot 10^{-10}$.</strong>",
          },
          {
            title: "Prawo Ostwalda bez uproszczenia — pełne równanie kwadratowe",
            taskPrompt:
              "Oblicz stopień dysocjacji $\\alpha$ oraz stężenie molowe jonów $\\ce{H3O+}$ w roztworze kwasu mrówkowego $\\ce{HCOOH}$ ($K_a = 1{,}8 \\cdot 10^{-4}$) o stężeniu początkowym $c_0 = 0{,}010\\text{ mol/dm}^3$ w temperaturze $25\\,^\\circ\\text{C}$.",
            givenAndEquation:
              "$c_0 = 0{,}010\\text{ mol/dm}^3$, $K_a = 1{,}8 \\cdot 10^{-4}$; $\\ce{HCOOH + H2O <=> HCOO- + H3O+}$.",
            steps: [
              "Sprawdź kryterium przybliżenia: $\\frac{c_0}{K_a} = \\frac{0{,}010}{1{,}8 \\cdot 10^{-4}} \\approx 55{,}6 \\lt 400$ — uproszczenie $1 - \\alpha \\approx 1$ wprowadziłoby zbyt duży błąd, należy rozwiązać pełne równanie kwadratowe.",
              "Podstaw $x = [\\ce{H3O+}] = c_0 \\alpha$ do dokładnego wyrażenia na stałą: $\\frac{x^2}{0{,}010 - x} = 1{,}8 \\cdot 10^{-4} \\implies x^2 + 1{,}8 \\cdot 10^{-4} x - 1{,}8 \\cdot 10^{-6} = 0$.",
              "Oblicz wyróżnik i dodatni pierwiastek: $\\Delta = (1{,}8 \\cdot 10^{-4})^2 + 4 \\cdot 1{,}8 \\cdot 10^{-6} = 7{,}2324 \\cdot 10^{-6}$, skąd $\\sqrt{\\Delta} \\approx 2{,}689 \\cdot 10^{-3}$ oraz $x = \\frac{-1{,}8 \\cdot 10^{-4} + 2{,}689 \\cdot 10^{-3}}{2} \\approx 1{,}255 \\cdot 10^{-3}\\text{ mol/dm}^3$.",
              "Wyznacz stopień dysocjacji: $\\alpha = \\frac{x}{c_0} = \\frac{1{,}255 \\cdot 10^{-3}}{0{,}010} = 0{,}1255 = 12{,}55\\%$ (zwróć uwagę, że $\\alpha > 5\\%$).",
            ],
            finalAnswer:
              "<strong>Stężenie $[\\ce{H3O+}] \\approx 1{,}26 \\cdot 10^{-3}\\text{ mol/dm}^3$, a stopień dysocjacji $\\alpha \\approx 12{,}6\\%$.</strong>",
          },
        ],
        comparisonMatrix: {
          title: "Porównanie trzech teorii kwasów i zasad według wymagań CKE",
          headers: [
            "Teoria",
            "Definicja kwasu",
            "Definicja zasady",
            "Zakres i typowy przykład CKE",
          ],
          rows: [
            [
              "Arrheniusa",
              "Dysocjuje w wodzie z odszczepieniem $\\ce{H+}$",
              "Dysocjuje w wodzie z odszczepieniem $\\ce{OH-}$",
              "Wyłącznie roztwory wodne ($\\ce{HCl}$, $\\ce{NaOH}$)",
            ],
            [
              "Brønsteda–Lowry'ego (pary)",
              "Donor protonu $\\ce{H+}$",
              "Akceptor protonu $\\ce{H+}$",
              "Protoliza w wodzie i rozpuszczalnikach niewodnych ($\\ce{NH3 + H2O <=> NH4+ + OH-}$)",
            ],
            [
              "Brønsteda–Lowry'ego (amfiprotyczność)",
              "Oddaje $\\ce{H+}$ mocniejszej zasadzie",
              "Pobiera $\\ce{H+}$ od mocniejszego kwasu",
              "Jony $\\ce{HCO3-}$, $\\ce{H2PO4-}$, $\\ce{HS-}$ oraz woda $\\ce{H2O}$",
            ],
            [
              "Lewisa",
              "Akceptor pary elektronowej (luka oktetowa)",
              "Donor wolnej pary elektronowej",
              "Reakcje bez protonów: $\\ce{BF3 + NH3 -> F3B<-NH3}$, kompleksy $\\ce{[Cu(NH3)4]^2+}$",
            ],
          ],
          caption:
            "Każdy kwas Arrheniusa jest kwasem Brønsteda, a każdy kwas Brønsteda (jako donor $\\ce{H+}$) mieści się w definicji Lewisa — zależność odwrotna nie zachodzi.",
        },
        methodologyBox: {
          title:
            "Badanie przesunięcia równowagi dysocjacji słabego kwasu po dodaniu wspólnego jonu",
          scenario:
            "Do dwóch probówek wlano po $5\\text{ cm}^3$ wodnego roztworu kwasu octowego o stężeniu $0{,}10\\text{ mol/dm}^3$ i dodano po 2 krople oranżu metylowego (zakres zmiany barwy pH $3{,}1$ czerwony – $4{,}4$ żółty). Probówkę 1 pozostawiono bez dodatków, a do probówki 2 wsypano niewielką ilość stałego octanu sodu $\\ce{CH3COONa}$ i wymieszano.",
          researchProblem:
            "Jak dodatek soli zawierającej wspólny anion octanowy wpływa na położenie równowagi dysocjacji kwasu octowego i pH roztworu?",
          hypothesis:
            "Dodatek stałego octanu sodu cofa dysocjację kwasu octowego zgodnie z regułą przekory i podnosi pH roztworu.",
          independentVariable:
            "Obecność dodatkowego źródła anionów $\\ce{CH3COO-}$ (dodatek stałego $\\ce{CH3COONa}$ do probówki 2).",
          dependentVariable:
            "Barwa roztworu wobec oranżu metylowego oraz stężenie jonów $\\ce{H3O+}$ (wartość pH).",
          controlSetup:
            "Probówka 1 z takim samym roztworem $\\ce{CH3COOH}$ i wskaźnikiem bez dodatku $\\ce{CH3COONa}$ w tej samej temperaturze.",
          expectedConclusion:
            "Obserwacja: roztwór w probówce 1 pozostaje czerwony/czerwonopomarańczowy, natomiast w probówce 2 zmienia barwę na żółtą. Wniosek: nadmiar anionów $\\ce{CH3COO-}$ przesuwa równowagę $\\ce{CH3COOH + H2O <=> CH3COO- + H3O+}$ w lewo (zmniejsza $\\alpha$ i $[\\ce{H3O+}]$, zwiększając pH), przy czym stała $K_a$ w stałej temperaturze nie ulega zmianie.",
        },
        keyTakeaways: [
          "Sprzężona para Brønsteda (np. $\\ce{H2PO4- / HPO4^2-}$) różni się dokładnie jednym protonem $\\ce{H+}$; iloczyn $K_a \\cdot K_b = K_w = 10^{-14}$ ($25\\,^\\circ\\text{C}$).",
          "Kwas Lewisa to akceptor pary elektronowej z pustym orbitalem ($\\ce{BF3}$, $\\ce{AlCl3}$, kationy metali bloku $d$), a zasada Lewisa to donor wolnej pary ($\\ce{NH3}$, $\\ce{H2O}$, $\\ce{OH-}$).",
          "Dla kwasów wieloprotonowych $K_{a1} \\gg K_{a2} \\gg K_{a3}$; w obliczeniach pH roztworu samego $\\ce{H3PO4}$ lub $\\ce{H2CO3}$ decyduje praktycznie pierwszy etap dysocjacji.",
          "Przed uproszczeniem prawa Ostwalda zawsze sprawdź $\\frac{c_0}{K} \\ge 400$; gdy iloraz jest mniejszy od $400$, rozwiąż pełne równanie kwadratowe $c_0\\alpha^2 + K\\alpha - K = 0$.",
          "Rozcieńczanie słabego elektrolitu zwiększa stopień dysocjacji $\\alpha$, ale wartość stałej $K_a$ pozostaje niezmienna w stałej temperaturze.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Rozcieńczenie wodnego roztworu kwasu octowego powoduje wzrost stopnia dysocjacji α oraz wzrost stałej dysocjacji Ka.",
            correctAnswer:
              "<strong>Rozcieńczenie roztworu zwiększa wyłącznie stopień dysocjacji $\\alpha$</strong> (zgodnie z prawem Ostwalda), natomiast <strong>stała dysocjacji $K_a$ w stałej temperaturze pozostaje stała</strong>.",
            examinerReason:
              "Stałe równowagi (Ka, Kb, Kc, Kw) są funkcjami wyłącznie temperatury — zmiana stężenia początkowego c₀ nie wpływa na wartość Ka.",
          },
          {
            wrongAnswer:
              "Chlorek glinu AlCl₃ i trójfluorek boru BF₃ nie mogą pełnić roli kwasów, ponieważ ich cząsteczki nie zawierają atomów wodoru.",
            correctAnswer:
              "<strong>Według teorii Lewisa $\\ce{AlCl3}$ i $\\ce{BF3}$ są kwasami (akceptorami par elektronowych)</strong> z uwagi na pusty orbital walencyjny atomu centralnego, mimo że nie są donorami protonów w sensie Brønsteda ani Arrheniusa.",
            examinerReason:
              "Zadania maturalne często sprawdzają rozróżnienie definicji Lewisa (para elektronowa) od definicji protonowych (Arrhenius, Brønsted–Lowry).",
          },
          {
            wrongAnswer:
              "W roztworze kwasu ortofosforowego(V) H₃PO₄ o stężeniu 0,1 mol/dm³ stężenie jonów H₃O⁺ jest trzy razy większe od stężenia zdysocjowanych cząsteczek i wynosi ok. 0,3 mol/dm³.",
            correctAnswer:
              "<strong>Kwas $\\ce{H3PO4}$ jest słabym kwasem dysocjującym stopniowo ($K_{a1} \\gg K_{a2} \\gg K_{a3}$)</strong>, dlatego w roztworze dominują niezdysocjowane cząsteczki $\\ce{H3PO4}$ i jony $\\ce{H2PO4-}$ z I etapu, a $[\\ce{H3O+}]$ jest znacznie mniejsze niż $0{,}1\\text{ mol/dm}^3$.",
            examinerReason:
              "Mylenie dysocjacji słabego kwasu wieloprotonowego z całkowitą dysocjacją w trzech etapach naraz.",
          },
          {
            wrongAnswer:
              "Sprzężoną zasadą z jonem H₂PO₄⁻ w reakcji z wodą jest jon PO₄³⁻.",
            correctAnswer:
              "<strong>Sprzężona para kwas–zasada Brønsteda różni się dokładnie jednym protonem $\\ce{H+}$</strong> — po oddaniu jednego protonu $\\ce{H2PO4-}$ przekształca się w zasadę $\\ce{HPO4^2-}$ (a po przyjęciu jednego protonu w kwas $\\ce{H3PO4}$).",
            examinerReason:
              "Pominięcie jednego stopnia protolizy między $\\ce{H2PO4-}$ a $\\ce{PO4^3-}$ (różnica wynosi 2 protony).",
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
            id: "chem-m5-l2-tf-2",
            type: "tf",
            statement:
              "W kwasach wieloprotonowych takich jak H₂S czy H₃PO₄ wartość pierwszej stałej dysocjacji Ka1 jest zawsze znacznie większa niż drugiej stałej Ka2, ponieważ trudniej oderwać proton H⁺ od ujemnie naładowanego anionu.",
            isTrue: true,
            explanation:
              "Prawda — oderwanie dodatniego jonu H⁺ od anionu (np. HS⁻ lub H₂PO₄⁻) wymaga pokonania silniejszego przyciągania elektrostatycznego niż w przypadku obojętnej cząsteczki.",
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
              "Atom boru w cząsteczce $\\ce{BF3}$ ma niepełny oktet (pusty orbital walencyjny $2p$) i pełni rolę <strong>kwasu Lewisa (akceptora pary elektronowej)</strong>, natomiast atom azotu w cząsteczce $\\ce{NH3}$ dysponuje wolną parą elektronową i jest <strong>zasadą Lewisa (donorem pary)</strong>, tworząc z borem wiązanie koordynacyjne.",
            rubricChecklist: [
              "wskazano BF₃ jako kwas Lewisa (akceptor pary elektronowej / pusty orbital atomu boru)",
              "wskazano NH₃ jako zasadę Lewisa (donor wolnej pary elektronowej atomu azotu)",
              "powiązano oddziaływanie z utworzeniem wiązania koordynacyjnego między N a B",
            ],
          },
          {
            id: "chem-m5-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Napisz dwa równania reakcji jonowych (z wodą lub jonami OH⁻ i H₃O⁺) potwierdzające amfiprotyczny charakter jonu wodorowęglanowego HCO₃⁻ w teorii Brønsteda–Lowry'ego oraz wskaż w każdym równaniu sprzężoną z nim drobinę.",
            modelAnswer:
              "1) Jako kwas Brønsteda (donor protonu): $\\ce{HCO3- + OH- <=> CO3^2- + H2O}$ — sprzężoną zasadą jest <strong>anion węglanowy $\\ce{CO3^2-}$</strong>. 2) Jako zasada Brønsteda (akceptor protonu): $\\ce{HCO3- + H3O+ <=> H2CO3 + H2O}$ — sprzężonym kwasem jest <strong>kwas węglowy $\\ce{H2CO3}$</strong> (rozpadający się częściowo na $\\ce{CO2 + H2O}$).",
            rubricChecklist: [
              "zapisano równanie oddania protonu przez HCO₃⁻ (powstanie CO₃²⁻)",
              "zapisano równanie przyjęcia protonu przez HCO₃⁻ (powstanie H₂CO₃ lub CO₂ + H₂O)",
              "wskazano poprawnie sprzężone drobiny CO₃²⁻ oraz H₂CO₃",
            ],
          },
          {
            id: "chem-m5-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Stała dysocjacji słabego kwasu jednoprotonowego HX w 25 °C wynosi Ka = 4,0 · 10⁻⁴. Oblicz stopień dysocjacji α tego kwasu w roztworze o stężeniu c₀ = 0,025 mol/dm³, sprawdzając uprzednio warunek stosowalności uproszczenia Ostwalda.",
            modelAnswer:
              "Sprawdzenie warunku: $c_0 / K_a = 0{,}025 / (4{,}0 \\cdot 10^{-4}) = 62{,}5 \\lt 400$, więc <strong>nie wolno stosować przybliżenia</strong> i trzeba rozwiązać pełne równanie kwadratowe $\\frac{c_0 \\alpha^2}{1 - \\alpha} = K_a \\implies 0{,}025\\alpha^2 + 4{,}0 \\cdot 10^{-4}\\alpha - 4{,}0 \\cdot 10^{-4} = 0$. Dzieląc przez $0{,}025$: $\\alpha^2 + 0{,}016\\alpha - 0{,}016 = 0$, $\\Delta = 2{,}56 \\cdot 10^{-4} + 0{,}064 = 0{,}064256$, $\\sqrt{\\Delta} \\approx 0{,}2535$, skąd <strong>$\\alpha = \\frac{-0{,}016 + 0{,}2535}{2} \\approx 0{,}119$ ($11{,}9\\%$)</strong>.",
            rubricChecklist: [
              "sprawdzono warunek c₀ / Ka = 62,5 < 400 i wykluczono wzór uproszczony",
              "zapisano dokładne równanie kwadratowe z mianownikiem (1 − α)",
              "wyznaczono poprawny stopień dysocjacji α ≈ 0,119 (11,9%)",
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
        estimatedMinutes: 20,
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
          "Termodynamika autoprotolizy wody (wzrost Kw z temperaturą), pH mocnych kwasów i zasad (w tym H₂SO₄ i Ba(OH)₂), kontrola c₀/K ≥ 400 vs równanie kwadratowe, reguły rozcieńczania oraz bilans zobojętniania z nadmiarem reagenta.",
        coreExplanation: [
          "Autoprotoliza wody $\\ce{2 H2O(l) <=> H3O+(aq) + OH-(aq)}$ jest reakcją <strong>endotermiczną</strong> ($\\Delta H > 0$), dlatego zgodnie z regułą przekory <strong>iloczyn jonowy wody $K_w = [\\ce{H3O+}][\\ce{OH-}]$</strong> rośnie wraz ze wzrostem temperatury. W $25\\,^\\circ\\text{C}$ wynosi $K_w = 1{,}0 \\cdot 10^{-14}$ ($\\text{pH} + \\text{pOH} = 14$, punkt obojętny $[\\ce{H3O+}] = [\\ce{OH-}] = 10^{-7}$, czyli $\\text{pH} = 7$). W wyższej temperaturze (np. w $50\\,^\\circ\\text{C}$, gdzie $K_w \\approx 5{,}5 \\cdot 10^{-14}$) w czystej wodzie nadal zachodzi równość $[\\ce{H3O+}] = [\\ce{OH-}] = \\sqrt{K_w} \\approx 2{,}35 \\cdot 10^{-7}\\text{ mol/dm}^3$, więc <strong>odczyn pozostaje obojętny</strong>, mimo że odczyt wynosi $\\text{pH} \\approx 6{,}63 \\lt 7$!",
          "Dla <strong>mocnych kwasów</strong> jednoprotonowych ($\\ce{HCl}$, $\\ce{HBr}$, $\\ce{HI}$, $\\ce{HNO3}$, $\\ce{HClO4}$) przy $c_k \\ge 10^{-6}\\text{ mol/dm}^3$ przyjmujemy $[\\ce{H3O+}] = c_k$ oraz $\\text{pH} = -\\log[\\ce{H3O+}]$. W mocnych zasadach dwuwodorotlenowych ($\\ce{Ba(OH)2}$, $\\ce{Sr(OH)2}$) trzeba uwzględnić stechiometrię dysocjacji: $[\\ce{OH-}] = 2 \\cdot c_z$, skąd $\\text{pOH} = -\\log(2c_z)$ i $\\text{pH} = 14 - \\text{pOH}$. Dla $\\ce{H2SO4}$ pamiętaj, że całkowicie dysocjuje wyłącznie pierwszy stopień ($K_{a1} \\gg 1$), natomiast drugi stopień ($\\ce{HSO4- + H2O <=> SO4^2- + H3O+}$, $K_{a2} \\approx 1{,}0 \\cdot 10^{-2}$) jest umiarkowanie słaby — przy skrajnie niskich stężeniach oba etapy dają prawie $2c_k$, lecz dla umiarkowanych stężeń ($0{,}1\\text{ mol/dm}^3$) trzeba użyć $K_{a2}$. Przy skrajnym rozcieńczeniu mocnego kwasu ($c_k \\le 10^{-6}$) wkład autoprotolizy wody jest istotny: z równania elektroobojętności $[\\ce{H3O+}] = c_k + \\frac{K_w}{[\\ce{H3O+}]}$ wynika, że rozcieńczony kwas zawsze ma $\\text{pH} \\lt 7$.",
          "$$[Obliczanie pH słabych elektrolitów i równowaga wody | c₀/K ≥ 400]K_a = \\frac{[\\ce{H3O+}]^2}{c_0 - [\\ce{H3O+}]} \\quad \\xrightarrow{c_0 / K_a \\ge 400} \\quad [\\ce{H3O+}] \\approx \\sqrt{K_a \\cdot c_0}, \\qquad [\\ce{H3O+}][\\ce{OH-}] = K_w(T)$$",
          "W zadaniach na <strong>pH słabego kwasu lub słabej zasady</strong> pierwszym krokiem ocenianym w kluczu CKE jest kontrola warunku $\\alpha \\le 5\\%$ ($\\frac{c_0}{K} \\ge 400$). Jeśli iloraz jest mniejszy od $400$ (np. $0{,}020\\text{ mol/dm}^3$ $\\ce{HF}$ przy $K_a = 6{,}8 \\cdot 10^{-4}$ daje $\\frac{c_0}{K_a} \\approx 29{,}4$), wzór pierwiastkowy zawodzi i musisz rozwiązać pełne równanie kwadratowe $[\\ce{H3O+}]^2 + K_a[\\ce{H3O+}] - K_a c_0 = 0$. Zapamiętaj też różnicę przy <strong>rozcieńczaniu</strong>: 10-krotne rozcieńczenie mocnego kwasu podnosi pH o $1$ jednostkę, natomiast dla słabego kwasu (w zakresie $c_0/K_a \\ge 400$, gdzie $[\\ce{H3O+}] \\propto \\sqrt{c_0}$) wzrost pH o $1$ wymaga rozcieńczenia aż <strong>100-krotnego</strong> (10-krotne rozcieńczenie podnosi pH jedynie o $0{,}5$).",
          "W zadaniach z <strong>zobojętniania kwasu i zasady</strong> oraz analizy krzywej miareczkowania zawsze licz najpierw liczbę moli jonów $\\ce{H3O+}$ i $\\ce{OH-}$ ($n = C_m \\cdot V$). W <strong>punkcie równoważnikowym (PR)</strong> zachodzi $n_{\\ce{H3O+}} = n_{\\ce{OH-}}$: dla mocnego kwasu i mocnej zasady $\\text{pH}_{\\text{PR}} = 7{,}0$ ($25\\,^\\circ\\text{C}$). Gdy jeden ze składników użyto w nadmiarze, o odczynie po reakcji decyduje nadmiarowy jon $\\Delta n = |n_{\\ce{H3O+}} - n_{\\ce{OH-}}|$, którego stężenie wyznaczasz dzieląc $\\Delta n$ przez <strong>całkowitą objętość mieszaniny $V_1 + V_2$</strong>!",
        ],
        workedExamples: [
          {
            title: "Mieszanie mocnego kwasu i mocnej zasady z nadmiarem reagenta",
            taskPrompt:
              "Zmieszano $40{,}0\\text{ cm}^3$ wodnego roztworu $\\ce{HCl}$ o stężeniu $0{,}15\\text{ mol/dm}^3$ z $60{,}0\\text{ cm}^3$ wodnego roztworu $\\ce{Ba(OH)2}$ o stężeniu $0{,}040\\text{ mol/dm}^3$ w temperaturze $25\\,^\\circ\\text{C}$. Oblicz pH otrzymanego roztworu (załóż addytywność objętości tych rozcieńczonych roztworów wodnych).",
            givenAndEquation:
              "$V_1 = 0{,}040\\text{ dm}^3$, $c_1 = 0{,}15\\text{ mol/dm}^3$; $V_2 = 0{,}060\\text{ dm}^3$, $c_2 = 0{,}040\\text{ mol/dm}^3$; $\\ce{H3O+(aq) + OH-(aq) -> 2 H2O(l)}$.",
            steps: [
              "Oblicz początkową liczbę moli jonów $\\ce{H3O+}$ i $\\ce{OH-}$: $n(\\ce{H3O+}) = 0{,}040 \\cdot 0{,}15 = 6{,}0 \\cdot 10^{-3}\\text{ mol}$ ($6{,}0\\text{ mmol}$); ponieważ z 1 mola $\\ce{Ba(OH)2}$ powstają 2 mole $\\ce{OH-}$, $n(\\ce{OH-}) = 2 \\cdot 0{,}060 \\cdot 0{,}040 = 4{,}8 \\cdot 10^{-3}\\text{ mol}$ ($4{,}8\\text{ mmol}$).",
              "Zidentyfikuj nadmiar reagenta: $n(\\ce{H3O+}) \\gt n(\\ce{OH-})$, więc po całkowitym zobojętnieniu w roztworze pozostaje nadmiar $\\Delta n(\\ce{H3O+}) = 6{,}0 - 4{,}8 = 1{,}2\\text{ mmol} = 1{,}2 \\cdot 10^{-3}\\text{ mol}$.",
              "Oblicz końcowe stężenie jonów oksoniowych w sumarycznej objętości $V_k = 40{,}0 + 60{,}0 = 100{,}0\\text{ cm}^3 = 0{,}100\\text{ dm}^3$: $[\\ce{H3O+}] = \\frac{1{,}2 \\cdot 10^{-3}\\text{ mol}}{0{,}100\\text{ dm}^3} = 0{,}012\\text{ mol/dm}^3$.",
              "Wyznacz pH roztworu: $\\text{pH} = -\\log(0{,}012) \\approx 1{,}92$.",
            ],
            finalAnswer:
              "<strong>Otrzymany roztwór ma odczyn kwasowy o wartości $\\text{pH} \\approx 1{,}92$.</strong>",
          },
          {
            title: "pH słabego kwasu z równania kwadratowego oraz wpływ rozcieńczania",
            taskPrompt:
              "Oblicz pH wodnego roztworu kwasu fluorowodorowego $\\ce{HF}$ ($K_a = 6{,}8 \\cdot 10^{-4}$) o stężeniu $c_0 = 0{,}020\\text{ mol/dm}^3$ w temperaturze $25\\,^\\circ\\text{C}$, a następnie oblicz stężenie, do jakiego należałoby rozcieńczyć kwas octowy ($K_a = 1{,}8 \\cdot 10^{-5}$, $c_0 = 0{,}10\\text{ mol/dm}^3$), aby jego pH wzrosło o $1{,}0$ jednostkę.",
            givenAndEquation:
              "$c_0(\\ce{HF}) = 0{,}020\\text{ mol/dm}^3$, $K_a(\\ce{HF}) = 6{,}8 \\cdot 10^{-4}$; dla $\\ce{CH3COOH}$ przy $c_0/K_a \\ge 400$: $[\\ce{H3O+}] = \\sqrt{K_a c_0}$.",
            steps: [
              "Dla $\\ce{HF}$ sprawdź warunek przybliżenia: $\\frac{c_0}{K_a} = \\frac{0{,}020}{6{,}8 \\cdot 10^{-4}} \\approx 29{,}4 \\lt 400$, więc konieczne jest równanie kwadratowe $x^2 + 6{,}8 \\cdot 10^{-4} x - 1{,}36 \\cdot 10^{-5} = 0$.",
              "Wyznacz $x = [\\ce{H3O+}]$: $\\Delta = (6{,}8 \\cdot 10^{-4})^2 + 4 \\cdot 1{,}36 \\cdot 10^{-5} \\approx 5{,}486 \\cdot 10^{-5}$, $\\sqrt{\\Delta} \\approx 7{,}407 \\cdot 10^{-3}$, skąd $x = \\frac{-6{,}8 \\cdot 10^{-4} + 7{,}407 \\cdot 10^{-3}}{2} \\approx 3{,}36 \\cdot 10^{-3}\\text{ mol/dm}^3$ i $\\text{pH}(\\ce{HF}) = -\\log(3{,}36 \\cdot 10^{-3}) \\approx 2{,}47$.",
              "Dla $0{,}10\\text{ mol/dm}^3$ $\\ce{CH3COOH}$: początkowo $[\\ce{H3O+}]_1 = \\sqrt{1{,}8 \\cdot 10^{-5} \\cdot 0{,}10} = 1{,}34 \\cdot 10^{-3}\\text{ mol/dm}^3$ ($\\text{pH}_1 = 2{,}87$). Wzrost pH o $1{,}0$ oznacza 10-krotny spadek $[\\ce{H3O+}]$ do $1{,}34 \\cdot 10^{-4}\\text{ mol/dm}^3$, co z zależności $[\\ce{H3O+}] = \\sqrt{K_a c}$ wymaga $100$-krotnego spadku $c_0$, czyli rozcieńczenia do $c_k = 0{,}0010\\text{ mol/dm}^3$ (sprawdzenie: $c_k/K_a = 55{,}6 \\lt 400$ pokazuje ponadto na granicy, że w bardzo dużym rozcieńczeniu dokładne pH jest nieco wyższe niż ze wzoru uproszczonego).",
            ],
            finalAnswer:
              "<strong>Roztwór $0{,}020\\text{ mol/dm}^3$ $\\ce{HF}$ ma $\\text{pH} \\approx 2{,}47$, a wzrost pH słabego kwasu o $1$ jednostkę wymaga ok. $100$-krotnego rozcieńczenia.</strong>",
          },
        ],
        comparisonMatrix: {
          title: "Algorytm wyznaczania pH dla różnych typów roztworów wodnych (25 °C)",
          headers: [
            "Rodzaj roztworu",
            "Warunek stosowalności",
            "Wzór na [H₃O⁺] lub [OH⁻]",
            "Zmiana pH przy 10× rozcieńczeniu",
          ],
          rows: [
            [
              "Mocny kwas jednoprotonowy",
              "$c_k \\ge 10^{-6}\\text{ mol/dm}^3$",
              "$[\\ce{H3O+}] = c_k$",
              "$\\Delta\\text{pH} = +1{,}0$",
            ],
            [
              "Mocna zasada typu $\\ce{Ba(OH)2}$",
              "$c_z \\ge 10^{-6}\\text{ mol/dm}^3$",
              "$[\\ce{OH-}] = 2 \\cdot c_z$, $\\text{pH} = 14 - \\text{pOH}$",
              "$\\Delta\\text{pH} = -1{,}0$",
            ],
            [
              "Słaby kwas ($c_0/K_a \\ge 400$)",
              "$\\alpha \\le 5\\%$",
              "$[\\ce{H3O+}] = \\sqrt{K_a \\cdot c_0}$",
              "$\\Delta\\text{pH} \\approx +0{,}5$",
            ],
            [
              "Słaby kwas ($c_0/K_a \\lt 400$)",
              "$\\alpha \\gt 5\\%$",
              "$x^2 + K_a x - K_a c_0 = 0$",
              "$0{,}5 \\lt \\Delta\\text{pH} \\lt 1{,}0$",
            ],
            [
              "Skrajnie rozcieńczony kwas ($10^{-8}$)",
              "$c_k \\le 10^{-6}\\text{ mol/dm}^3$",
              "$[\\ce{H3O+}]^2 - c_k[\\ce{H3O+}] - K_w = 0$",
              "Zbliża się do $\\text{pH} = 7{,}0$ od dołu",
            ],
          ],
          caption:
            "Zestawienie warunków obliczeniowych pH w $25\\,^\\circ\\text{C}$ ($K_w = 1{,}0 \\cdot 10^{-14}$).",
        },
        methodologyBox: {
          title:
            "Doświadczalne odróżnienie roztworu mocnego i słabego kwasu o tym samym stężeniu molowym",
          scenario:
            "W dwóch nieoznakowanych zlewkach znajdują się wodne roztwory kwasu solnego $\\ce{HCl}$ oraz kwasu octowego $\\ce{CH3COOH}$ o jednakowym stężeniu molowym $0{,}10\\text{ mol/dm}^3$. Uczeń przeprowadził pomiar pH skalibrowanym pH-metrem w temperaturze $25\\,^\\circ\\text{C}$ (Probówka 1 vs Probówka 2), a następnie do obu probówek wrzucił identyczne wstążki oczyszczonego magnezu.",
          researchProblem:
            "Czy roztwory mocnego i słabego kwasu o identycznym stężeniu molowym różnią się stężeniem jonów $\\ce{H3O+}$ oraz szybkością reakcji z magnezem?",
          hypothesis:
            "Roztwór kwasu solnego o stężeniu $0{,}10\\text{ mol/dm}^3$ ma niższe pH i szybciej reaguje z magnezem niż równomolowy roztwór kwasu octowego z powodu całkowitej dysocjacji elektrolitycznej $\\ce{HCl}$.",
          independentVariable:
            "Moc użytego kwasu ($\\ce{HCl}$ mocny elektrolit vs $\\ce{CH3COOH}$ słaby elektrolit) przy stałym stężeniu $0{,}10\\text{ mol/dm}^3$.",
          dependentVariable:
            "Wartość pH roztworu oraz intensywność wydzielania pęcherzyków wodoru na powierzchni magnezu.",
          controlSetup:
            "Identyczne objętości obu kwasów o jednakowym stężeniu molowym $0{,}10\\text{ mol/dm}^3$, ta sama temperatura i identyczna powierzchnia wstążek magnezu.",
          expectedConclusion:
            "Obserwacja: pH roztworu $\\ce{HCl}$ wynosi $1{,}0$, a $\\ce{CH3COOH}$ ok. $2{,}9$; w probówce z $\\ce{HCl}$ pęcherzyki bezbarwnego gazu wydzielają się znacznie gwałtowniej. Wniosek: kwas solny dysocjuje całkowicie, dostarczając ok. 75-krotnie wyższego stężenia jonów $\\ce{H3O+}$ niż słabo zdysocjowany kwas octowy.",
        },
        keyTakeaways: [
          "W temperaturze innej niż $25\\,^\\circ\\text{C}$ wartość $K_w$ się zmienia (rośnie wraz z $T$), więc roztwór obojętny ($[\\ce{H3O+}] = [\\ce{OH-}]$) w $T \\gt 25\\,^\\circ\\text{C}$ ma $\\text{pH} \\lt 7$.",
          "Dla $\\ce{Ba(OH)2}$ stężenie jonów wodorotlenowych wynosi $2 \\cdot c_0$, więc $\\text{pOH} = -\\log(2 \\cdot c_0)$, a $\\text{pH} = 14 - \\text{pOH}$ (w $25\\,^\\circ\\text{C}$).",
          "Przed użyciem wzoru $[\\ce{H3O+}] = \\sqrt{K_a \\cdot c_0}$ zawsze oblicz i zapisz iloraz $\\frac{c_0}{K_a} \\ge 400$; poniżej $400$ rozwiąż pełne równanie kwadratowe.",
          "Aby podnieść pH słabego kwasu o $1$ jednostkę (w zakresie prawa uproszczonego), musisz rozcieńczyć roztwór aż $100$-krotnie, a mocnego kwasu tylko $10$-krotnie.",
          "Po zmieszaniu kwasu z zasadą w nadmiarze o pH końcowym decyduje nadmiar moli jonów $\\ce{H3O+}$ lub $\\ce{OH-}$ podzielony przez sumaryczną objętość $V_1 + V_2$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Wodny roztwór HCl o stężeniu 10⁻⁸ mol/dm³ ma pH = −log(10⁻⁸) = 8, czyli odczyn zasadowy.",
            correctAnswer:
              "Przy stężeniu $\\ce{HCl}$ równym $10^{-8}\\text{ mol/dm}^3$ <strong>wkład jonów $\\ce{H3O+}$ z autoprotolizy wody ($\\sim 10^{-7}\\text{ mol/dm}^3$) dominuje</strong>, więc $[\\ce{H3O+}] \\approx 1{,}05 \\cdot 10^{-7}\\text{ mol/dm}^3$, a $\\text{pH} \\approx 6{,}98$ (lekko kwasowe).",
            examinerReason:
              "Rozcieńczanie kwasu wodą może zbliżyć pH do 7, ale nigdy nie przekroczy granicy odczynu obojętnego w 25 °C.",
          },
          {
            wrongAnswer:
              "Dla 0,02 mol/dm³ kwasu HF (Ka = 6,8·10⁻⁴) można od razu policzyć [H₃O⁺] = √(Ka · c₀) = 3,69·10⁻³ mol/dm³.",
            correctAnswer:
              "<strong>Stosunek $c_0 / K_a \\approx 29{,}4 \\lt 400$ ($\\alpha \\approx 17\\% \\gt 5\\%$) wyklucza wzór uproszczony</strong>, więc należy rozwiązać pełne równanie kwadratowe $x^2 + K_a x - K_a c_0 = 0$, co daje $[\\ce{H3O+}] \\approx 3{,}36 \\cdot 10^{-3}\\text{ mol/dm}^3$ ($\\text{pH} \\approx 2{,}47$).",
            examinerReason:
              "Brak weryfikacji warunku stosowalności wzoru uproszczonego powoduje błąd rachunkowy wykraczający poza widełki tolerancji klucza CKE.",
          },
          {
            wrongAnswer:
              "Czysta woda o temperaturze 60 °C ma pH = 6,51, co oznacza, że po ogrzaniu staje się roztworem o odczynie kwasowym.",
            correctAnswer:
              "<strong>W czystej wodzie zawsze zachodzi $[\\ce{H3O+}] = [\\ce{OH-}]$, więc w $60\\,^\\circ\\text{C}$ odczyn nadal jest obojętny</strong> — spadek pH poniżej $7$ wynika wyłącznie ze wzrostu stałej endotermicznej autoprotolizy $K_w$ wraz z temperaturą.",
            examinerReason:
              "Utożsamianie odczynu roztworu z liczbą 7 zamiast z równością stężeń $[\\ce{H3O+}] = [\\ce{OH-}]$ niezależnie od temperatury.",
          },
          {
            wrongAnswer:
              "Aby pH wodnego roztworu kwasu mrówkowego wzrosło o 1 jednostkę, wystarczy rozcieńczyć roztwór 10-krotnie wodą destylowaną.",
            correctAnswer:
              "<strong>Dla słabych kwasów ($c_0/K_a \\ge 400$) $[\\ce{H3O+}]$ jest proporcjonalne do $\\sqrt{c_0}$</strong>, więc 10-krotne rozcieńczenie podnosi pH tylko o ok. $0{,}5$ jednostki, a wzrost o $1{,}0$ wymaga $100$-krotnego rozcieńczenia.",
            examinerReason:
              "Przenoszenie reguły rozcieńczania mocnych elektrolitów ($\\Delta\\text{pH} = 1$ przy $10\\times$) na słabe elektrolity.",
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
            id: "chem-m5-l3-tf-2",
            type: "tf",
            statement:
              "Wraz ze wzrostem temperatury czystej wody jej iloczyn jonowy Kw rośnie, a pH punktu obojętnego staje się mniejsze od 7,0 przy zachowaniu odczynu obojętnego.",
            isTrue: true,
            explanation:
              "Prawda — autoprotoliza wody jest endotermiczna, więc wzrost T zwiększa zarówno [H₃O⁺], jak i [OH⁻] w równym stopniu (odczyn nadal obojętny, [H₃O⁺] = [OH⁻] > 10⁻⁷, stąd pH < 7).",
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
              "Sprawdzenie warunku przybliżenia: $c_0 / K_a = 0{,}020 / (6{,}8 \\cdot 10^{-4}) \\approx 29{,}4 \\lt 400$, więc <strong>nie można stosować wzoru uproszczonego i należy rozwiązać równanie kwadratowe</strong>. Z równania $x^2 + 6{,}8\\cdot 10^{-4}x - 1{,}36\\cdot 10^{-5} = 0$ otrzymujemy $\\Delta \\approx 5{,}486\\cdot 10^{-5}$, $\\sqrt{\\Delta} \\approx 7{,}407\\cdot 10^{-3}$ oraz <strong>$x = [\\ce{H3O+}] \\approx 3{,}36\\cdot 10^{-3}\\text{ mol/dm}^3$, skąd $\\text{pH} \\approx 2{,}47$</strong>.",
            rubricChecklist: [
              "sprawdzono warunek c₀ / Ka < 400 i wykluczono wzór uproszczony",
              "zapisano i rozwiązano pełne równanie kwadratowe dla równowagi dysocjacji HF",
              "obliczono [H₃O⁺] ≈ 3,36·10⁻³ mol/dm³ oraz pH ≈ 2,47",
            ],
          },
          {
            id: "chem-m5-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zmieszano 50 cm³ roztworu NaOH o stężeniu 0,20 mol/dm³ z 50 cm³ roztworu HNO₃ o stężeniu 0,10 mol/dm³ w 25 °C. Oblicz pH otrzymanego roztworu.",
            modelAnswer:
              "Liczba moli jonów: $n(\\ce{OH-}) = 0{,}050 \\cdot 0{,}20 = 0{,}010\\text{ mol}$ oraz $n(\\ce{H3O+}) = 0{,}050 \\cdot 0{,}10 = 0{,}0050\\text{ mol}$. Po zobojętnieniu pozostaje nadmiar zasady: <strong>$\\Delta n(\\ce{OH-}) = 0{,}0050\\text{ mol}$</strong> w objętości całkowitej $V_k = 0{,}100\\text{ dm}^3$, więc $[\\ce{OH-}] = 0{,}050\\text{ mol/dm}^3$, $\\text{pOH} = -\\log(0{,}050) \\approx 1{,}30$ oraz <strong>$\\text{pH} = 14 - 1{,}30 = 12{,}70$</strong>.",
            rubricChecklist: [
              "obliczono początkowe mole OH⁻ (0,010 mol) oraz H₃O⁺ (0,0050 mol)",
              "wyznaczono nadmiar jonów OH⁻ w całkowitej objętości 0,100 dm³ ([OH⁻] = 0,050 mol/dm³)",
              "prawidłowo przeliczono pOH (1,30) i podano końcowe pH = 12,70",
            ],
          },
          {
            id: "chem-m5-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "W temperaturze 80 °C iloczyn jonowy wody wynosi Kw = 2,5 · 10⁻¹³. Wyjaśnij, jaki odczyn ma czysta woda w tej temperaturze, i oblicz jej pH.",
            modelAnswer:
              "Czysta woda w $80\\,^\\circ\\text{C}$ ma <strong>odczyn obojętny</strong>, ponieważ stężenia jonów są równe: $[\\ce{H3O+}] = [\\ce{OH-}] = \\sqrt{K_w} = \\sqrt{2{,}5 \\cdot 10^{-13}} = 5{,}0 \\cdot 10^{-7}\\text{ mol/dm}^3$. Wartość pH wynosi więc <strong>$\\text{pH} = -\\log(5{,}0 \\cdot 10^{-7}) \\approx 6{,}30$</strong>.",
            rubricChecklist: [
              "wskazano jednoznacznie odczyn obojętny mimo pH < 7 (równość [H₃O⁺] = [OH⁻])",
              "obliczono [H₃O⁺] = √Kw = 5,0 · 10⁻⁷ mol/dm³",
              "obliczono prawidłowo wartość pH ≈ 6,30",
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
        estimatedMinutes: 22,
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
          "Jonowe równania hydrolizy soli (w tym akwakompleksy Al³⁺ i Fe³⁺ oraz wyjaśnienie braku hydrolizy NaCl), równanie Hendersona–Hasselbalcha dla buforów, dobór wskaźników miareczkowania oraz iloczyn rozpuszczalności Kso i efekt wspólnego jonu.",
        coreExplanation: [
          "W <strong>hydrolizie soli</strong> (będącej w istocie reakcją protolizy jonów z wodą) reagują wyłącznie jony pochodzące od słabych elektrolitów, dlatego zapisujemy ją wyłącznie w formie jonowej skróconej ze strzałką równowagi $\\rightleftharpoons$, bez jonów widmowych ($\\ce{Na+}$, $\\ce{K+}$, $\\ce{Cl-}$, $\\ce{NO3-}$). Sole mocnych zasad i słabych kwasów ($\\ce{CH3COONa}$, $\\ce{Na2CO3}$, $\\ce{KCN}$) dają <strong>odczyn zasadowy</strong> ($\\ce{CH3COO- + H2O <=> CH3COOH + OH-}$), a sole mocnych kwasów i słabych zasad ($\\ce{NH4Cl}$, $\\ce{AlCl3}$, $\\ce{Fe(NO3)3}$) dają <strong>odczyn kwasowy</strong> ($\\ce{NH4+ + H2O <=> NH3 * H2O + H+}$, a dla silnie polaryzujących kationów trójwartościowych przez akwakompleks: $\\ce{[Al(H2O)6]^3+ + H2O <=> [Al(OH)(H2O)5]^2+ + H3O+}$). Sole mocnych kwasów i mocnych zasad (np. $\\ce{NaCl}$, $\\ce{KNO3}$) <strong>nie ulegają hydrolizie</strong> ($\\text{pH} = 7$ w $25\\,^\\circ\\text{C}$), gdyż anion $\\ce{Cl-}$ jest skrajnie słabą zasadą sprzężoną z mocnym $\\ce{HCl}$ ($K_b \\approx 0$), a duży jednododatni kation $\\ce{Na+}$ niemal nie polaryzuje wiązań $\\ce{O–H}$ w otoczce hydratacyjnej.",
          "<strong>Roztwór buforowy</strong> (sprzężona para: słaby kwas i jego sól z mocną zasadą, np. $\\ce{CH3COOH / CH3COONa}$, lub słaba zasada i jej sól z mocnym kwasem, np. $\\ce{NH3 * H2O / NH4Cl}$) utrzymuje niemal stałe pH zarówno podczas umiarkowanego rozcieńczania, jak i po dodaniu niewielkich ilości mocnego kwasu (wiązanie $\\ce{H3O+}$ przez składnik zasadowy $\\ce{A- + H3O+ -> HA + H2O}$) lub mocnej zasady (wiązanie $\\ce{OH-}$ przez składnik kwasowy $\\ce{HA + OH- -> A- + H2O}$). Największą pojemność buforową bufor osiąga przy składzie równomolowym ($[\\ce{A-}] = [\\ce{HA}]$, gdzie $\\text{pH} = \\text{p}K_a$).",
          "$$[Bufor Hendersona–Hasselbalcha oraz iloczyn rozpuszczalności Kso | Formuła 2023]\\text{pH} = \\text{p}K_a + \\log\\frac{[\\ce{A-}]}{[\\ce{HA}]}, \\qquad K_{\\text{so}}(\\ce{M_aX_b}) = [\\ce{M^{b+}}]^a [\\ce{X^{a-}}]^b = a^a b^b S^{a+b}$$",
          "W <strong>miareczkowaniu alkacymetrycznym</strong> dobór wskaźnika zależy ściśle od pH roztworu soli powstającej w <strong>punkcie równoważnikowym (PR)</strong>: przy miareczkowaniu słabego kwasu mocną zasadą ($\\ce{CH3COOH + NaOH}$) w PR powstaje zasadowy roztwór $\\ce{CH3COONa}$ ($\\text{pH}_{\\text{PR}} \\gt 7$), więc skok przypada w zakresie zmiany barwy <strong>fenoloftaleiny</strong> ($\\text{pH } 8{,}2–10{,}0$, zmiana z bezbarwnej na malinową). Przy miareczkowaniu słabej zasady mocnym kwasem ($\\ce{NH3 * H2O + HCl}$) w PR roztwór $\\ce{NH4Cl}$ ma $\\text{pH}_{\\text{PR}} \\lt 7$, co wymaga użycia <strong>oranżu metylowego</strong> ($\\text{pH } 3{,}1–4{,}4$, zmiana z żółtej na czerwoną). Ponadto w połowie miareczkowania słabego kwasu mocną zasadą ($V = \\frac{1}{2}V_{\\text{PR}}$) powstaje bufor o równym stężeniu $[\\ce{HA}] = [\\ce{A-}]$, gdzie zachodzi $\\text{pH} = \\text{p}K_a$.",
          "<strong>Iloczyn rozpuszczalności $K_{\\text{so}}$</strong> (stały w stałej temperaturze) wyraża stan równowagi między trudno rozpuszczalną solą a jej nasyconym roztworem. Powiązanie z rozpuszczalnością molową $S$ [mol/dm³] zależy od stechiometrii: dla typu $\\ce{AB}$ ($\\ce{AgCl}$) $K_{\\text{so}} = S^2$, dla $\\ce{AB2}$ lub $\\ce{A2B}$ ($\\ce{PbI2}$, $\\ce{Ag2CrO4}$) $K_{\\text{so}} = 4S^3$, a dla $\\ce{AB3}$ ($\\ce{Al(OH)3}$) $K_{\\text{so}} = 27S^4$. Oceniając strącanie po zmieszaniu dwóch roztworów, najpierw przelicz stężenia obu jonów na <strong>całkowitą objętość $V_1 + V_2$</strong>, oblicz chwilowy iloczyn stężeń jonów $I_j$ i porównaj z tablicowym $K_{\\text{so}}$: osad powstaje wyłącznie wtedy, gdy <strong>$I_j \\gt K_{\\text{so}}$</strong>. Dodatek wspólnego jonu (np. $\\ce{NaCl}$ do nasyconego roztworu $\\ce{AgCl}$) cofa równowagę dysocjacji osadu i wyraźnie obniża jego rozpuszczalność molową $S$.",
        ],
        workedExamples: [
          {
            title: "Bufor octanowy (Henderson–Hasselbalch) i dodatek mocnej zasady",
            taskPrompt:
              "Zmieszano $100\\text{ cm}^3$ roztworu $\\ce{CH3COOH}$ ($0{,}20\\text{ mol/dm}^3$, $\\text{p}K_a = 4{,}76$) z $100\\text{ cm}^3$ roztworu $\\ce{CH3COONa}$ ($0{,}20\\text{ mol/dm}^3$). Oblicz pH buforu początkowego oraz pH tego buforu po dodaniu $0{,}0020\\text{ mola}$ stałego $\\ce{NaOH}$ (pomiń zmianę objętości).",
            givenAndEquation:
              "$n_0(\\ce{CH3COOH}) = 0{,}020\\text{ mol}$, $n_0(\\ce{CH3COO-}) = 0{,}020\\text{ mol}$, $\\text{p}K_a = 4{,}76$; $\\ce{CH3COOH + OH- -> CH3COO- + H2O}$.",
            steps: [
              "Wyznacz pH buforu wyjściowego: ponieważ $n(\\ce{A-}) = n(\\ce{HA}) = 0{,}020\\text{ mol}$ w tej samej objętości, iloraz $\\frac{[\\ce{A-}]}{[\\ce{HA}]} = 1$, więc $\\text{pH}_0 = \\text{p}K_a + \\log(1) = 4{,}76$.",
              "Przeprowadź bilans moli po dodaniu $0{,}0020\\text{ mol}$ $\\ce{NaOH}$: mocna zasada zobojętnia kwas octowy, wytwarzając równoważną liczbę moli jonów octanowych: $n(\\ce{HA}) = 0{,}020 - 0{,}0020 = 0{,}018\\text{ mol}$ oraz $n(\\ce{A-}) = 0{,}020 + 0{,}0020 = 0{,}022\\text{ mol}$.",
              "Podstaw nowe proporcje (objętość jest wspólna dla obu składników) do równania Hendersona–Hasselbalcha: $\\text{pH} = 4{,}76 + \\log\\frac{0{,}022}{0{,}018} = 4{,}76 + \\log(1{,}222) = 4{,}76 + 0{,}09 = 4{,}85$.",
            ],
            finalAnswer:
              "<strong>Bufor wyjściowy ma $\\text{pH} = 4{,}76$, a po dodaniu $\\ce{NaOH}$ pH wzrasta jedynie do $4{,}85$</strong> (wzrost o zaledwie $0{,}09$ jednostki).",
          },
          {
            title: "Warunek strącenia osadu Ag₂CrO₄ (Ij > Kso) i efekt wspólnego jonu dla AgCl",
            taskPrompt:
              "Do $100\\text{ cm}^3$ roztworu $\\ce{AgNO3}$ o stężeniu $2{,}0 \\cdot 10^{-4}\\text{ mol/dm}^3$ dolano $100\\text{ cm}^3$ roztworu $\\ce{K2CrO4}$ o stężeniu $4{,}0 \\cdot 10^{-5}\\text{ mol/dm}^3$ ($K_{\\text{so}}(\\ce{Ag2CrO4}) = 1{,}1 \\cdot 10^{-12}$). Rozstrzygnij, czy wytrąci się osad $\\ce{Ag2CrO4}$. Następnie oblicz rozpuszczalność molową $\\ce{AgCl}$ ($K_{\\text{so}} = 1{,}8 \\cdot 10^{-10}$) w roztworze $\\ce{NaCl}$ o stężeniu $0{,}010\\text{ mol/dm}^3$.",
            givenAndEquation:
              "$V_k = 200\\text{ cm}^3$; $\\ce{Ag2CrO4(s) <=> 2 Ag+(aq) + CrO4^2-(aq)}$; $K_{\\text{so}}(\\ce{AgCl}) = [\\ce{Ag+}][\\ce{Cl-}] = 1{,}8 \\cdot 10^{-10}$.",
            steps: [
              "Przelicz stężenia jonów po zmieszaniu (dwukrotny wzrost objętości do $200\\text{ cm}^3$): $[\\ce{Ag+}] = 1{,}0 \\cdot 10^{-4}\\text{ mol/dm}^3$ oraz $[\\ce{CrO4^2-}] = 2{,}0 \\cdot 10^{-5}\\text{ mol/dm}^3$.",
              "Oblicz chwilowy iloczyn stężeń jonów (z kwadratem przy $[\\ce{Ag+}]$!): $I_j = [\\ce{Ag+}]^2 [\\ce{CrO4^2-}] = (1{,}0 \\cdot 10^{-4})^2 \\cdot (2{,}0 \\cdot 10^{-5}) = 2{,}0 \\cdot 10^{-13}$.",
              "Porównaj z $K_{\\text{so}}$: ponieważ $I_j = 2{,}0 \\cdot 10^{-13} \\lt K_{\\text{so}} = 1{,}1 \\cdot 10^{-12}$, osad $\\ce{Ag2CrO4}$ nie wytrąci się.",
              "Dla $\\ce{AgCl}$ w $0{,}010\\text{ mol/dm}^3$ $\\ce{NaCl}$: $[\\ce{Cl-}] = 0{,}010 + S \\approx 0{,}010\\text{ mol/dm}^3$, stąd $S = [\\ce{Ag+}] = \\frac{1{,}8 \\cdot 10^{-10}}{0{,}010} = 1{,}8 \\cdot 10^{-8}\\text{ mol/dm}^3$ (spadek ponad 700-krotny wobec czystej wody!).",
            ],
            finalAnswer:
              "<strong>Osad $\\ce{Ag2CrO4}$ nie wytrąci się ($I_j \\lt K_{\\text{so}}$), a rozpuszczalność $\\ce{AgCl}$ w $0{,}010\\text{ mol/dm}^3$ $\\ce{NaCl}$ spada do $1{,}8 \\cdot 10^{-8}\\text{ mol/dm}^3$.</strong>",
          },
        ],
        comparisonMatrix: {
          title: "Hydroliza soli, dobór wskaźników miareczkowania i typy Kso",
          headers: [
            "Układ / Sól",
            "Charakter i równanie równowagi",
            "Odczyn / Punkt PR",
            "Wskaźnik lub zależność Kso(S)",
          ],
          rows: [
            [
              "$\\ce{CH3COONa}$ (słaby kwas + mocna zasada)",
              "$\\ce{CH3COO- + H2O <=> CH3COOH + OH-}$",
              "Zasadowy ($\\text{pH} \\gt 7$)",
              "Fenoloftaleina (w miareczkowaniu $\\ce{CH3COOH + NaOH}$)",
            ],
            [
              "$\\ce{NH4Cl}$ (mocny kwas + słaba zasada)",
              "$\\ce{NH4+ + H2O <=> NH3 * H2O + H+}$",
              "Kwasowy ($\\text{pH} \\lt 7$)",
              "Oranż metylowy (w miareczkowaniu $\\ce{NH3 + HCl}$)",
            ],
            [
              "$\\ce{AlCl3}$ (kation trójwartościowy)",
              "$\\ce{[Al(H2O)6]^3+ + H2O <=> [Al(OH)(H2O)5]^2+ + H3O+}$",
              "Wyraźnie kwasowy ($\\text{pH} \\lt 7$)",
              "Silna polaryzacja wiązania $\\ce{O–H}$ w otoczce wodnej",
            ],
            [
              "$\\ce{NaCl}$, $\\ce{KNO3}$ (mocne oba)",
              "Brak reakcji z wodą ($K_b(\\ce{Cl-}) \\approx 0$)",
              "Obojętny ($\\text{pH} = 7$ w $25\\,^\\circ\\text{C}$)",
              "Błękit bromotymolowy (w miareczkowaniu $\\ce{HCl + NaOH}$)",
            ],
            [
              "Sole trudno rozpuszczalne ($\\ce{AgCl}$ / $\\ce{Ag2CrO4}$)",
              "$\\ce{M_aX_b(s) <=> a M^{b+} + b X^{a-}}$",
              "Osad powstaje dla $I_j \\gt K_{\\text{so}}$",
              "$K_{\\text{so}}(\\ce{AB}) = S^2$; $K_{\\text{so}}(\\ce{A2B}) = 4S^3$",
            ],
          ],
          caption:
            "Zestawienie zapisów jonowych hydrolizy, doboru wskaźników oraz typów stechiometrycznych $K_{\\text{so}}$.",
        },
        methodologyBox: {
          title:
            "Porównanie odporności buforu octanowego i czystej wody na dodatek mocnego kwasu",
          scenario:
            "Do probówki 1 wlano $10\\text{ cm}^3$ buforu octanowego ($0{,}2\\text{ mol/dm}^3$ $\\ce{CH3COOH}$ + $0{,}2\\text{ mol/dm}^3$ $\\ce{CH3COONa}$, $\\text{pH} \\approx 4{,}76$), a do probówki 2 wlano $10\\text{ cm}^3$ niebuforowanego roztworu $\\ce{NaCl}$ o tym samym pH wyjściowym, dodając do obu probówek po 3 krople błękitu bromofenolowego (żółty przy $\\text{pH} \\lt 3{,}0$, fioletowy przy $\\text{pH} \\gt 4{,}6$). Następnie do każdej probówki wkroplono po $0{,}5\\text{ cm}^3$ roztworu $\\ce{HCl}$ o stężeniu $0{,}10\\text{ mol/dm}^3$.",
          researchProblem:
            "Czy roztwór buforu octanowego przeciwdziała gwałtownej zmianie pH po wprowadzeniu niewielkiej porcji mocnego kwasu?",
          hypothesis:
            "Dodatek niewielkiej ilości mocnego kwasu do buforu octanowego nie powoduje wyraźnej zmiany jego pH, w przeciwieństwie do niebuforowanego roztworu o tym samym początkowym pH.",
          independentVariable:
            "Obecność sprzężonej pary buforowej $\\ce{CH3COOH / CH3COO-}$ w probówce 1 wobec roztworu niebuforowanego w probówce 2.",
          dependentVariable:
            "Zmiana barwy wskaźnika kwasowo-zasadowego oraz zmiana wartości pH po dodaniu $\\ce{HCl}$.",
          controlSetup:
            "Probówka 2 zawierająca niebuforowany roztwór o identycznej objętości i pH początkowym, do której dodano identyczną porcję $\\ce{HCl}$.",
          expectedConclusion:
            "Obserwacja: w probówce 1 roztwór zachowuje barwę fioletowoniebieską, natomiast w probówce 2 natychmiast zmienia barwę na żółtą. Wniosek: aniony $\\ce{CH3COO-}$ obecne w buforze wiążą wprowadzone jony $\\ce{H3O+}$ w słabo zdysocjowany $\\ce{CH3COOH}$, stabilizując pH układu.",
        },
        keyTakeaways: [
          "W równaniu hydrolizy soli zapisuj wyłącznie jony od słabych elektrolitów i strzałkę równowagi $\\rightleftharpoons$; sole takie jak $\\ce{NaCl}$ czy $\\ce{KNO3}$ nie hydrolizują.",
          "Bufor ma maksymalną pojemność buforową przy równomolowym składzie ($[\\ce{A-}] = [\\ce{HA}]$), gdzie $\\text{pH} = \\text{p}K_a$; dodatek $\\ce{H3O+}$ lub $\\ce{OH-}$ przeliczaj przez bilans moli.",
          "Dobór wskaźnika zależy od pH w punkcie równoważnikowym: słaby kwas + $\\ce{NaOH}$ $\\to$ fenoloftaleina ($\\text{pH} > 7$); słaba zasada + $\\ce{HCl}$ $\\to$ oranż metylowy ($\\text{pH} < 7$).",
          "Nie porównuj rozpuszczalności soli różnych typów stechiometrycznych bezpośrednio po $K_{\\text{so}}$ — zawsze wyznacz rozpuszczalność molową $S$ ($S^2$ vs $4S^3$ vs $27S^4$).",
          "Przed sprawdzeniem warunku strącenia osadu ($I_j \\gt K_{\\text{so}}$) zawsze przelicz stężenia obu jonów na całkowitą objętość mieszaniny $V_1 + V_2$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Ponieważ Kso(Ag₂CrO₄) = 1,1·10⁻¹² jest mniejsze niż Kso(AgCl) = 1,8·10⁻¹⁰, chromian(VI) srebra ma mniejszą rozpuszczalność molową niż chlorek srebra.",
            correctAnswer:
              "<strong>Dla soli różnych typów stechiometrycznych o rozpuszczalności decyduje dopiero wyliczone $S$</strong>: dla $\\ce{AgCl}$ (typ $\\ce{AB}$) $S = \\sqrt{1{,}8\\cdot 10^{-10}} \\approx 1{,}34\\cdot 10^{-5}\\text{ mol/dm}^3$, a dla $\\ce{Ag2CrO4}$ (typ $\\ce{A2B}$) $S = \\sqrt[3]{1{,}1\\cdot 10^{-12}/4} \\approx 6{,}5\\cdot 10^{-5}\\text{ mol/dm}^3$ — zatem $\\ce{Ag2CrO4}$ rozpuszcza się lepiej!",
            examinerReason:
              "Bezpośrednie porównywanie Kso bez wyliczenia rozpuszczalności molowej S jest poprawne wyłącznie dla soli tego samego typu stechiometrycznego.",
          },
          {
            wrongAnswer:
              "Po zmieszaniu równych objętości roztworów AgNO₃ (2·10⁻⁵ mol/dm³) i NaCl (2·10⁻⁵ mol/dm³) iloczyn Ij wynosi 4·10⁻¹⁰ > Kso(AgCl), więc wytrąci się osad.",
            correctAnswer:
              "<strong>Podwojenie objętości po zmieszaniu zmniejsza dwukrotnie stężenia obu jonów</strong> (do $1\\cdot 10^{-5}\\text{ mol/dm}^3$), więc $I_j = 1\\cdot 10^{-10} \\lt K_{\\text{so}} = 1{,}8\\cdot 10^{-10}$ i osad $\\ce{AgCl}$ nie powstanie.",
            examinerReason:
              "Nieuwzględnienie wzajemnego rozcieńczenia roztworów przed policzeniem iloczynu jonowego Ij to najczęstszy błąd rachunkowy w zadaniach z Kso.",
          },
          {
            wrongAnswer:
              "W równaniu hydrolizy wodnego roztworu chlorku amonu zapisujemy NH₄Cl + H₂O ⇌ NH₄OH + HCl.",
            correctAnswer:
              "<strong>W zapisie jonowym skróconym hydrolizy pomijamy jony widmowe ($\\ce{Cl-}$)</strong> i nie zapisujemy $\\ce{NH4OH}$, lecz poprawnie: $\\ce{NH4+(aq) + H2O(l) <=> NH3 * H2O(aq) + H3O+(aq)}$ (lub z $\\ce{H+}$).",
            examinerReason:
              "Zapis cząsteczkowy sugerujący cofnięcie powstania mocnego kwasu HCl i użycie przestarzałego zapisu NH₄OH skutkuje utratą punktu CKE.",
          },
          {
            wrongAnswer:
              "Podczas miareczkowania kwasu octowego roztworem NaOH w punkcie równoważnikowym pH wynosi dokładnie 7,00, bo kwas zobojętnił zasadę.",
            correctAnswer:
              "<strong>W punkcie równoważnikowym znajduje się roztwór soli $\\ce{CH3COONa}$, której anion ulega hydrolizie</strong> ($\\ce{CH3COO- + H2O <=> CH3COOH + OH-}$), dlatego $\\text{pH}_{\\text{PR}} \\gt 7$ i konieczna jest fenoloftaleina.",
            examinerReason:
              "Mylenie punktu równoważnikowego stechiometrycznego z punktem obojętnym $\\text{pH} = 7$.",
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
            id: "chem-m5-l4-tf-2",
            type: "tf",
            statement:
              "Dodatek stałego chlorku sodu NaCl do nasyconego roztworu chlorku srebra AgCl znajdującego się w równowadze z osadem powoduje obniżenie rozpuszczalności molowej AgCl w wyniku efektu wspólnego jonu.",
            isTrue: true,
            explanation:
              "Prawda — wzrost stężenia jonów Cl⁻ cofa równowagę AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq) w lewo (zgodnie z regułą przekory), zmniejszając [Ag⁺] i tym samym rozpuszczalność molową AgCl.",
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
              "Rozstrzygnięcie: <strong>Osad AgCl nie wytrąci się</strong>. Po zmieszaniu całkowita objętość wynosi $200\\text{ cm}^3$ (wzrosła dwukrotnie), dlatego stężenia początkowe jonów spadają do $[\\ce{Ag+}] = 1{,}0 \\cdot 10^{-5}\\text{ mol/dm}^3$ oraz $[\\ce{Cl-}] = 1{,}0 \\cdot 10^{-5}\\text{ mol/dm}^3$. Chwilowy iloczyn stężeń jonów wynosi <strong>$I_j = [\\ce{Ag+}][\\ce{Cl-}] = 1{,}0 \\cdot 10^{-10} \\lt K_{\\text{so}} = 1{,}8 \\cdot 10^{-10}$</strong>, więc roztwór pozostaje klarowny.",
            rubricChecklist: [
              "uwzględniono wzrost całkowitej objętości do 200 cm³ i dwukrotny spadek stężeń jonów Ag⁺ oraz Cl⁻",
              "obliczono chwilowy iloczyn stężeń jonów Ij = 1,0 · 10⁻¹⁰",
              "prawidłowo porównano Ij < Kso i sformułowano jednoznaczne rozstrzygnięcie o braku osadu",
            ],
          },
          {
            id: "chem-m5-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz i wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Napisz jonowe równania wyjaśniające odczyn wodnych roztworów NaNO₃, CH₃COOK oraz Al(NO₃)₃ w temperaturze 25 °C.",
            modelAnswer:
              "Roztwór $\\ce{NaNO3}$ ma <strong>odczyn obojętny ($\\ce{Na+}$ i $\\ce{NO3-}$ pochodzą od mocnego elektrolitu i nie hydrolizują)</strong>. Roztwór $\\ce{CH3COOK}$ ma <strong>odczyn zasadowy</strong> w wyniku hydrolizy anionowej: $\\ce{CH3COO- + H2O <=> CH3COOH + OH-}$. Roztwór $\\ce{Al(NO3)3}$ ma <strong>odczyn kwasowy</strong> wskutek protolizy akwakationu glinu: $\\ce{[Al(H2O)6]^3+ + H2O <=> [Al(OH)(H2O)5]^2+ + H3O+}$.",
            rubricChecklist: [
              "wyjaśniono brak hydrolizy i odczyn obojętny dla NaNO₃",
              "zapisano równanie hydrolizy anionu octanowego ze strzałką równowagi ⇌ (odczyn zasadowy)",
              "zapisano równanie hydrolizy akwakationu glinu [Al(H₂O)₆]³⁺ (odczyn kwasowy)",
            ],
          },
          {
            id: "chem-m5-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zmieszano 50 cm³ roztworu NH₃·H₂O o stężeniu 0,40 mol/dm³ (Kb = 1,8 · 10⁻⁵, pKb = 4,74) z 50 cm³ roztworu NH₄Cl o stężeniu 0,20 mol/dm³ w temperaturze 25 °C. Oblicz pH otrzymanego buforu amonowego.",
            modelAnswer:
              "Po zmieszaniu objętość wzrasta do $100\\text{ cm}^3$, więc $[\\ce{NH3 * H2O}] = 0{,}20\\text{ mol/dm}^3$ oraz $[\\ce{NH4+}] = 0{,}10\\text{ mol/dm}^3$. Ze wzoru Hendersona–Hasselbalcha dla buforu zasadowego: <strong>$\\text{pOH} = \\text{p}K_b + \\log\\frac{[\\ce{NH4+}]}{[\\ce{NH3 * H2O}]} = 4{,}74 + \\log\\frac{0{,}10}{0{,}20} = 4{,}74 - 0{,}30 = 4{,}44$</strong>, skąd <strong>$\\text{pH} = 14 - 4{,}44 = 9{,}56$</strong>.",
            rubricChecklist: [
              "wyznaczono stosunek stężeń [NH₄⁺] / [NH₃·H₂O] = 0,50 (lub mole 0,010 / 0,020)",
              "obliczono prawidłowo wartość pOH = 4,44 ze wzoru Hendersona–Hasselbalcha",
              "przeliczono pOH na końcowe pH = 9,56",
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
        estimatedMinutes: 18,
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
          "Klasyfikacja tlenków na podstawie reakcji z kwasami i zasadami (w tym SiO₂, NO₂ i tlenku mieszanego Fe₃O₄), zmienność charakteru w funkcji stopnia utlenienia, dualizm redoks nadtlenków oraz hydroliza wodorków jonowych i kowalencyjnych.",
        coreExplanation: [
          "Przynależność tlenku do jednej z czterech głównych grup CKE ustala się wyłącznie przez jego zachowanie wobec <strong>mocnych kwasów</strong> i <strong>mocnych zasad</strong> — nigdy przez samą rozpuszczalność w wodzie! <strong>Tlenki zasadowe</strong> ($\\ce{Na2O}$, $\\ce{CaO}$, $\\ce{CuO}$, $\\ce{FeO}$, $\\ce{CrO}$, $\\ce{MnO}$) reagują z kwasami do soli i wody. <strong>Tlenki kwasowe</strong> ($\\ce{CO2}$, $\\ce{SO3}$, $\\ce{P4O10}$, $\\ce{CrO3}$, $\\ce{Mn2O7}$) reagują z zasadami — pamiętaj o $\\ce{SiO2}$ (nie reaguje z wodą, lecz roztwarza się w gorącym stężonym lub stopionym $\\ce{NaOH}$: $\\ce{SiO2 + 2 NaOH ->[T] Na2SiO3 + H2O}$ oraz reaguje z $\\ce{HF}$ do $\\ce{SiF4}$) oraz o $\\ce{NO2}$ (bezwodnik mieszany dysproporcjonujący w zasadach na azotany(III) i (V): $\\ce{2 NO2 + 2 OH- -> NO2- + NO3- + H2O}$).",
          "<strong>Tlenki amfoteryczne</strong> ($\\ce{Al2O3}$, $\\ce{ZnO}$, $\\ce{Cr2O3}$, $\\ce{BeO}$, $\\ce{PbO}$, $\\ce{SnO}$) nie reagują z wodą, lecz reagują zarówno z mocnymi kwasami (do kationów metalu), jak i z mocnymi zasadami (tworząc rozpuszczalne hydroksokompleksy, np. $\\ce{ZnO + 2 OH- + H2O -> [Zn(OH)4]^2-}$). <strong>Tlenki obojętne</strong> — obowiązkowo zapamiętaj trójkę maturalną <strong>$\\ce{CO}$, $\\ce{NO}$, $\\ce{N2O}$</strong> — w warunkach standardowych nie reagują ani z wodą, ani z kwasami czy zasadami. Osobną kategorię stanowią <strong>tlenki mieszane</strong>, takie jak magnetyt $\\ce{Fe3O4}$ ($\\ce{FeO * Fe2O3}$), który podczas roztwarzania w kwasie solnym tworzy równocześnie mieszaninę soli żelaza(II) i żelaza(III): $\\ce{Fe3O4 + 8 HCl -> FeCl2 + 2 FeCl3 + 4 H2O}$.",
          "$$[Reakcje tlenków, nadtlenków i wodorków | stopień utlenienia O = −I w nadtlenkach]\\ce{2 Na2O2 + 2 CO2 -> 2 Na2CO3 + O2 ^}, \\qquad \\ce{NaH + H2O -> NaOH + H2 ^}$$",
          "W obrębie tego samego pierwiastka o zmiennych stopniach utlenienia <strong>charakter kwasowy tlenku rośnie wraz ze wzrostem stopnia utlenienia</strong> (wzrost polaryzacji wiązania metal–tlen): dla chromu $\\ce{CrO}$ ($+II$, zasadowy) $\\to$ $\\ce{Cr2O3}$ ($+III$, amfoteryczny) $\\to$ $\\ce{CrO3}$ ($+VI$, kwasowy); dla manganu $\\ce{MnO}$ ($+II$, zasadowy) $\\to$ $\\ce{MnO2}$ ($+IV$, amfoteryczny) $\\to$ $\\ce{Mn2O7}$ ($+VII$, kwasowy). W 3. okresie układu okresowego charakter zmienia się płynnie od silnie zasadowego $\\ce{Na2O}$ przez amfoteryczny $\\ce{Al2O3}$ aż do bardzo silnie kwasowych $\\ce{SO3}$ i $\\ce{Cl2O7}$.",
          "<strong>Nadtlenki</strong> ($\\ce{Na2O2}$, $\\ce{BaO2}$, $\\ce{H2O2}$) zawierają mostek nadtlenkowy $-\\text{O}-\\text{O}-$, w którym tlen ma stopień utlenienia <strong>$-I$</strong>, dlatego nadtlenek wodoru wykazuje klasyczny dualizm redoks (utlenia $\\ce{I-}$ i $\\ce{Fe^2+}$ do $\\ce{I2}$ i $\\ce{Fe^3+}$, redukując się do $\\ce{H2O}$, lecz sam redukuje $\\ce{MnO4-}$ w kwasie, utleniając się do gazowego $\\ce{O2}$), a nadtlenek sodu $\\ce{Na2O2}$ dysproporcjonuje z $\\ce{H2O}$ i $\\ce{CO2}$ z wydzieleniem $\\ce{O2}$. Z kolei <strong>wodorki jonowe</strong> litowców i cięższych berylowców ($\\ce{NaH}$, $\\ce{KH}$, $\\ce{CaH2}$) zawierają jon wodorkowy $\\ce{H-}$ ($-I$), który gwałtownie reaguje z wodą jako skrajnie silna zasada Brønsteda i reduktor z wydzieleniem $\\ce{H2}$, w przeciwieństwie do wodorków kowalencyjnych o charakterze zasadowym ($\\ce{NH3}$), obojętnym ($\\ce{CH4}$, $\\ce{SiH4}$) lub kwasowym ($\\ce{H2S}$, $\\ce{HCl}$).",
        ],
        workedExamples: [
          {
            title: "Roztwarzanie tlenku mieszanego Fe₃O₄ i dysproporcjonowanie NO₂",
            taskPrompt:
              "Zapisz w formie jonowej skróconej równania reakcji: a) tlenku żelaza(II,III) $\\ce{Fe3O4}$ z kwasem solnym oraz b) tlenku azotu(IV) $\\ce{NO2}$ z wodnym roztworem wodorotlenku potasu $\\ce{KOH}$.",
            givenAndEquation:
              "$\\ce{Fe3O4}$ zawiera $\\ce{Fe^2+}$ i $\\ce{Fe^3+}$ w stosunku $1:2$; $\\ce{NO2}$ ma azot na $+IV$ stopniu utlenienia.",
            steps: [
              "Rozłóż myślowo $\\ce{Fe3O4}$ na $\\ce{FeO * Fe2O3}$: z $\\ce{FeO}$ powstaje $1$ jon $\\ce{Fe^2+}$, a z $\\ce{Fe2O3}$ powstają $2$ jony $\\ce{Fe^3+}$; cztery jony $\\ce{O^2-}$ wiążą $8$ jonów $\\ce{H+}$ w $4$ cząsteczki $\\ce{H2O}$.",
              "Zapisz równanie jonowe dla $\\ce{Fe3O4}$ (tlenku nie rozpisujemy na jony!): $\\ce{Fe3O4(s) + 8 H+(aq) -> Fe^2+(aq) + 2 Fe^3+(aq) + 4 H2O(l)}$.",
              "Dla $\\ce{NO2}$ ($+IV$) w zasadzie zachodzi dysproporcjonowanie do sąsiednich stopni utlenienia $+III$ ($\\ce{NO2-}$) oraz $+V$ ($\\ce{NO3-}$): $2$ mole $\\ce{NO2}$ reagują z $2$ molami $\\ce{OH-}$, dając po $1$ molu obu anionów i wodę: $\\ce{2 NO2(g) + 2 OH-(aq) -> NO2-(aq) + NO3-(aq) + H2O(l)}$.",
            ],
            finalAnswer:
              "<strong>$\\ce{Fe3O4 + 8 H+ -> Fe^2+ + 2 Fe^3+ + 4 H2O}$ oraz $\\ce{2 NO2 + 2 OH- -> NO2- + NO3- + H2O}$.</strong>",
          },
          {
            title: "Stechiometria i redoks dla wodorku jonowego NaH oraz nadtlenku H₂O₂",
            taskPrompt:
              "Próbkę $4{,}80\\text{ g}$ czystego wodorku sodu $\\ce{NaH}$ ($M = 24{,}0\\text{ g/mol}$) wrzucono ostrożnie do $200{,}0\\text{ g}$ wody destylowanej. Oblicz objętość wydzielonego gazu w warunkach normalnych oraz stężenie procentowe powstałego wodorotlenku (pomiń ubytek pary wodnej).",
            givenAndEquation:
              "$m(\\ce{NaH}) = 4{,}80\\text{ g}$; $\\ce{NaH(s) + H2O(l) -> NaOH(aq) + H2(g) ^}$.",
            steps: [
              "Oblicz liczbę moli wodorku sodu: $n(\\ce{NaH}) = \\frac{4{,}80\\text{ g}}{24{,}0\\text{ g/mol}} = 0{,}200\\text{ mol}$.",
              "Ze stechiometrii $1:1:1$ powstaje $0{,}200\\text{ mol}$ gazowego $\\ce{H2}$, co w warunkach normalnych zajmuje objętość $V(\\ce{H2}) = 0{,}200 \\cdot 22{,}4 = 4{,}48\\text{ dm}^3$ (masa gazu opuszczającego układ wynosi $m(\\ce{H2}) = 0{,}200 \\cdot 2{,}0 = 0{,}40\\text{ g}$).",
              "Oblicz masę powstałego $\\ce{NaOH}$ ($M = 40{,}0\\text{ g/mol}$) oraz masę roztworu końcowego (odejmując masę wydzielonego wodoru!): $m(\\ce{NaOH}) = 0{,}200 \\cdot 40{,}0 = 8{,}00\\text{ g}$, $m_r = 4{,}80 + 200{,}0 - 0{,}40 = 204{,}4\\text{ g}$, skąd $C_p = \\frac{8{,}00}{204{,}4} \\cdot 100\\% \\approx 3{,}91\\%$.",
            ],
            finalAnswer:
              "<strong>Wydzieli się $4{,}48\\text{ dm}^3$ wodoru $\\ce{H2}$, a stężenie procentowe roztworu $\\ce{NaOH}$ wyniesie $3{,}91\\%$.</strong>",
          },
        ],
        comparisonMatrix: {
          title: "Klasyfikacja tlenków, nadtlenków i wodorków na maturze CKE",
          headers: [
            "Grupa związków",
            "Przykłady CKE",
            "Reakcja z HCl(aq) / NaOH(aq)",
            "Kluczowa reguła lub pułapka",
          ],
          rows: [
            [
              "Tlenki zasadowe",
              "$\\ce{Na2O, CaO, CuO, FeO}$",
              "Reagują z $\\ce{HCl}$; nie reagują z $\\ce{NaOH}$",
              "$\\ce{CuO}$ i $\\ce{FeO}$ nie reagują z wodą, ale są zasadowe",
            ],
            [
              "Tlenki kwasowe",
              "$\\ce{CO2, SO3, P4O10, SiO2, NO2, CrO3}$",
              "Reagują z $\\ce{NaOH}$; brak reakcji z $\\ce{HCl}$",
              "$\\ce{SiO2}$ nie reaguje z $\\ce{H2O}$, a $\\ce{NO2}$ dysproporcjonuje",
            ],
            [
              "Tlenki amfoteryczne",
              "$\\ce{Al2O3, ZnO, Cr2O3, PbO, BeO}$",
              "Reagują zarówno z $\\ce{HCl}$, jak i z $\\ce{NaOH}$",
              "W $\\ce{NaOH}$ tworzą rozpuszczalne hydroksokompleksy",
            ],
            [
              "Tlenki obojętne i mieszane",
              "$\\ce{CO, NO, N2O}$ oraz $\\ce{Fe3O4}$",
              "Obojętne: brak reakcji; $\\ce{Fe3O4 + HCl}$ daje $\\ce{Fe^2+ + Fe^3+}$",
              "Tylko trzy tlenki obojętne w programie CKE",
            ],
            [
              "Nadtlenki i wodorki jonowe",
              "$\\ce{Na2O2, H2O2}$ oraz $\\ce{NaH, CaH2}$",
              "Gwałtowna reakcja z wodą z wydzieleniem gazu",
              "$\\ce{O}$ ma $-I$ w nadtlenkach ($\\ce{O2 ^}$); $\\ce{H}$ ma $-I$ w $\\ce{NaH}$ ($\\ce{H2 ^}$)",
            ],
          ],
          caption:
            "O przynależności tlenku do grupy rozstrzyga reakcja z kwasem i zasadą, nie zaś rozpuszczalność w wodzie.",
        },
        methodologyBox: {
          title:
            "Doświadczalne rozróżnienie tlenku amfoterycznego (ZnO) i tlenku zasadowego (CuO)",
          scenario:
            "Do probówki 1 wsypano białą porcję stałego tlenku cynku $\\ce{ZnO}$, a do probówki 2 czarną porcję stałego tlenku miedzi(II) $\\ce{CuO}$. Do obu probówek dodano w nadmiarze gorący stężony roztwór wodorotlenku sodu $\\ce{NaOH(aq)}$, a w drugiej serii prób dodano do obu tlenków rozcieńczony kwas solny $\\ce{HCl(aq)}$.",
          researchProblem:
            "Czy tlenek cynku i tlenek miedzi(II) wykazują jednakowy charakter chemiczny wobec mocnych zasad?",
          hypothesis:
            "Tlenek cynku jako tlenek amfoteryczny roztworzy się zarówno w kwasie solnym, jak i w nadmiarze zasady sodowej, natomiast tlenek miedzi(II) jako tlenek zasadowy roztworzy się wyłącznie w kwasie solnym.",
          independentVariable:
            "Rodzaj badanego tlenku metalu ($\\ce{ZnO}$ w probówce 1 vs $\\ce{CuO}$ w probówce 2) oraz użyty odczynnik ($\\ce{NaOH}$ vs $\\ce{HCl}$).",
          dependentVariable:
            "Zanik stałego osadu i zmiana zabarwienia roztworu po dodaniu zasady lub kwasu.",
          controlSetup:
            "Identyczne warunki temperaturowe oraz równoległa próba kontrolna z kwasem solnym potwierdzająca reaktywność obu tlenków wobec kwasu.",
          expectedConclusion:
            "Obserwacja: w $\\ce{HCl}$ oba tlenki roztwarzają się (z $\\ce{CuO}$ powstaje niebieski roztwór), natomiast w roztworze $\\ce{NaOH}$ roztwarza się wyłącznie biały $\\ce{ZnO}$ do bezbarwnego roztworu, podczas gdy czarny osad $\\ce{CuO}$ pozostaje bez zmian. Wniosek: $\\ce{ZnO}$ jest tlenkiem amfoterycznym tworzącym jony $[\\ce{Zn(OH)4}]^{2-}$, a $\\ce{CuO}$ ma charakter zasadowy.",
        },
        keyTakeaways: [
          "$\\ce{SiO2}$ jest tlenkiem kwasowym (reaguje ze stopionym i gorącym stężonym $\\ce{NaOH}$ oraz z $\\ce{HF}$), a $\\ce{NO2}$ jest tlenkiem kwasowym dysproporcjonującym na $\\ce{NO2-}$ i $\\ce{NO3-}$.",
          "Zapamiętaj trzy klasyczne tlenki obojętne CKE: $\\ce{CO}$, $\\ce{NO}$ oraz $\\ce{N2O}$ — żaden z nich nie jest bezwodnikiem kwasowym ani zasadowym.",
          "Dla metali przejściowych ($\\ce{Cr}$, $\\ce{Mn}$) tlenki na niskich stopniach utlenienia ($+II$) są zasadowe, na $+III/+IV$ amfoteryczne, a na $+VI/+VII$ kwasowe; tlenek mieszany $\\ce{Fe3O4}$ daje w kwasie mieszaninę $\\ce{Fe^2+}$ i $\\ce{Fe^3+}$.",
          "Nadtlenki ($\\ce{Na2O2}$, $\\ce{H2O2}$) mają tlen na $-I$ stopniu utlenienia i działają jako utleniacze oraz reduktory (wydzielają $\\ce{O2}$ z $\\ce{CO2}$ lub z zakwaszonego $\\ce{KMnO4}$).",
          "Wodorki jonowe ($\\ce{NaH}$, $\\ce{CaH2}$) zawierają anion $\\ce{H-}$ ($-I$) i gwałtownie hydrolizują z wodą do mocnej zasady oraz gazowego wodoru $\\ce{H2}$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Tlenek krzemu(IV) SiO₂ oraz tlenek miedzi(II) CuO są tlenkami obojętnymi, ponieważ nie reagują z wodą.",
            correctAnswer:
              "<strong>Brak reakcji z wodą nie oznacza obojętności tlenku</strong>: $\\ce{SiO2}$ jest tlenkiem kwasowym (reaguje z mocnymi zasadami i stopionymi wodorotlenkami), a $\\ce{CuO}$ jest tlenkiem zasadowym (roztwarza się w kwasach, tworząc sole $\\ce{Cu^2+}$).",
            examinerReason:
              "Kryterium klasyfikacji tlenku to reakcja z kwasem i zasadą, a nie z wodą — większość tlenków metali ciężkich i kowalencyjnych sieciowych nie reaguje z wodą.",
          },
          {
            wrongAnswer:
              "W reakcji nadtlenku sodu Na₂O₂ z wodą powstaje wyłącznie wodorotlenek sodu i woda utleniona bez wydzielenia gazu.",
            correctAnswer:
              "W temperaturze pokojowej <strong>nadtlenek sodu reaguje z wodą lub $\\ce{CO2}$ z wydzieleniem gazowego tlenu $\\ce{O2}$</strong> ($\\ce{2 Na2O2 + 2 H2O -> 4 NaOH + O2 ^}$).",
            examinerReason:
              "W zadaniach redoks CKE wydzielanie O₂ z Na₂O₂ (oraz zastosowanie do regeneracji powietrza z CO₂) stanowi klasyczny schemat dysproporcjonowania tlenu na −I stopniu utlenienia.",
          },
          {
            wrongAnswer:
              "Wodór w wodorku sodu NaH i w metanie CH₄ ma ten sam stopień utlenienia +I.",
            correctAnswer:
              "<strong>W wodorkach jonowych metali ($\\ce{NaH}$, $\\ce{CaH2}$) wodór ma wyższą elektroujemność niż metal i stopień utlenienia $-I$</strong> (jest reduktorem w reakcji z wodą), podczas gdy w $\\ce{CH4}$ i $\\ce{HCl}$ wodór ma $+I$.",
            examinerReason:
              "Automatyczne przypisywanie wodorowi stopnia utlenienia $+I$ we wszystkich związkach bez sprawdzenia partnera.",
          },
          {
            wrongAnswer:
              "Tlenek azotu(II) NO jest bezwodnikiem kwasu azotowego(III) HNO₂, bo reaguje z tlenem w powietrzu.",
            correctAnswer:
              "<strong>Tlenek $\\ce{NO}$ jest tlenkiem obojętnym</strong> (nie tworzy soli z zasadami); bezwodnikiem $\\ce{HNO2}$ jest $\\ce{N2O3}$, a $\\ce{NO}$ dopiero po utlenieniu przez $\\ce{O2}$ do $\\ce{NO2}$ reaguje z zasadami.",
            examinerReason:
              "Mylenie utlenienia tlenku obojętnego na powietrzu z jego bezpośrednim charakterem kwasowym.",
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
            id: "chem-m6-l1-tf-2",
            type: "tf",
            statement:
              "Podczas reakcji wodorku wapnia CaH₂ z wodą w temperaturze pokojowej wydziela się gazowy wodór, a roztwór przyjmuje odczyn silnie zasadowy.",
            isTrue: true,
            explanation:
              "Prawda — CaH₂ + 2 H₂O → Ca(OH)₂ + 2 H₂↑; jony wodorkowe H⁻ (−I) redukują wodór z wody (+I) do H₂ (0), a w roztworze powstają jony OH⁻.",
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
              "$\\ce{2 Na2O2 + 2 CO2 -> 2 Na2CO3 + O2 ^}$; <strong>stopień utlenienia tlenu w nadtlenku $\\ce{Na2O2}$ wynosi $-I$</strong>.",
            rubricChecklist: [
              "zapisano poprawne substraty i produkty reakcji (Na₂CO₃ i O₂)",
              "dobrano poprawne współczynniki stechiometryczne (2 : 2 : 2 : 1)",
              "określono stopień utlenienia tlenu w Na₂O₂ jako −I",
            ],
          },
          {
            id: "chem-m6-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz równanie reakcji tlenku glinu Al₂O₃ z wodnym roztworem wodorotlenku sodu w formie jonowej skróconej oraz reakcji wodorku sodu NaH z wodą w formie cząsteczkowej.",
            modelAnswer:
              "Roztwarzanie tlenku amfoterycznego: $\\ce{Al2O3(s) + 2 OH-(aq) + 3 H2O(l) -> 2 [Al(OH)4]-(aq)}$ (powstaje <strong>anion tetrahydroksoglinianowy</strong>). Hydroliza wodorku jonowego: $\\ce{NaH(s) + H2O(l) -> NaOH(aq) + H2(g) ^}$ (wydziela się <strong>gazowy wodór</strong>).",
            rubricChecklist: [
              "zapisano równanie amfoteryczne Al₂O₃ z OH⁻ prowadzące do [Al(OH)₄]⁻",
              "zapisano równanie reakcji NaH z wodą dające NaOH i H₂↑",
              "zachowano poprawne współczynniki i bilans ładunku w obu równaniach",
            ],
          },
          {
            id: "chem-m6-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, dlaczego tlenek siarki(VI) SO₃ ma charakter kwasowy, tlenek żelaza(II) FeO zasadowy, a tlenek azotu(I) N₂O obojętny, oraz wskaż odpowiednie obserwacje w probówce z NaOH i fenoloftaleiną dla SO₃.",
            modelAnswer:
              "<strong>$\\ce{SO3}$ reaguje z zasadami i wodą z wytworzeniem kwasu $\\ce{H2SO4}$</strong> (odbarwia zasadowy roztwór $\\ce{NaOH}$ z malinową fenoloftaleiną po zobojętnieniu), <strong>$\\ce{FeO}$ reaguje wyłącznie z kwasami</strong> tworząc sole $\\ce{Fe^2+}$ i wodę, natomiast <strong>$\\ce{N2O}$ nie reaguje ani z kwasami, ani z zasadami</strong> w warunkach standardowych.",
            rubricChecklist: [
              "powiązano charakter kwasowy SO₃ z reakcją z zasadami/wodą (oraz obserwacją z fenoloftaleiną)",
              "powiązano charakter zasadowy FeO z reakcją z kwasami",
              "wskazano brak reaktywności kwasowo-zasadowej N₂O",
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
        estimatedMinutes: 19,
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
          "Roztwarzanie wodorotlenków amfoterycznych w kwasach i zasadach do hydroksokompleksów ([Al(OH)₄]⁻, [Zn(OH)₄]²⁻, [Cr(OH)₆]³⁻), selektywność wobec wody amoniakalnej oraz porównywanie mocy kwasów beztlenowych i tlenowych.",
        coreExplanation: [
          "<strong>Wodorotlenki amfoteryczne</strong> — na maturze CKE obowiązkowo $\\ce{Al(OH)3}$, $\\ce{Zn(OH)2}$, $\\ce{Cr(OH)3}$, $\\ce{Pb(OH)2}$ oraz $\\ce{Be(OH)2}$ — są trudno rozpuszczalnymi osadami w wodzie, lecz roztwarzają się zarówno w mocnych kwasach (do akwakationów metalu, np. $\\ce{Al(OH)3 + 3 H+ -> Al^3+ + 3 H2O}$), jak i w nadmiarze mocnych zasad ($\\ce{NaOH}$, $\\ce{KOH}$), tworząc rozpuszczalne <strong>hydroksokompleksy</strong>: bezbarwny tetrahydroksoglinian(III) $\\ce{[Al(OH)4]-}$, bezbarwny tetrahydroksocynkan(II) $\\ce{[Zn(OH)4]^2-}$, bezbarwny tetrahydroksoolowian(II) $\\ce{[Pb(OH)4]^2-}$ oraz szmaragdowozielony heksahydroksochromian(III) $\\ce{[Cr(OH)6]^3-}$ (klucz CKE dopuszcza także formę $\\ce{[Cr(OH)4]-}$). W odróżnieniu od nich wodorotlenki $\\ce{Mg(OH)2}$, $\\ce{Fe(OH)2}$ i $\\ce{Fe(OH)3}$ mają charakter wyłącznie zasadowy i nie roztwarzają się w nadmiarze $\\ce{NaOH}$.",
          "W zadaniach doświadczalnych CKE pojawiają się dwie kluczowe próby różnicujące osady. Po pierwsze, stopniowe wkraplanie $\\ce{NaOH}$ do roztworu soli $\\ce{Al^3+}$ lub $\\ce{Zn^2+}$ najpierw strąca biały osad wodorotlenku, który w nadmiarze zasady roztwarza się do klarownego roztworu kompleksowego; co ważne, zakwaszenie tego roztworu lub przepuszczenie $\\ce{CO2}$ ponownie wytrąca osad wodorotlenku ($\\ce{[Al(OH)4]- + CO2 -> Al(OH)3 v + HCO3-}$). Po drugie, wobec stężonej <strong>wody amoniakalnej ($\\ce{NH3 * H2O}$)</strong> roztwarzają się wyłącznie osady tworzące trwałe <strong>aminakompleksy</strong> — czyli $\\ce{Zn(OH)2}$ do bezbarwnego $\\ce{[Zn(NH3)4]^2+}$ oraz $\\ce{Cu(OH)2}$ do szafirowego $\\ce{[Cu(NH3)4]^2+}$ — natomiast $\\ce{Al(OH)3}$ i $\\ce{Cr(OH)3}$ pozostają w probówce nierozpuszczone.",
          "$$[Koordynacja wodorotlenków amfoterycznych i moc kwasów tlenowych | reguła Paulinga]\\ce{Cr(OH)3(s) + 3 OH-(aq) -> [Cr(OH)6]^3-(aq)}, \\qquad \\ce{HClO} \\lt \\ce{HClO2} \\lt \\ce{HClO3} \\lt \\ce{HClO4}$$",
          "Moc <strong>kwasów beztlenowych</strong> w grupie rośnie z góry na dół ($\\ce{HF \\lt HCl \\lt HBr \\lt HI}$ oraz $\\ce{H2O \\lt H2S \\lt H2Se}$), ponieważ wraz ze wzrostem promienia anionu gwałtownie maleje energia dysocjacji wiązania $E(\\ce{H–X})$ i ułatwione jest oderwanie protonu ($\\ce{HF}$ jest jedynym słabym kwasem wśród halogenowodorów!). W obrębie tego samego okresu o wzroście mocy decyduje wzrost elektroujemności atomu przyłączonego do wodoru, co coraz silniej polaryzuje wiązanie $\\ce{H–E}$ ($\\ce{CH4 \\lt NH3 \\lt H2O \\lt HF}$).",
          "W przypadku <strong>kwasów tlenowych</strong> o ogólnym wzorze strukturalnym $\\ce{EO}_n(\\ce{OH})_m$ o mocy decydują dwa czynniki. Pierwszym i najważniejszym jest <strong>liczba $n$ atomów tlenu niepołączonych z wodorem</strong> (reguła Paulinga): $n = 0$ daje kwasy bardzo słabe ($\\ce{HClO}$, $\\ce{H3BO3}$), $n = 1$ kwasy słabe lub umiarkowane ($\\ce{H3PO4}$, $\\ce{H2SO3}$, $\\ce{HNO2}$), $n = 2$ kwasy mocne ($\\ce{H2SO4}$, $\\ce{HNO3}$, $\\ce{HClO3}$), a $n = 3$ kwasy bardzo mocne ($\\ce{HClO4}$, $\\ce{HMnO4}$). Drugim czynnikiem, stosowanym przy jednakowej wartości $n$, jest <strong>elektroujemność atomu centralnego $\\chi(E)$</strong>: im większa elektroujemność centralnego niemetalu, tym mocniejszy kwas (np. $\\ce{HClO \\gt HBrO \\gt HIO}$, $\\ce{H2SO4 \\gt H2SeO4}$, $\\ce{HNO3 \\gt H3PO4}$).",
        ],
        workedExamples: [
          {
            title: "Dwuetapowe rozpoznanie kationów Al³⁺, Zn²⁺ i Mg²⁺ za pomocą NaOH i NH₃(aq)",
            taskPrompt:
              "W trzech probówkach znajdują się wodne roztwory soli: $\\ce{AlCl3}$, $\\ce{ZnCl2}$ oraz $\\ce{MgCl2}$. Zaproponuj jednoetapowy (lub sekwencyjny) dobór dwóch odczynników ($\\ce{NaOH}$ oraz $\\ce{NH3 * H2O}$) pozwalający rozróżnić wszystkie trzy kationy i zapisz kluczowe równania jonowe dla $\\ce{Zn^2+}$.",
            givenAndEquation:
              "Wszystkie trzy sole tworzą początkowo białe osady wodorotlenków z $\\ce{OH-}$, ale różnią się zachowaniem w nadmiarze zasady i amoniaku.",
            steps: [
              "Do próbek wszystkich trzech roztworów dodaj w nadmiarze roztwór $\\ce{NaOH}$: w probówce z $\\ce{Mg^2+}$ biały osad $\\ce{Mg(OH)2}$ pozostaje nierozpuszczony, podczas gdy osady $\\ce{Al(OH)3}$ i $\\ce{Zn(OH)2}$ roztwarzają się do bezbarwnych roztworów ($\\ce{[Al(OH)4]-}$ oraz $\\ce{[Zn(OH)4]^2-}$).",
              "Do świeżo strąconych osadów z pozostałych dwóch soli (lub bezpośrednio do nowych porcji roztworów $\\ce{AlCl3}$ i $\\ce{ZnCl2}$) dodaj nadmiar stężonej wody amoniakalnej $\\ce{NH3 * H2O}$: osad $\\ce{Al(OH)3}$ pozostaje jako biała zawiesina, natomiast $\\ce{Zn(OH)2}$ roztwarza się całkowicie do klarownego roztworu.",
              "Zapisz równania jonowe dla cynku: strącenie $\\ce{Zn^2+ + 2 OH- -> Zn(OH)2 v}$, amfoteryczne roztwarzanie w $\\ce{NaOH}$: $\\ce{Zn(OH)2 + 2 OH- -> [Zn(OH)4]^2-}$ oraz kompleksowanie w amoniaku: $\\ce{Zn(OH)2 + 4 NH3 -> [Zn(NH3)4]^2+ + 2 OH-}$.",
            ],
            finalAnswer:
              "<strong>$\\ce{Mg^2+}$ nie roztwarza się ani w $\\ce{NaOH}$, ani w $\\ce{NH3}$; $\\ce{Al^3+}$ roztwarza się tylko w nadmiarze $\\ce{NaOH}$; $\\ce{Zn^2+}$ roztwarza się zarówno w nadmiarze $\\ce{NaOH}$, jak i $\\ce{NH3(aq)}$.</strong>",
          },
          {
            title: "Szeregowanie mocy kwasów tlenowych i beztlenowych na podstawie budowy",
            taskPrompt:
              "Uszereguj w kolejności rosnącej mocy: a) $\\ce{H2SeO4}$, $\\ce{H2SO3}$, $\\ce{H2SO4}$, $\\ce{HClO4}$ oraz b) $\\ce{HI}$, $\\ce{HF}$, $\\ce{H2S}$, $\\ce{HCl}$. Uzasadnij kolejność dla pary $\\ce{H2SO4}$ i $\\ce{H2SeO4}$ oraz dla $\\ce{HF}$ i $\\ce{HI}$.",
            givenAndEquation:
              "Wzory $\\ce{EO}_n(\\ce{OH})_m$: $\\ce{SO(OH)2}$ ($n=1$), $\\ce{SeO2(OH)2}$ ($n=2$), $\\ce{SO2(OH)2}$ ($n=2$), $\\ce{ClO3(OH)}$ ($n=3$).",
            steps: [
              "Dla kwasów tlenowych najpierw pogrupuj je według liczby $n$ nieskoordynowanych tlenów: $\\ce{H2SO3}$ ($n=1$) $\\lt$ ($\\ce{H2SeO4}$, $\\ce{H2SO4}$, oba $n=2$) $\\lt$ $\\ce{HClO4}$ ($n=3$).",
              "Między $\\ce{H2SeO4}$ a $\\ce{H2SO4}$ ($n=2$) porównaj elektroujemność atomu centralnego: siarka ($\\chi = 2{,}58$) jest bardziej elektroujemna niż selen ($\\chi = 2{,}55$) i ma mniejszy promień, więc silniej polaryzuje wiązanie $\\ce{O–H}$ — stąd $\\ce{H2SeO4} \\lt \\ce{H2SO4}$.",
              "Dla kwasów beztlenowych $\\ce{H2S}$ ($K_{a1} \\approx 10^{-7}$) jest słabsze od $\\ce{HF}$ ($K_a \\approx 6{,}8 \\cdot 10^{-4}$), bo siarka ma mniejszą elektroujemność niż fluor w wiązaniu z wodorem, zaś wśród halogenowodorów moc rośnie w dół grupy wraz ze spadkiem energii wiązania $E(\\ce{H–X})$: $\\ce{H2S \\lt HF \\lt HCl \\lt HI}$.",
            ],
            finalAnswer:
              "<strong>a) $\\ce{H2SO3 \\lt H2SeO4 \\lt H2SO4 \\lt HClO4}$; b) $\\ce{H2S \\lt HF \\lt HCl \\lt HI}$.</strong>",
          },
        ],
        comparisonMatrix: {
          title: "Zachowanie wybranych wodorotlenków wobec kwasów, NaOH i wody amoniakalnej",
          headers: [
            "Wodorotlenek",
            "Barwa osadu",
            "Nadmiar NaOH(aq)",
            "Nadmiar NH₃·H₂O(aq)",
          ],
          rows: [
            [
              "$\\ce{Al(OH)3}$",
              "Biały, galaretowaty",
              "Roztwarza się $\\to$ bezbarwny $\\ce{[Al(OH)4]-}$",
              "Brak roztwarzania (osad pozostaje)",
            ],
            [
              "$\\ce{Zn(OH)2}$",
              "Biały",
              "Roztwarza się $\\to$ bezbarwny $\\ce{[Zn(OH)4]^2-}$",
              "Roztwarza się $\\to$ bezbarwny $\\ce{[Zn(NH3)4]^2+}$",
            ],
            [
              "$\\ce{Cr(OH)3}$",
              "Szarozielony",
              "Roztwarza się $\\to$ szmaragdowy $\\ce{[Cr(OH)6]^3-}$ / $\\ce{[Cr(OH)4]-}$",
              "Brak roztwarzania (w warunkach szkolnych)",
            ],
            [
              "$\\ce{Pb(OH)2}$",
              "Biały",
              "Roztwarza się $\\to$ bezbarwny $\\ce{[Pb(OH)4]^2-}$",
              "Brak roztwarzania",
            ],
            [
              "$\\ce{Mg(OH)2}$ / $\\ce{Fe(OH)3}$",
              "Biały / Rdzawobrunatny",
              "Brak roztwarzania (wyłącznie zasadowe)",
              "Brak roztwarzania",
            ],
          ],
          caption:
            "Wszystkie wymienione wodorotlenki roztwarzają się łatwo w mocnych kwasach mineralnych (np. $\\ce{HCl}$, $\\ce{HNO3}$).",
        },
        methodologyBox: {
          title:
            "Odróżnianie białych osadów Al(OH)₃ i Zn(OH)₂ za pomocą stężonej wody amoniakalnej",
          scenario:
            "W dwóch probówkach uzyskano świeżo strącone białe osady wodorotlenków: w probówce 1 $\\ce{Al(OH)3}$, a w probówce 2 $\\ce{Zn(OH)2}$ (oba wcześniej całkowicie roztworzyły się w nadmiarze $\\ce{NaOH}$ w próbie wstępnej). Do obu probówek z osadami dodano następnie po $5\\text{ cm}^3$ stężonego wodnego roztworu amoniaku $\\ce{NH3 * H2O}$ i wstrząśnięto.",
          researchProblem:
            "Czy amfoteryczne wodorotlenki glinu i cynku wykazują jednakową zdolność do tworzenia rozpuszczalnych aminakompleksów w nadmiarze wody amoniakalnej?",
          hypothesis:
            "Wodorotlenek cynku roztworzy się w nadmiarze wody amoniakalnej z utworzeniem aminakompleksu, natomiast wodorotlenek glinu pozostanie jako biały osad.",
          independentVariable:
            "Rodzaj kationu w osadzie wodorotlenku ($\\ce{Al^3+}$ w probówce 1 vs $\\ce{Zn^2+}$ w probówce 2).",
          dependentVariable:
            "Zanik lub pozostanie białego osadu po dodaniu nadmiaru stężonego roztworu $\\ce{NH3 * H2O}$.",
          controlSetup:
            "Równoległe probówki ze świeżo strąconymi osadami $\\ce{Al(OH)3}$ i $\\ce{Zn(OH)2}$ zalane taką samą objętością wody destylowanej zamiast wody amoniakalnej.",
          expectedConclusion:
            "Obserwacja: w probówce 1 biały osad nie ulega zmianie, natomiast w probówce 2 osad roztwarza się całkowicie do klarownego, bezbarwnego roztworu. Wniosek: kation $\\ce{Zn^2+}$ wiąże cząsteczki $\\ce{NH3}$ w rozpuszczalny jon $[\\ce{Zn(NH3)4}]^{2+}$, czego nie potrafi kation $\\ce{Al^3+}$.",
        },
        keyTakeaways: [
          "Pięć najważniejszych wodorotlenków amfoterycznych CKE: $\\ce{Al(OH)3}$, $\\ce{Zn(OH)2}$, $\\ce{Cr(OH)3}$, $\\ce{Pb(OH)2}$, $\\ce{Be(OH)2}$; natomiast $\\ce{Mg(OH)2}$ i $\\ce{Fe(OH)3}$ NIE są amfoteryczne.",
          "Dokładne wzory hydroksokompleksów CKE: $\\ce{[Al(OH)4]-}$, $\\ce{[Zn(OH)4]^2-}$, $\\ce{[Pb(OH)4]^2-}$ oraz $\\ce{[Cr(OH)6]^3-}$ (lub $\\ce{[Cr(OH)4]-}$).",
          "Wodny roztwór amoniaku roztwarza $\\ce{Zn(OH)2}$ i $\\ce{Cu(OH)2}$ (tworząc aminakompleksy), lecz NIE roztwarza $\\ce{Al(OH)3}$ ani $\\ce{Cr(OH)3}$.",
          "Kwas $\\ce{HF}$ jest słabym elektrolitem, a moc kwasów beztlenowych w grupie rośnie w dół wskutek malejącej energii wiązania $E(\\ce{H–X})$: $\\ce{HF \\lt HCl \\lt HBr \\lt HI}$.",
          "W kwasach tlenowych $\\ce{EO}_n(\\ce{OH})_m$ moc rośnie ze wzrostem liczby wolnych tlenów $n$ ($\\ce{H3PO4} \\lt \\ce{H2SO4} \\lt \\ce{HClO4}$), a przy równym $n$ — ze wzrostem elektroujemności atomu centralnego ($\\ce{HClO \\gt HBrO}$).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Świeżo strącony osad Al(OH)₃ roztwarza się zarówno po dodaniu nadmiaru NaOH, jak i nadmiaru stężonej wody amoniakalnej NH₃·H₂O.",
            correctAnswer:
              "<strong>Osad $\\ce{Al(OH)3}$ roztwarza się tylko w mocnych zasadach ($\\ce{NaOH}$, $\\ce{KOH}$)</strong> do $[\\ce{Al(OH)4}]-$; wodny roztwór amoniaku jest za słabą zasadą i nie tworzy aminakompleksów z $\\ce{Al^3+}$.",
            examinerReason:
              "Zdolność do tworzenia rozpuszczalnych aminakompleksów w nadmiarze NH₃·H₂O wykazują jony bloku d/końca bloku d (Zn²⁺, Cu²⁺, Ag⁺, Ni²⁺), a nie glin Al³⁺.",
          },
          {
            wrongAnswer:
              "Kwas HF jest najmocniejszym kwasem beztlenowym w 17. grupie, ponieważ fluor ma najwyższą elektroujemność.",
            correctAnswer:
              "<strong>$\\ce{HF}$ jest jedynym słabym kwasem wśród halogenowodorów ($K_a \\approx 6{,}8\\cdot 10^{-4}$)</strong>, bo wiązanie $\\ce{H–F}$ jest bardzo krótkie i silne ($E(\\ce{H–F})$ największa w grupie), a jony $\\ce{F-}$ tworzą w wodzie trwałe pary asocjacyjne przez wiązania wodorowe.",
            examinerReason:
              "O mocy kwasów beztlenowych w grupie decyduje energia dysocjacji wiązania H–X i energia hydratacji dużych anionów, a nie sama elektroujemność atomu.",
          },
          {
            wrongAnswer:
              "Kwas fosforowy(V) H₃PO₄ jest mocniejszy od kwasu azotowego(V) HNO₃, ponieważ ma aż trzy atomy wodoru mogące ulec dysocjacji.",
            correctAnswer:
              "<strong>O mocy kwasu tlenowego decyduje łatwość oderwania pierwszego protonu, nie liczba wodorów</strong>: w $\\ce{HNO3}$ ($\\ce{NO2(OH)}$) występują $n = 2$ nieskoordynowane atomy tlenu i bardziej elektroujemny azot, a w $\\ce{H3PO4}$ ($\\ce{PO(OH)3}$) tylko $n = 1$, stąd $\\ce{HNO3} \\gg \\ce{H3PO4}$.",
            examinerReason:
              "Mylenie zasadowości (liczby protonów zdolnych do zobojętnienia) z mocą kwasu (wartością Ka1).",
          },
          {
            wrongAnswer:
              "Po dodaniu nadmiaru zasady sodowej do osadu Al(OH)₃ powstaje nierozpuszczalna sól NaAlO₂.",
            correctAnswer:
              "<strong>W roztworze wodnym powstaje rozpuszczalny anion kompleksowy $[\\ce{Al(OH)4}]-$</strong> (liczba koordynacyjna $4$), a roztwór staje się całkowicie klarowny.",
            examinerReason:
              "W zapisach jonowych CKE z roztworu wodnego obowiązuje zapis hydroksokompleksu $[\\ce{Al(OH)4}]-$ (lub $[\\ce{Al(OH)6}]^{3-}$ w dużym nadmiarze bardzo stężonej zasady), a nie bezwodnego glinianu $\\ce{AlO2-}$ powstającego ze stopu.",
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
            id: "chem-m6-l2-tf-2",
            type: "tf",
            statement:
              "Przepuszczenie gazowego dwutlenku węgla CO₂ przez klarowny, bezbarwny roztwór zawierający jony [Al(OH)₄]⁻ powoduje ponowne wytrącenie białego osadu wodorotlenku glinu.",
            isTrue: true,
            explanation:
              "Prawda — obniżenie pH przez rozpuszczony CO₂ przesuwa równowagę w stronę osadu: [Al(OH)₄]⁻ + CO₂ → Al(OH)₃↓ + HCO₃⁻.",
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
              "<strong>Kolejność rosnącej mocy: $\\ce{HClO \\lt H3PO4 \\lt H2SO4 \\lt HClO4}$</strong>. We wzorach strukturalnych typu $\\ce{EO}_n(\\ce{OH})_m$ liczba nieskoordynowanych atomów tlenu $n$ rośnie kolejno: $\\ce{HClO}$ ($n = 0$) $\\lt$ $\\ce{PO(OH)3}$ ($n = 1$) $\\lt$ $\\ce{SO2(OH)2}$ ($n = 2$) $\\lt$ $\\ce{ClO3(OH)}$ ($n = 3$); większa liczba silnie elektroujemnych atomów tlenu silniej polaryzuje wiązanie $\\ce{O–H}$ i stabilizuje sprzężony anion.",
            rubricChecklist: [
              "podano poprawny szereg rosnącej mocy kwasów: HClO < H₃PO₄ < H₂SO₄ < HClO₄",
              "określono liczbę nieskoordynowanych atomów tlenu n (0, 1, 2, 3) we wzorach EO_n(OH)_m",
              "powiązano wzrost liczby tlenów z polaryzacją wiązania O–H lub stabilizacją anionu",
            ],
          },
          {
            id: "chem-m6-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz w formie jonowej skróconej równania reakcji potwierdzające amfoteryczny charakter wodorotlenku chromu(III) Cr(OH)₃ wobec roztworów HCl i nadmiaru NaOH oraz podaj barwy powstających roztworów.",
            modelAnswer:
              "Z kwasem solnym: $\\ce{Cr(OH)3(s) + 3 H+(aq) -> Cr^3+(aq) + 3 H2O(l)}$ — powstaje <strong>zielony (lub fioletowoniebieski, zależnie od ligandów) roztwór</strong>. Z nadmiarem $\\ce{NaOH}$: $\\ce{Cr(OH)3(s) + 3 OH-(aq) -> [Cr(OH)6]^3-(aq)}$ (dopuszcza się również $[\\ce{Cr(OH)4}]-$) — powstaje <strong>szmaragdowozielony klarowny roztwór</strong>.",
            rubricChecklist: [
              "zapisano poprawne równanie jonowe roztwarzania Cr(OH)₃ w kwasie",
              "zapisano poprawne równanie jonowe tworzenia hydroksokompleksu [Cr(OH)₆]³⁻ lub [Cr(OH)₄]⁻",
              "określono zieloną/szmaragdowozieloną barwę roztworu produktu",
            ],
          },
          {
            id: "chem-m6-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, dlaczego w 16. grupie układu okresowego kwas siarkowodorowy H₂S jest wyraźnie mocniejszym kwasem niż woda H₂O, oraz porównaj moc kwasu HClO z kwasem HBrO.",
            modelAnswer:
              "Atom siarki ma większy promień atomowy niż tlen, przez co <strong>wiązanie $\\ce{H–S}$ w $\\ce{H2S}$ jest znacznie dłuższe i słabsze (mniejsza energia dysocjacji) niż wiązanie $\\ce{O–H}$ w $\\ce{H2O}$</strong>, co ułatwia oderwanie protonu. Z kolei między $\\ce{HClO}$ i $\\ce{HBrO}$ ($n = 0$ w obu) <strong>mocniejszy jest $\\ce{HClO}$</strong> ze względu na większą elektroujemność atomu chloru silniej odciągającego elektrony od wiązania $\\ce{O–H}$.",
            rubricChecklist: [
              "powiązano większą moc H₂S niż H₂O ze słabszym/dłuższym wiązaniem H–S (większy promień S)",
              "wskazano, że HClO jest mocniejszy niż HBrO",
              "uzasadniono porównanie HClO i HBrO wyższą elektroujemnością chloru przy tej samej liczbie n = 0",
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
        estimatedMinutes: 20,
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
          "Wszystkie 10 metod syntezy soli i warunki ich wykonalności, bezbłędne zapisy jonowe skrócone CKE, otrzymywanie i właściwości wodorosoli oraz hydroksosoli, a także rozkład termiczny węglanów, azotanów(V) i soli amonowych.",
        coreExplanation: [
          "Wybór jednej z <strong>10 metod otrzymywania soli</strong> w zadaniach projektowych CKE musi spełniać warunki termodynamiczne i rozpuszczalnościowe: (1) <strong>metal aktywny + kwas nieutleniający</strong> ($\\ce{Zn + 2 HCl -> ZnCl2 + H2 ^}$; metale o $E^\\circ \\gt 0$, jak $\\ce{Cu}$, $\\ce{Ag}$, reagują dopiero z $\\ce{HNO3}$ lub gorącym stężonym $\\ce{H2SO4}$!), (2) <strong>metal + niemetal</strong> (synteza bezpośrednia bez wody, np. $\\ce{2 Fe + 3 Cl2 -> 2 FeCl3}$ — daje chlorek żelaza(III), nie $\\ce{FeCl2}$!), (3) <strong>tlenek zasadowy + kwas</strong> ($\\ce{CuO + 2 HCl -> CuCl2 + H2O}$), (4) <strong>tlenek kwasowy + zasada</strong> ($\\ce{SO2 + 2 NaOH -> Na2SO3 + H2O}$), (5) <strong>tlenek zasadowy + tlenek kwasowy</strong> (bezwodnie na gorąco, np. $\\ce{CaO + SiO2 ->[T] CaSiO3}$), (6) <strong>zasada/wodorotlenek + kwas</strong> (zobojętnianie, także dla nierozpuszczalnych wodorotlenków jak $\\ce{Cu(OH)2}$), (7) <strong>sól₁ + sól₂</strong> (obie sole wyjściowe muszą być dobrze rozpuszczalne w wodzie, a przynajmniej jeden z produktów musi wytrącać się jako osad!), (8) <strong>sól + kwas</strong> (kwas mocniejszy lub mniej lotny wypiera kwas słabszy/lotniejszy, np. $\\ce{CaCO3 + 2 HCl}$, lub powstaje nierozpuszczalna sól, wyjątek CKE: $\\ce{CuSO4 + H2S -> CuS v + H2SO4}$ ze względu na skrajnie niskie $K_{\\text{so}}(\\ce{CuS})$), (9) <strong>sól + zasada</strong> (strącenie osadu wodorotlenku lub wydzielenie gazowego $\\ce{NH3}$ z soli amonowej), (10) <strong>metal aktywniejszy + rozpuszczalna sól metalu mniej aktywnego</strong> ($\\ce{Fe + CuSO4 -> FeSO4 + Cu v}$, ale nigdy $\\ce{Na + CuSO4(aq)}$, bo sód reaguje gwałtownie z wodą!).",
          "W <strong>zapisach jonowych skróconych</strong> rozpisujemy na jony wyłącznie substancje spełniające oba kryteria jednocześnie: są dobrze rozpuszczalne w wodzie (sprawdź tablicę rozpuszczalności CKE!) i są mocnymi elektrolitami. W formie nierozpisanej pozostawiamy zawsze: <strong>osady</strong> ($\\ce{CaCO3}$, $\\ce{BaSO4}$, $\\ce{AgCl}$, $\\ce{Cu(OH)2}$, $\\ce{Al(OH)3}$), <strong>gazy</strong> ($\\ce{CO2}$, $\\ce{H2S}$, $\\ce{NH3}$, $\\ce{SO2}$), <strong>tlenki</strong>, czyste metale/niemetale oraz <strong>słabe elektrolity</strong> ($\\ce{H2O}$, $\\ce{HF}$, $\\ce{CH3COOH}$, $\\ce{NH3 * H2O}$, $\\ce{H3PO4}$, $\\ce{H2S}$). Reakcji bezwodnych (np. $\\ce{CaO + CO2}$, $\\ce{Fe + Cl2}$) nigdy nie zapisujemy w formie jonowej.",
          "$$[Wodorosole, hydroksosole i rozkład termiczny soli | kryterium CKE]\\ce{Ca(HCO3)2(aq) ->[T] CaCO3 v + CO2 ^ + H2O}, \\qquad \\ce{2 Cu(NO3)2(s) ->[T] 2 CuO(s) + 4 NO2 ^ + O2 ^}$$",
          "<strong>Wodorosole (sole kwaśne)</strong> takie jak $\\ce{NaHCO3}$, $\\ce{Ca(HCO3)2}$, $\\ce{NaH2PO4}$ czy $\\ce{Na2HPO4}$ powstają w reakcji kwasu wieloprotonowego z niedomiarem zasady (albo zasady z nadmiarem tlenku kwasowego, np. $\\ce{CaCO3 v + CO2 + H2O -> Ca(HCO3)2(aq)}$ — mechanizm tworzenia jaskiń krasowych i twardości przemijającej wody). Z kolei <strong>hydroksosole (sole zasadowe)</strong>, np. $\\ce{Cu2(OH)2CO3}$ czy $\\ce{Mg(OH)Cl}$, powstają przy niedomiarze kwasu wobec wodorotlenku wielowodorotlenowego i reagują z nadmiarem kwasu, przechodząc w sól obojętną oraz wodę ($\\ce{Mg(OH)Cl + HCl -> MgCl2 + H2O}$).",
          "W zadaniach z <strong>rozkładu termicznego soli</strong> opanuj trzy klasyczne grupy: (1) <strong>węglany</strong> metali grupy 1. (poza $\\ce{Li2CO3}$) nie rozkładają się podczas zwykłego prażenia, natomiast węglany berylowców i metali ciężkich rozkładają się na tlenek metalu i $\\ce{CO2}$ ($\\ce{CaCO3 ->[T] CaO + CO2 ^}$), a wodorowęglany ulegają rozkładowi już w temperaturze wrzenia wody; (2) <strong>azotany(V)</strong> rozkładają się w zależności od położenia metalu w szeregu aktywności: $\\ce{K/Na}$ dają azotan(III) + $\\ce{O2}$ ($\\ce{2 KNO3 ->[T] 2 KNO2 + O2 ^}$), metale od $\\ce{Mg}$ do $\\ce{Cu}$ dają tlenek metalu + $\\ce{NO2}$ + $\\ce{O2}$, a metale szlachetne ($\\ce{Ag}$, $\\ce{Hg}$) rozkładają się aż do wolnego metalu + $\\ce{NO2}$ + $\\ce{O2}$ ($\\ce{2 AgNO3 ->[T] 2 Ag + 2 NO2 ^ + O2 ^}$); (3) <strong>sole amonowe</strong> wykazują charakterystyczne schematy: $\\ce{NH4Cl(s) <=>[T] NH3 ^ + HCl ^}$, $\\ce{NH4NO2 ->[T] N2 ^ + 2 H2O}$, $\\ce{NH4NO3 ->[T] N2O ^ + 2 H2O}$ oraz wulkan chemiczny $\\ce{(NH4)2Cr2O7 ->[T] Cr2O3 + N2 ^ + 4 H2O}$.",
        ],
        workedExamples: [
          {
            title: "Projektowanie wieloetapowej syntezy soli: CuCl₂ oraz BaSO₄",
            taskPrompt:
              "Uczeń chce otrzymać w laboratorium roztwór chlorku miedzi(II) $\\ce{CuCl2}$ oraz osad siarczanu(VI) baru $\\ce{BaSO4}$. Wyjaśnij, dlaczego nie można otrzymać $\\ce{CuCl2}$ w reakcji miedzi z kwasem solnym, podaj dwie poprawne metody otrzymania $\\ce{CuCl2}$ oraz zapisz w formie jonowej skróconej dwie metody otrzymania $\\ce{BaSO4}$ (z dwiema różnymi parami substratów).",
            givenAndEquation:
              "Potencjał $E^\\circ(\\ce{Cu^2+/Cu}) = +0{,}34\\text{ V} \\gt 0$; w tabeli rozpuszczalności $\\ce{BaSO4}$ jest osadem, a $\\ce{BaCl2}$, $\\ce{Na2SO4}$, $\\ce{Ba(OH)2}$ i $\\ce{H2SO4}$ dobrze dysocjują.",
            steps: [
              "Wyklucz reakcję $\\ce{Cu + HCl}$: miedź leży za wodorem w szeregu aktywności metali ($E^\\circ \\gt 0$), więc nie wypiera wodoru z kwasów nieutleniających.",
              "Zaproponuj dwie poprawne metody otrzymania $\\ce{CuCl2}$: np. tlenek zasadowy + kwas ($\\ce{CuO + 2 HCl -> CuCl2 + H2O}$) lub synteza bezpośrednia metal + niemetal ($\\ce{Cu + Cl2 ->[T] CuCl2}$); dopuszczalne są także $\\ce{Cu(OH)2 + 2 HCl}$ lub $\\ce{CuCO3 + 2 HCl}$.",
              "Zapisz równania jonowe skrócone otrzymywania $\\ce{BaSO4}$: z dwóch rozpuszczalnych soli ($\\ce{BaCl2 + Na2SO4}$): $\\ce{Ba^2+(aq) + SO4^2-(aq) -> BaSO4 v}$, oraz z zasady i kwasu ($\\ce{Ba(OH)2 + H2SO4}$, pamiętając o jonach $\\ce{H+}$ i $\\ce{OH-}$ tworzących wodę!): $\\ce{Ba^2+(aq) + 2 OH-(aq) + 2 H+(aq) + SO4^2-(aq) -> BaSO4 v + 2 H2O(l)}$.",
            ],
            finalAnswer:
              "<strong>Miedź nie reaguje z $\\ce{HCl}$ ($E^\\circ \\gt 0$); $\\ce{CuCl2}$ można otrzymać z $\\ce{CuO + 2 HCl}$ lub $\\ce{Cu + Cl2}$, a $\\ce{BaSO4}$ strącić w reakcjach $\\ce{Ba^2+ + SO4^2- -> BaSO4 v}$ oraz $\\ce{Ba^2+ + 2 OH- + 2 H+ + SO4^2- -> BaSO4 v + 2 H2O}$.</strong>",
          },
          {
            title: "Rozkład termiczny azotanów(V) i soli amonowych — bilans gazów",
            taskPrompt:
              "Próbkę $0{,}20\\text{ mol}$ bezwodnego azotanu(V) srebra $\\ce{AgNO3}$ oraz osobno próbkę $0{,}20\\text{ mol}$ bezwodnego azotanu(V) magnezu $\\ce{Mg(NO3)2}$ wyprażono całkowicie do stałej masy. Zapisz oba równania reakcji, wskaż barwę pozostałości stałej w obu probówkach oraz porównaj łączną objętość gazów wydzielonych (w warunkach normalnych) w obu doświadczeniach.",
            givenAndEquation:
              "$\\ce{Ag}$ (metal szlachetny) $\\to$ metal + $\\ce{NO2}$ + $\\ce{O2}$; $\\ce{Mg}$ (grupa Mg–Cu) $\\to$ tlenek + $\\ce{NO2}$ + $\\ce{O2}$.",
            steps: [
              "Zapisz rozkład $\\ce{AgNO3}$: $\\ce{2 AgNO3(s) ->[T] 2 Ag(s) + 2 NO2(g) ^ + O2(g) ^}$; stałą pozostałością jest srebrzystoszary metal $\\ce{Ag}$. Z $0{,}20\\text{ mol}$ $\\ce{AgNO3}$ powstaje $0{,}20\\text{ mol}$ $\\ce{NO2}$ i $0{,}10\\text{ mol}$ $\\ce{O2}$, czyli łącznie $0{,}30\\text{ mol}$ gazów ($V_1 = 0{,}30 \\cdot 22{,}4 = 6{,}72\\text{ dm}^3$).",
              "Zapisz rozkład $\\ce{Mg(NO3)2}$: $\\ce{2 Mg(NO3)2(s) ->[T] 2 MgO(s) + 4 NO2(g) ^ + O2(g) ^}$; stałą pozostałością jest biały proszek $\\ce{MgO}$.",
              "Policz mole gazów z $0{,}20\\text{ mol}$ $\\ce{Mg(NO3)2}$: powstaje $0{,}40\\text{ mol}$ $\\ce{NO2}$ i $0{,}10\\text{ mol}$ $\\ce{O2}$, czyli łącznie $0{,}50\\text{ mol}$ gazów ($V_2 = 0{,}50 \\cdot 22{,}4 = 11{,}20\\text{ dm}^3$).",
            ],
            finalAnswer:
              "<strong>Z $0{,}20\\text{ mol}$ $\\ce{AgNO3}$ powstaje srebrzyste $\\ce{Ag}$ i $6{,}72\\text{ dm}^3$ gazów, a z $0{,}20\\text{ mol}$ $\\ce{Mg(NO3)2}$ biały $\\ce{MgO}$ oraz $11{,}20\\text{ dm}^3$ gazów.</strong>",
          },
        ],
        comparisonMatrix: {
          title: "Rozkład termiczny soli i właściwości wodorosoli/hydroksosoli w kluczu CKE",
          headers: [
            "Rodzaj soli",
            "Przykłady CKE",
            "Produkty rozkładu termicznego",
            "Uwaga lub reakcja charakterystyczna",
          ],
          rows: [
            [
              "Węglany metali 1. i 2. grupy",
              "$\\ce{Na2CO3}$ vs $\\ce{CaCO3}$",
              "$\\ce{Na2CO3}$ trwały; $\\ce{CaCO3 ->[T] CaO + CO2 ^}$",
              "$\\ce{Li2CO3}$ jako jedyny z grupy 1. rozkłada się do $\\ce{Li2O + CO2}$",
            ],
            [
              "Wodorowęglany",
              "$\\ce{Ca(HCO3)2}$, $\\ce{NaHCO3}$",
              "Węglan + $\\ce{CO2 ^}$ + $\\ce{H2O}$",
              "Gotowanie wody usuwa twardość przemijającą ($\\ce{CaCO3 v}$)",
            ],
            [
              "Azotany(V) $\\ce{K/Na}$ vs $\\ce{Mg–Cu}$ vs $\\ce{Ag/Hg}$",
              "$\\ce{KNO3}$, $\\ce{Cu(NO3)2}$, $\\ce{AgNO3}$",
              "Azotyn + $\\ce{O2}$ / Tlenek + $\\ce{NO2}$ + $\\ce{O2}$ / Metal + $\\ce{NO2}$ + $\\ce{O2}$",
              "W każdym przypadku wydziela się gazowy tlen $\\ce{O2}$",
            ],
            [
              "Sole amonowe",
              "$\\ce{NH4Cl}$, $\\ce{NH4NO3}$, $\\ce{(NH4)2Cr2O7}$",
              "$\\ce{NH3 + HCl}$ / $\\ce{N2O + 2 H2O}$ / $\\ce{Cr2O3 + N2 + 4 H2O}$",
              "Rozkład $\\ce{NH4NO2}$ daje czysty azot $\\ce{N2 + 2 H2O}$",
            ],
            [
              "Hydroksosole",
              "$\\ce{Cu2(OH)2CO3}$, $\\ce{Mg(OH)Cl}$",
              "$\\ce{2 CuO + CO2 ^ + H2O}$",
              "Z kwasami przechodzą w sole obojętne i wodę",
            ],
          ],
          caption:
            "Prażenie soli bezwodnych jest jednym z najczęstszych zadań łączących stechiometrię z chemią nieorganiczną.",
        },
        methodologyBox: {
          title:
            "Usuwanie przemijającej twardości wody wywołanej obecnością wodorowęglanu wapnia",
          scenario:
            "Do dwóch probówek wlano po $10\\text{ cm}^3$ klarownego, bezbarwnego roztworu wodorowęglanu wapnia $\\ce{Ca(HCO3)2(aq)}$ (wody o dużej twardości przemijającej). Probówkę 1 pozostawiono w temperaturze pokojowej ($20\\,^\\circ\\text{C}$), a probówkę 2 ogrzewano nad palnikiem do wrzenia przez 3 minuty.",
          researchProblem:
            "Czy ogrzewanie roztworu wodorowęglanu wapnia powoduje wytrącenie trudno rozpuszczalnego węglanu wapnia i zmniejszenie stężenia jonów $\\ce{Ca^2+}$ w roztworze?",
          hypothesis:
            "Ogrzewanie wodnego roztworu wodorowęglanu wapnia prowadzi do jego rozkładu termicznego z wytrąceniem białego osadu węglanu wapnia i wydzieleniem gazowego dwutlenku węgla.",
          independentVariable:
            "Temperatura roztworu wodorowęglanu wapnia ($20\\,^\\circ\\text{C}$ w probówce 1 vs ogrzewanie do wrzenia w probówce 2).",
          dependentVariable:
            "Pojawienie się białego zmętnienia/osadu $\\ce{CaCO3}$ oraz wydzielanie pęcherzyków bezbarwnego gazu.",
          controlSetup:
            "Probówka 1 z takim samym roztworem $\\ce{Ca(HCO3)2}$ utrzymywana w temperaturze pokojowej bez ogrzewania.",
          expectedConclusion:
            "Obserwacja: w probówce 1 roztwór pozostaje całkowicie klarowny, natomiast w probówce 2 roztwór mętnieje, wydzielają się pęcherzyki gazu i osadza się biały osad (kamień kotłowy). Wniosek: zachodzi rozkład $\\ce{Ca(HCO3)2(aq) -> CaCO3 v + CO2 ^ + H2O}$, co usuwa twardość przemijającą wody.",
        },
        keyTakeaways: [
          "Reakcja strąceniowa $\\text{sól}_1 + \\text{sól}_2$ wymaga, aby oba substraty były rozpuszczalne w wodzie (sprawdź tablicę rozpuszczalności CKE!), a jeden z produktów był osadem.",
          "W równaniu jonowym skróconym NIE rozpisuj osadów, gazów, tlenków, metali ani słabych elektrolitów ($\\ce{HF}$, $\\ce{CH3COOH}$, $\\ce{H3PO4}$, $\\ce{H2S}$, $\\ce{NH3 * H2O}$).",
          "Przemijającą twardość wody wywołują rozpuszczalne $\\ce{Ca(HCO3)2}$ i $\\ce{Mg(HCO3)2}$, które podczas gotowania rozkładają się do osadu węglanów i $\\ce{CO2}$.",
          "Prażenie azotanów(V) zależy od położenia metalu w szeregu aktywności: $\\ce{K/Na}$ $\\to$ azotyn + $\\ce{O2}$; $\\ce{Mg–Cu}$ $\\to$ tlenek + $\\ce{NO2}$ + $\\ce{O2}$; $\\ce{Ag/Hg}$ $\\to$ metal + $\\ce{NO2}$ + $\\ce{O2}$.",
          "Wodorosole ($\\ce{NaHCO3}$) reagują zarówno z mocnymi kwasami (wydzielając $\\ce{CO2}$), jak i z zasadami (tworząc sole obojętne, np. $\\ce{Na2CO3}$).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Zapis jonowy skrócony reakcji węglanu wapnia z kwasem octowym ma postać: CO₃²⁻ + 2 H⁺ → CO₂↑ + H₂O.",
            correctAnswer:
              "<strong>$\\ce{CaCO3}$ jest osadem, a $\\ce{CH3COOH}$ słabym kwasem</strong>, dlatego w zapisie jonowym skróconym obie substancje pozostają w formie niezdysocjowanej: $\\ce{CaCO3(s) + 2 CH3COOH(aq) -> Ca^2+(aq) + 2 CH3COO-(aq) + CO2 ^ + H2O(l)}$.",
            examinerReason:
              "Rozpisanie trudno rozpuszczalnej soli lub słabego elektrolitu w zapisie jonowym skutkuje automatycznym odebraniem punktu na arkuszu CKE.",
          },
          {
            wrongAnswer:
              "Miedź reaguje z rozcieńczonym kwasem solnym z wydzieleniem wodoru, tworząc chlorek miedzi(II).",
            correctAnswer:
              "<strong>Miedź ma dodatni potencjał standardowy (leży za wodorem w szeregu aktywności)</strong>, więc nie wypiera $\\ce{H2}$ z kwasów nieutleniających; $\\ce{CuCl2}$ otrzymujemy np. z $\\ce{CuO + 2 HCl}$, $\\ce{Cu(OH)2 + 2 HCl}$ albo $\\ce{Cu + Cl2}$.",
            examinerReason:
              "Użycie niemożliwej reakcji metalu szlachetnego lub półszlachetnego z kwasem solnym przekreśla cały schemat otrzymywania soli.",
          },
          {
            wrongAnswer:
              "Siarczan(VI) baru BaSO₄ można otrzymać w reakcji strąceniowej przez zmieszanie osadu BaCO₃ z wodnym roztworem Na₂SO₄.",
            correctAnswer:
              "<strong>W metodzie sól₁ + sól₂ oba substraty muszą być dobrze rozpuszczalne w wodzie</strong> — $\\ce{BaCO3}$ jest osadem i nie reaguje z $\\ce{Na2SO4(aq)}$; należy użyć rozpuszczalnej soli baru (np. $\\ce{BaCl2}$ lub $\\ce{Ba(NO3)2}$) albo przereagować $\\ce{BaCO3}$ z mocnym kwasem $\\ce{H2SO4}$.",
            examinerReason:
              "Nieuwzględnienie rozpuszczalności substratów w tabeli rozpuszczalności podczas projektowania reakcji strąceniowej.",
          },
          {
            wrongAnswer:
              "Podczas prażenia azotanu(V) sodu NaNO₃ powstają tlenek sodu Na₂O, dwutlenek azotu NO₂ i tlen O₂.",
            correctAnswer:
              "<strong>Azotany(V) litowców ($\\ce{NaNO3}$, $\\ce{KNO3}$) rozkładają się z utworzeniem azotanu(III) i tlenu</strong>: $\\ce{2 NaNO3 ->[T] 2 NaNO2 + O2 ^}$ (bez wydzielania brunatnego $\\ce{NO2}$).",
            examinerReason:
              "Mylenie schematu rozkładu azotanów(V) litowców ze schematem dla metali od magnezu do miedzi.",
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
            id: "chem-m6-l3-tf-2",
            type: "tf",
            statement:
              "Ogrzewanie stałego chlorku amonu NH₄Cl w probówce prowadzi do nieodwracalnego powstania cząsteczkowego azotu N₂ oraz chlorowodoru HCl.",
            isTrue: false,
            explanation:
              "Fałsz — NH₄Cl ulega odwracalnej dysocjacji termicznej do NH₃ i HCl (NH₄Cl ⇌ NH₃↑ + HCl↑), które w chłodniejszej części probówki ponownie łączą się w biały nalot NH₄Cl (czysty azot N₂ powstaje przy rozkładzie NH₄NO₂ lub (NH₄)₂Cr₂O₇).",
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
              "1) <strong>Reakcja strąceniowa</strong> (np. $\\ce{CaCl2 + Na3PO4}$), zapis jonowy skrócony: $\\ce{3 Ca^2+(aq) + 2 PO4^3-(aq) -> Ca3(PO4)2 v}$. 2) <strong>Z tlenkiem zasadowym i kwasem</strong> (lub tlenkiem kwasowym): $\\ce{3 CaO + 2 H3PO4 -> Ca3(PO4)2 v + 3 H2O}$ (albo $\\ce{6 CaO + P4O10 -> 2 Ca3(PO4)2}$).",
            rubricChecklist: [
              "zapisano poprawny zapis jonowy skrócony reakcji strąceniowej: 3 Ca²⁺ + 2 PO₄³⁻ → Ca₃(PO₄)₂↓",
              "zapisano poprawną reakcję cząsteczkową z udziałem tlenku wapnia CaO (z H₃PO₄ lub P₄O₁₀)",
              "zachowano poprawne współczynniki stechiometryczne w obu równaniach",
            ],
          },
          {
            id: "chem-m6-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz w formie jonowej skróconej równania dwóch reakcji wodorowęglanu sodu NaHCO₃ w roztworze wodnym: a) z mocnym kwasem HCl oraz b) z mocną zasadą NaOH.",
            modelAnswer:
              "a) <strong>Reakcja z mocnym kwasem</strong> (wydzielanie gazu): $\\ce{HCO3-(aq) + H+(aq) -> CO2(g) ^ + H2O(l)}$. b) <strong>Reakcja z mocną zasadą</strong> (przejście w sól obojętną): $\\ce{HCO3-(aq) + OH-(aq) -> CO3^2-(aq) + H2O(l)}$.",
            rubricChecklist: [
              "zapisano poprawny zapis jonowy skrócony z pominięciem jonów Na⁺ i Cl⁻ w pierwszym równaniu",
              "wskazano produkty CO₂↑ i H₂O w reakcji z kwasem",
              "zapisano poprawne przejście HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O",
            ],
          },
          {
            id: "chem-m6-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Rozstrzygnij i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Rozstrzygnij, czy po włożeniu żelaznego gwoździa do wodnego roztworu CuSO₄ oraz po włożeniu miedzianego drutu do wodnego roztworu FeSO₄ zajdą reakcje chemiczne. Dla zachodzącej reakcji zapisz równanie jonowe skrócone oraz opisz obserwację.",
            modelAnswer:
              "<strong>Reakcja zajdzie wyłącznie między żelazem a roztworem $\\ce{CuSO4}$</strong> (miedź jest mniej aktywna od żelaza i nie wypiera go z roztworu $\\ce{FeSO4}$). Równanie jonowe skrócone: $\\ce{Fe(s) + Cu^2+(aq) -> Fe^2+(aq) + Cu(s)}$. Obserwacja: <strong>na powierzchni gwoździa osadza się czerwonobrunatny (różowoczerwony) nalot miedzi</strong>, a niebieska barwa roztworu stopniowo blednie (staje się jasnozielona).",
            rubricChecklist: [
              "rozstrzygnięto, że zachodzi wyłącznie reakcja Fe + CuSO₄ (brak reakcji Cu + FeSO₄)",
              "zapisano równanie jonowe skrócone Fe + Cu²⁺ → Fe²⁺ + Cu",
              "opisano właściwe obserwacje (osad miedzi na żelazie i zmiana barwy roztworu)",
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
        estimatedMinutes: 21,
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
          "Trendy reaktywności pierwiastków bloków s i p (płomień litowców, wypieranie fluorowców, pasywacja i reakcje HNO₃/H₂SO₄), zależne od pH barwy manganu i chromu, identyfikacja Fe²⁺/Fe³⁺ z rodankiem oraz charakterystyczne kompleksy Cu i Ag.",
        coreExplanation: [
          "W <strong>bloku $s$</strong> aktywność redukująca metali rośnie w dół grupy: <strong>litowce</strong> reagują burzliwie z wodą do mocnych zasad i $\\ce{H2}$ (barwiąc płomień palnika: $\\ce{Li}$ — karminowoczerwony, $\\ce{Na}$ — intensywnie żółty, $\\ce{K}$ — fioletowy; dla berylowców: $\\ce{Ca}$ — ceglastoczerwony, $\\ce{Ba}$ — zielony). W grupie 2. wraz ze wzrostem liczby atomowej <strong>rośnie rozpuszczalność wodorotlenków</strong> ($\\ce{Mg(OH)2} \\lt \\ce{Ca(OH)2} \\lt \\ce{Ba(OH)2}$), lecz jednocześnie <strong>maleje rozpuszczalność siarczanów(VI)</strong> ($\\ce{MgSO4}$ dobrze rozpuszczalny, $\\ce{BaSO4}$ praktycznie nierozpuszczalny biały osad). W <strong>bloku $p$</strong> zdolność utleniająca <strong>fluorowców</strong> spada w dół grupy ($\\ce{F2 \\gt Cl2 \\gt Br2 \\gt I2}$), dlatego woda chlorowa wypiera $\\ce{Br2}$ z bromków i $\\ce{I2}$ z jodków (w warstwie cykloheksanu lub $\\ce{CCl4}$ brom barwi na pomarańczowobrunatno, a jod na fioletowo).",
          "W chemii <strong>azotowców i tlenowców</strong> kluczowa jest rola kwasów utleniających $\\ce{HNO3}$ i stężonego $\\ce{H2SO4}$. Glin, żelazo oraz chrom ulegają na zimno <strong>pasywacji</strong> w stężonym $\\ce{HNO3}$ oraz stężonym $\\ce{H2SO4}$ (powstaje szczelna warstewka tlenkowa chroniąca metal przed dalszym roztwarzaniem). Miedź i srebro (metale za wodorem) reagują z kwasami utleniającymi bez wydzielania wodoru: ze stężonym $\\ce{HNO3}$ miedź daje brunatny gaz $\\ce{NO2}$ ($\\ce{Cu + 4 HNO3(stęż.) -> Cu(NO3)2 + 2 NO2 ^ + 2 H2O}$), z rozcieńczonym $\\ce{HNO3}$ bezbarwny $\\ce{NO}$ (brunatniejący u wylotu probówki przy kontakcie z $\\ce{O2}$), a z gorącym stężonym $\\ce{H2SO4}$ gazowy $\\ce{SO2}$ o duszącym zapachu. Stężony $\\ce{H2SO4}$ ma ponadto silne właściwości higroskopijne i zwęglające (odwadniające sacharozę i celulozę).",
          "$$[Kluczowe barwy Cr i Fe oraz kompleksy Cu i Ag w CKE | LK(Cu) = 4, LK(Ag) = 2]\\ce{2 \\underset{\\text{żółty}}{CrO4^2-} + 2 H+ <=> \\underset{\\text{pomarańczowy}}{Cr2O7^2-} + H2O}, \\qquad \\ce{Cu(OH)2(s) + 4 NH3(aq) -> \\underset{\\text{szafirowy}}{[Cu(NH3)4]^2+} + 2 OH-}$$",
          "<strong>Mangan</strong> tworzy fioletowy jon manganianu(VII) $\\ce{MnO4-}$ ($+VII$), którego produkt redukcji oraz obserwowana barwa w probówce zależą ściśle od pH roztworu: w środowisku <strong>silnie kwasowym</strong> powstaje niemal bezbarwny/jasnoróżowy $\\ce{Mn^2+}$ ($+II$ — całkowite odbarwienie roztworu), w środowisku <strong>obojętnym</strong> wytrąca się brunatny osad $\\ce{MnO2 v}$ ($+IV$), a w <strong>silnie zasadowym</strong> (stężony $\\ce{NaOH}$/$\\ce{KOH}$) roztwór zmienia barwę na szmaragdowozieloną od jonu manganianu(VI) $\\ce{MnO4^2-}$ ($+VI$). Z kolei dla <strong>chromu</strong> przejście $\\ce{CrO4^2-}$ (żółty) $\\rightleftharpoons$ $\\ce{Cr2O7^2-}$ (pomarańczowy) jest odwracalną równowagą kwasowo-zasadową <strong>bez zmiany stopnia utlenienia ($+VI$)</strong>; dopiero reduktor w kwasie redukuje pomarańczowy $\\ce{Cr2O7^2-}$ do zielonego $\\ce{Cr^3+}$, natomiast w zasadzie $\\ce{H2O2}$ utlenia szmaragdowozielone $\\ce{[Cr(OH)4]-}$ z powrotem do żółtego $\\ce{CrO4^2-}$ ($\\ce{2 [Cr(OH)4]- + 3 H2O2 + 2 OH- -> 2 CrO4^2- + 8 H2O}$).",
          "W identyfikacji jonów <strong>żelaza, miedzi i srebra</strong> zapamiętaj dokładne barwy i wzory jonów kompleksowych CKE: kation $\\ce{Fe^2+}$ (roztwór bladozielony) z $\\ce{OH-}$ wytrąca brudnozielony osad $\\ce{Fe(OH)2}$ szybko brunatniejący na powietrzu wskutek utlenienia do rdzawobrunatnego $\\ce{Fe(OH)3}$; natomiast kation $\\ce{Fe^3+}$ (żółtobrunatny) z $\\ce{OH-}$ strąca od razu rdzawobrunatny $\\ce{Fe(OH)3}$, a z jonami rodankowymi $\\ce{SCN-}$ ($\\ce{KSCN}$) tworzy intensywnie <strong>krwistoczerwony kompleks $\\ce{[Fe(SCN)(H2O)5]^2+}$</strong> (w starszym zapisie szkolnym $\\ce{[Fe(SCN)3]}$). Jasnoniebieski osad $\\ce{Cu(OH)2}$ po ogrzaniu ulega dehydratacji do czarnego $\\ce{CuO}$, pod wpływem łagodnych reduktorów (np. glukozy w próbie Trommera) redukuje się do ceglastoczerwonego $\\ce{Cu2O}$, a w nadmiarze $\\ce{NH3(aq)}$ roztwarza się do szafirowego kompleksu $\\ce{[Cu(NH3)4]^2+}$. Analogicznie biały serowaty osad $\\ce{AgCl}$ (w odróżnieniu od kremowego $\\ce{AgBr}$ słabo rozpuszczalnego dopiero w stęż. $\\ce{NH3}$ i żółtego $\\ce{AgI}$ nierozpuszczalnego w $\\ce{NH3}$) roztwarza się w wodzie amoniakalnej do bezbarwnego liniowego kompleksu diamminasrebra(I) $\\ce{[Ag(NH3)2]+}$.",
        ],
        workedExamples: [
          {
            title: "Bilans elektronowo-jonowy reakcji redoks MnO₄⁻ i Cr(III) w różnych środowiskach",
            taskPrompt:
              "Zapisz w formie jonowej skróconej zbilansowane równania reakcji redoks: a) redukcji jonów $\\ce{MnO4-}$ przez jony $\\ce{SO3^2-}$ w środowisku silnie zasadowym ($\\ce{OH-}$) oraz b) utleniania chromu(III) z $\\ce{[Cr(OH)4]-}$ za pomocą $\\ce{H2O2}$ w środowisku zasadowym.",
            givenAndEquation:
              "W środowisku silnie zasadowym $\\ce{MnO4-}$ ($+VII$) redukuje się o $1e^-$ do $\\ce{MnO4^2-}$ ($+VI$), a $\\ce{H2O2}$ ($-I$) utlenia $\\ce{Cr(III)}$ do $\\ce{CrO4^2-}$ ($+VI$).",
            steps: [
              "Dla reakcji a) zapisz półreakcje w środowisku zasadowym: redukcja $\\ce{MnO4- + e- -> MnO4^2-}$ (×2) oraz utlenianie $\\ce{SO3^2- + 2 OH- -> SO4^2- + H2O + 2 e-}$ (×1).",
              "Po zsumowaniu półreakcji otrzymujesz zbilansowane równanie jonowe: $\\ce{2 MnO4-(aq) + SO3^2-(aq) + 2 OH-(aq) -> 2 MnO4^2-(aq) + SO4^2-(aq) + H2O(l)}$ (obserwacja: zmiana barwy roztworu z fioletowej na szmaragdowozieloną).",
              "Dla reakcji b) zapisz półreakcje: utlenianie $\\ce{[Cr(OH)4]- + 4 OH- -> CrO4^2- + 4 H2O + 3 e-}$ (×2) oraz redukcja $\\ce{H2O2 + 2 e- -> 2 OH-}$ (×3); po zsumowaniu i redukcji jonów $\\ce{OH-}$ otrzymujesz $\\ce{2 [Cr(OH)4]-(aq) + 3 H2O2(aq) + 2 OH-(aq) -> 2 CrO4^2-(aq) + 8 H2O(l)}$ (barwa zmienia się z zielonej na żółtą).",
            ],
            finalAnswer:
              "<strong>a) $\\ce{2 MnO4- + SO3^2- + 2 OH- -> 2 MnO4^2- + SO4^2- + H2O}$; b) $\\ce{2 [Cr(OH)4]- + 3 H2O2 + 2 OH- -> 2 CrO4^2- + 8 H2O}$.</strong>",
          },
          {
            title: "Identyfikacja kationów Fe²⁺, Fe³⁺, Cu²⁺ i Ag⁺ w czterech nieoznakowanych probówkach",
            taskPrompt:
              "W czterech probówkach znajdują się wodne roztwory: $\\ce{FeSO4}$, $\\ce{Fe2(SO4)3}$, $\\ce{CuSO4}$ oraz $\\ce{AgNO3}$. Zaproponuj jednoznaczny schemat ich rozróżnienia za pomocą jak najmniejszej liczby odczynników ($\\ce{KSCN}$, $\\ce{NaOH}$, $\\ce{NH3(aq)}$ lub $\\ce{HCl}$) i podaj obserwacje oraz wzory powstających kompleksów.",
            givenAndEquation:
              "$\\ce{Fe^3+}$ tworzy kompleks z $\\ce{SCN-}$; $\\ce{Cu^2+}$ i $\\ce{Ag+}$ tworzą aminakompleksy w nadmiarze $\\ce{NH3(aq)}$.",
            steps: [
              "Do próbek wszystkich czterech roztworów dodaj roztwór $\\ce{KSCN}$: wyłącznie w probówce z $\\ce{Fe2(SO4)3}$ pojawia się natychmiastowe intensywnie krwistoczerwone zabarwienie od kompleksu $\\ce{[Fe(SCN)(H2O)5]^2+}$.",
              "Do nowych próbek pozostałych trzech roztworów dodaj roztwór $\\ce{NaOH}$, a następnie w nadmiarze stężoną wodę amoniakalną $\\ce{NH3(aq)}$: w probówce z $\\ce{FeSO4}$ wytrąca się brudnozielony osad $\\ce{Fe(OH)2}$ brunatniejący na powietrzu (nie roztwarza się w $\\ce{NH3}$).",
              "W probówce z $\\ce{CuSO4}$ jasnoniebieski osad $\\ce{Cu(OH)2}$ roztwarza się w nadmiarze $\\ce{NH3(aq)}$ do intensywnie szafirowego roztworu $\\ce{[Cu(NH3)4]^2+}$, natomiast z $\\ce{AgNO3}$ przejściowy brunatny osad $\\ce{Ag2O}$ (lub biały $\\ce{AgCl}$ po dodaniu $\\ce{HCl}$) roztwarza się w nadmiarze $\\ce{NH3(aq)}$ do bezbarwnego roztworu zawierającego kation $\\ce{[Ag(NH3)2]+}$.",
            ],
            finalAnswer:
              "<strong>$\\ce{Fe^3+}$ daje krwistoczerwony $\\ce{[Fe(SCN)(H2O)5]^2+}$; $\\ce{Fe^2+}$ daje brudnozielony osad $\\ce{Fe(OH)2}$ (brunatniejący); $\\ce{Cu^2+}$ szafirowy $\\ce{[Cu(NH3)4]^2+}$; $\\ce{Ag+}$ bezbarwny kompleks $\\ce{[Ag(NH3)2]+}$.</strong>",
          },
        ],
        comparisonMatrix: {
          title: "Barwy kluczowych związków i jonów bloku d oraz wybranych prób CKE",
          headers: [
            "Jon / Układ",
            "Warunki / Odczynnik",
            "Barwa i postać produktu",
            "Równanie lub typ przemiany",
          ],
          rows: [
            [
              "$\\ce{MnO4-}$ (fioletowy)",
              "Reduktor w $\\ce{H+}$ / obojętnym / stęż. $\\ce{OH-}$",
              "Bezbarwny $\\ce{Mn^2+}$ / brunatny osad $\\ce{MnO2}$ / zielony $\\ce{MnO4^2-}$",
              "Redoks zależny od pH środowiska",
            ],
            [
              "$\\ce{CrO4^2-}$ (żółty) / $\\ce{Cr2O7^2-}$ (pomarańczowy)",
              "Zakwaszenie ($\\ce{H+}$) / alkalizacja ($\\ce{OH-}$)",
              "Pomarańczowy $\\ce{Cr2O7^2-}$ / żółty $\\ce{CrO4^2-}$",
              "Równowaga kwas–zasada ($+VI \\leftrightarrow +VI$, bez redoks)",
            ],
            [
              "$\\ce{Fe^2+}$ vs $\\ce{Fe^3+}$",
              "$\\ce{NaOH}$ oraz $\\ce{KSCN}$",
              "$\\ce{Fe(OH)2}$ brudnozielony; $\\ce{Fe(OH)3}$ brunatny; $\\ce{Fe^3+ + SCN-}$ krwistoczerwony",
              "Kompleks $\\ce{[Fe(SCN)(H2O)5]^2+}$ selektywny dla $\\ce{Fe^3+}$",
            ],
            [
              "$\\ce{Cu(OH)2}$ (jasnoniebieski)",
              "Nadmiar $\\ce{NH3(aq)}$ / ogrzewanie / glukoza",
              "Szafirowy roztwór / czarny osad / ceglasty osad",
              "$\\ce{[Cu(NH3)4]^2+}$ / $\\ce{CuO}$ / $\\ce{Cu2O}$",
            ],
            [
              "$\\ce{AgCl}$ (biały) vs $\\ce{AgBr}$ / $\\ce{AgI}$",
              "Nadmiar $\\ce{NH3(aq)}$",
              "$\\ce{AgCl}$ roztwarza się do bezbarwnego roztworu; $\\ce{AgI}$ pozostaje żółtym osadem",
              "$\\ce{AgCl + 2 NH3 -> [Ag(NH3)2]+ + Cl-}$",
            ],
            [
              "Halogeny $\\ce{Cl2, Br2, I2}$",
              "Wypieranie z $\\ce{Br-}$ i $\\ce{I-}$ + heksan",
              "Warstwa organiczna: pomarańczowa ($\\ce{Br2}$) lub fioletowa ($\\ce{I2}$)",
              "Spadek mocy utleniającej $\\ce{Cl2 \\gt Br2 \\gt I2}$",
            ],
          ],
          caption:
            "Zestawienie barwnych obserwacji z probówek wymaganych w zadaniach doświadczalnych arkuszy CKE.",
        },
        methodologyBox: {
          title:
            "Selektywna identyfikacja jonów Fe³⁺ obok jonów Fe²⁺ za pomocą rodanku potasu",
          scenario:
            "Uczeń otrzymał dwie probówki z wodnymi roztworami soli żelaza: w probówce 1 znajduje się świeżo przygotowany roztwór $\\ce{FeSO4}$ ($0{,}1\\text{ mol/dm}^3$), a w probówce 2 roztwór $\\ce{Fe2(SO4)3}$ ($0{,}1\\text{ mol/dm}^3$). Do obu probówek wkroplono po $1\\text{ cm}^3$ bezbarwnego roztworu rodanku potasu $\\ce{KSCN(aq)}$.",
          researchProblem:
            "Czy roztwór rodanku potasu pozwala jednoznacznie odróżnić jony żelaza(III) od jonów żelaza(II) w roztworze wodnym?",
          hypothesis:
            "Roztwór rodanku potasu tworzy krwistoczerwony kompleks wyłącznie z kationami żelaza(III), nie dając barwnej reakcji z czystymi jonami żelaza(II).",
          independentVariable:
            "Stopień utlenienia kationu żelaza w badanym roztworze ($\\ce{Fe^2+}$ w probówce 1 vs $\\ce{Fe^3+}$ w probówce 2).",
          dependentVariable:
            "Pojawienie się intensywnie krwistoczerwonego zabarwienia roztworu po dodaniu $\\ce{KSCN(aq)}$.",
          controlSetup:
            "Świeżo przygotowany roztwór $\\ce{FeSO4}$ z kroplą kwasu siarkowego(VI) chroniącą przed utlenieniem tlenem z powietrza (oraz ślepa próba samej wody z $\\ce{KSCN}$).",
          expectedConclusion:
            "Obserwacja: w probówce 1 nie obserwuje się krwistoczerwonego zabarwienia (roztwór pozostaje bladozielonkawy/prawie bezbarwny), natomiast w probówce 2 natychmiast pojawia się intensywnie krwistoczerwone zabarwienie. Wniosek: selektywnie z jonami $\\ce{SCN-}$ reagują wyłącznie jony $\\ce{Fe^3+}$, tworząc kompleks $[\\ce{Fe(SCN)(H2O)5}]^{2+}$.",
        },
        keyTakeaways: [
          "Produkt redukcji fioletowego $\\ce{MnO4-}$ zależy od odczynu: kwas $\\to$ bezbarwny $\\ce{Mn^2+}$; obojętny $\\to$ brunatny osad $\\ce{MnO2}$; stężona zasada $\\to$ szmaragdowozielony $\\ce{MnO4^2-}$.",
          "Przemiana $\\ce{CrO4^2-}$ (żółty) $\\leftrightarrow$ $\\ce{Cr2O7^2-}$ (pomarańczowy) zachodzi przez zmianę pH bez udziału elektronów (oba jony mają chrom na $+VI$).",
          "$\\ce{Fe^3+}$ wykrywamy rodankiem potasu $\\ce{KSCN}$ (krwistoczerwone zabarwienie $\\ce{[Fe(SCN)(H2O)5]^2+}$), co odróżnia go jednoznacznie od $\\ce{Fe^2+}$.",
          "Nadmiar $\\ce{NH3(aq)}$ roztwarza niebieski $\\ce{Cu(OH)2}$ do szafirowego $\\ce{[Cu(NH3)4]^2+}$ oraz biały $\\ce{AgCl}$ do bezbarwnego $\\ce{[Ag(NH3)2]+}$.",
          "W grupie 2. rozpuszczalność wodorotlenków rośnie w dół ($\\ce{Mg(OH)2} \\lt \\ce{Ba(OH)2}$), a siarczanów(VI) maleje ($\\ce{MgSO4} \\gg \\ce{BaSO4}$); w 17. grupie $\\ce{Cl2}$ wypiera $\\ce{Br2}$ i $\\ce{I2}$ z ich soli.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Zakwaszenie żółtego roztworu K₂CrO₄ kwasem siarkowym(VI) powoduje redukcję chromu(+VI) do pomarańczowego dichromianu.",
            correctAnswer:
              "<strong>W obu anionach ($\\ce{CrO4^2-}$ i $\\ce{Cr2O7^2-}$) chrom zachowuje ten sam stopień utlenienia $+VI$</strong>; zmiana barwy z żółtej na pomarańczową jest skutkiem przesunięcia równowagi kwasowo-zasadowej po wzroście $[\\ce{H+}]$.",
            examinerReason:
              "Klucz CKE bezwzględnie wymaga odróżniania równowag kwasowo-zasadowych (+VI ↔ +VI) od reakcji redoks (np. Cr₂O₇²⁻ → Cr³⁺ w obecności reduktora).",
          },
          {
            wrongAnswer:
              "Dodanie roztworu Na₂SO₃ do obojętnego lub zasadowego roztworu KMnO₄ powoduje całkowite odbarwienie roztworu do jonów Mn²⁺.",
            correctAnswer:
              "<strong>Do niemal bezbarwnego $\\ce{Mn^2+}$ mangan(VII) redukuje się tylko w środowisku silnie kwasowym</strong>; w obojętnym wytrąca się brunatny osad $\\ce{MnO2}$, a w silnie zasadowym roztwór staje się szmaragdowozielony od jonów $\\ce{MnO4^2-}$.",
            examinerReason:
              "Podanie błędnych obserwacji barwnych z probówki bez powiązania z odczynem środowiska to klasyczna strata punktu w zadaniach doświadczalnych.",
          },
          {
            wrongAnswer:
              "Miedź w reakcji z rozcieńczonym kwasem azotowym(V) wydziela gazowy wodór, a ze stężonym NO₂.",
            correctAnswer:
              "<strong>Miedź nie wypiera wodoru z żadnego kwasu ($E^\\circ \\gt 0$)</strong>: w reakcji z rozcieńczonym $\\ce{HNO3}$ wydziela się bezbarwny gazowy $\\ce{NO}$ (który dopiero na powietrzu utlenia się do brunatnego $\\ce{NO2}$), a ze stężonym $\\ce{HNO3}$ powstaje od razu brunatny $\\ce{NO2}$.",
            examinerReason:
              "Przypisywanie reakcjom metali szlachetnych z kwasem utleniającym wydzielania wodoru jest jednym z najcięższych błędów rzeczowych CKE.",
          },
          {
            wrongAnswer:
              "Żelazny gwóźdź wrzucony na zimno do stężonego kwasu azotowego(V) roztwarza się gwałtownie z wydzieleniem brunatnych tlenków azotu.",
            correctAnswer:
              "<strong>Żelazo, glin i chrom ulegają na zimno pasywacji w stężonym $\\ce{HNO3}$ i stężonym $\\ce{H2SO4}$</strong> — na powierzchni metalu tworzy się szczelna, ochronna warstewka tlenkowa hamująca dalszą reakcję.",
            examinerReason:
              "Pominięcie zjawiska pasywacji Fe, Al i Cr w stężonych kwasach utleniających na zimno.",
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
            id: "chem-m6-l4-tf-2",
            type: "tf",
            statement:
              "Wprowadzenie wody chlorowej do bezbarwnego wodnego roztworu bromku potasu z dodatkiem cykloheksanu powoduje zabarwienie górnej warstwy organicznej na kolor pomarańczowobrunatny wskutek wydzielenia wolnego bromu.",
            isTrue: true,
            explanation:
              "Prawda — chlor jest silniejszym utleniaczem niż brom (Cl₂ + 2 Br⁻ → 2 Cl⁻ + Br₂), a wydzielony Br₂ dobrze rozpuszcza się w niepolarnym cykloheksanie.",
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
              "Etap 1: <strong>Wytrąca się jasnoniebieski, galaretowaty osad wodorotlenku miedzi(II)</strong>: $\\ce{Cu^2+(aq) + 2 OH-(aq) -> Cu(OH)2 v}$. Etap 2: <strong>Osad roztwarza się, a roztwór przyjmuje intensywną szafirową (ciemnoniebieską) barwę</strong> wskutek powstania jonu kompleksowego: $\\ce{Cu(OH)2(s) + 4 NH3(aq) -> [Cu(NH3)4]^2+(aq) + 2 OH-(aq)}$.",
            rubricChecklist: [
              "opisano wytrącenie niebieskiego osadu Cu(OH)₂ oraz podano zapis jonowy Cu²⁺ + 2 OH⁻ → Cu(OH)₂↓",
              "opisano roztworzenie osadu i powstanie szafirowego (ciemnoniebieskiego) roztworu",
              "zapisano poprawne równanie jonowe tworzenia kationu [Cu(NH₃)₄]²⁺",
            ],
          },
          {
            id: "chem-m6-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz i porównaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz w formie cząsteczkowej równania reakcji miedzi ze stężonym kwasem azotowym(V) oraz z rozcieńczonym kwasem azotowym(V). Wskaż różnicę w obserwowanym gazie bezpośrednio nad roztworem tuż po rozpoczęciu reakcji.",
            modelAnswer:
              "Ze stężonym $\\ce{HNO3}$: $\\ce{Cu + 4 HNO3(stęż.) -> Cu(NO3)2 + 2 NO2 ^ + 2 H2O}$ — bezpośrednio nad roztworem wydziela się <strong>brunatny gaz ($\\ce{NO2}$)</strong>. Z rozcieńczonym $\\ce{HNO3}$: $\\ce{3 Cu + 8 HNO3(rozc.) -> 3 Cu(NO3)2 + 2 NO ^ + 4 H2O}$ — u wylotu roztworu pojawia się <strong>bezbarwny gaz ($\\ce{NO}$)</strong>, który dopiero w kontakcie z tlenem z powietrza brunatnieje.",
            rubricChecklist: [
              "zapisano zbilansowane równanie reakcji miedzi ze stężonym HNO₃ (produkt NO₂)",
              "zapisano zbilansowane równanie reakcji miedzi z rozcieńczonym HNO₃ (produkt NO)",
              "odróżniono brunatny gaz NO₂ od bezbarwnego NO ulegającego utlenieniu na powietrzu",
            ],
          },
          {
            id: "chem-m6-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Opisz i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Do roztworu chlorku żelaza(II) FeCl₂ dodano roztworu NaOH, a następnie do zakwaszonej próbki FeCl₂ wkroplono wody utlenionej H₂O₂ i dodano roztworu KSCN. Opisz obserwacje z obu prób oraz zapisz równania jonowe obu reakcji z udziałem jonów żelaza (utlenienia H₂O₂ i reakcji barwnej z SCN⁻).",
            modelAnswer:
              "W próbie z $\\ce{NaOH}$ wytrąca się <strong>brudnozielony osad $\\ce{Fe(OH)2}$, który na powietrzu brunatnieje</strong> ($\\ce{Fe(OH)3}$). W drugiej próbie roztwór po dodaniu $\\ce{H2O2}$ i $\\ce{KSCN}$ przyjmuje <strong>intensywnie krwistoczerwone zabarwienie</strong>. Równanie utlenienia w kwasie: $\\ce{2 Fe^2+ + H2O2 + 2 H+ -> 2 Fe^3+ + 2 H2O}$; równanie powstawania kompleksu: $\\ce{Fe^3+ + SCN- + 5 H2O -> [Fe(SCN)(H2O)5]^2+}$ (dopuszcza się $\\ce{Fe^3+ + 3 SCN- -> [Fe(SCN)3]}$).",
            rubricChecklist: [
              "opisano wytrącenie brudnozielonego osadu Fe(OH)₂ brunatniejącego na powietrzu oraz krwistoczerwoną barwę w drugiej próbie",
              "zapisano zbilansowane równanie jonowe utlenienia Fe²⁺ do Fe³⁺ przez H₂O₂ w środowisku kwasowym",
              "zapisano poprawne równanie tworzenia kompleksu rodankowego żelaza(III)",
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
