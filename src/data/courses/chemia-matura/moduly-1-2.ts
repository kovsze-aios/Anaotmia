import type { SportNotesLesson, SportNotesModule } from "@/types/courses";

function makeChemLesson(
  input: Omit<SportNotesLesson, "contentHtml" | "duration"> & {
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

export const CHEM_MODULY_1_2: SportNotesModule[] = [
  {
    id: "chem-mod-1",
    title: "Moduł 1: Strategia CKE, Stechiometria i Laboratorium",
    isFreePreview: true,
    lessons: [
      makeChemLesson({
        id: "chem-m1-l1",
        title:
          "Czasowniki operacyjne CKE z chemii, zapisy jonowe, zaokrąglanie i jednostki obliczeniowe",
        estimatedMinutes: 13,
        examWeightLabel: "Pewniak CKE • 6–10 pkt za precyzję zapisu",
        isFreePreview: true,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-1-zadania-i-zakres-chemii-nieorganicznej",
        relatedChapter: {
          label: "Zadania i zakres chemii nieorganicznej (Chemia CKE)",
          href: "/theory/chemia/chem1-czesc-1-zadania-i-zakres-chemii-nieorganicznej",
        },
        summary:
          "Zasady punktacji CKE w zadaniach rachunkowych i otwartych: rozróżnianie czasowników operacyjnych, poprawne zapisy jonowe skrócone, kontrola cyfr znaczących oraz przeliczanie jednostek.",
        coreExplanation: [
          "Egzaminator CKE ocenia odpowiedzi otwarte według ścisłego klucza czasowników operacyjnych. Polecenie <strong>„Podaj / Napisz / Określ”</strong> wymaga zwięzłego faktu, wzoru lub wartości bez zbędnego komentarza, ponieważ dodatkowa błędna informacja merytoryczna odbiera punkt. Z kolei <strong>„Wyjaśnij”</strong> oraz <strong>„Uzasadnij”</strong> wymuszają ciąg przyczynowo-skutkowy (np. odwołanie do zmiany położenia stanu równowagi, energii wiązania lub wartości potencjałów standardowych $E^\\circ$).",
          "Przy zapisie <strong>równania reakcji w formie jonowej skróconej</strong> w środowisku wodnym rozpisujemy na jony wyłącznie substancje spełniające oba warunki naraz: są dobrze rozpuszczalne w wodzie oraz są <strong>mocnymi elektrolitami</strong> (mocne kwasy: $\\ce{HCl}$, $\\ce{HBr}$, $\\ce{HI}$, $\\ce{HNO3}$, $\\ce{H2SO4}$, $\\ce{HClO4}$; wodorotlenki litowców i cięższych berylowców od $\\ce{Ca(OH)2}$ w dół; sole rozpuszczalne wg tabeli rozpuszczalności). Słabe elektrolity (np. $\\ce{HF}$, $\\ce{CH3COOH}$, $\\ce{NH3*H2O}$, $\\ce{H2S}$), osady, gazy, woda oraz metale pozostają w zapisie niezdysocjowane.",
          "$$[Zapis jonowy skrócony — mocny vs słaby elektrolit | CKE]\\ce{CH3COOH(aq) + OH-(aq) -> CH3COO-(aq) + H2O(l)} \\qquad | \\qquad \\ce{CaCO3(s) + 2 H3O+(aq) -> Ca^2+(aq) + CO2(g) ^ + 3 H2O(l)}$$",
          "W zadaniach rachunkowych obowiązuje zasada zachowania pełnej dokładności na etapach pośrednich (minimum 4 cyfry znaczące lub zapis w postaci ułamka zwykłego) i zaokrąglenia dopiero wyniku końcowego zgodnie z poleceniem. Zawsze ujednolicaj jednostki przed podstawieniem do wzoru: $1\\text{ dm}^3 = 1000\\text{ cm}^3 = 10^{-3}\\text{ m}^3$, $1\\text{ hPa} = 0{,}1\\text{ kPa}$, a temperatura bezwzględna w skali Kelvina to $T = t + 273{,}15$ (lub $t + 273$ według tablic CKE).",
        ],
        keyTakeaways: [
          "W zapisie jonowym skróconym zawsze redukujesz jony obserwatorów i sprawdzasz bilans ładunku po obu stronach strzałki.",
          "Słabe kwasy ($\\ce{HF}$, $\\ce{CH3COOH}$, $\\ce{H2CO3}$) i osady w równaniach jonowych zapisujemy w formie cząsteczkowej.",
          "Przedwczesne zaokrąglenie liczby moli w kroku pośrednim może zmienić drugą cyfrę po przecinku i kosztować utratę punktu za wynik.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Reakcja roztwarzania węglanu wapnia w kwasie solnym w formie jonowej skróconej: CO₃²⁻ + 2 H⁺ → H₂O + CO₂.",
            correctAnswer:
              "Węglan wapnia jest osadem trudno rozpuszczalnym w wodzie, dlatego nie rozpisujemy go na jony: $\\ce{CaCO3(s) + 2 H+(aq) -> Ca^2+(aq) + CO2(g) ^ + H2O(l)}$ (lub z $\\ce{H3O+}$).",
            examinerReason:
              "Rozpisanie trudno rozpuszczalnej soli na jony narusza podstawową regułę zapisu jonowego skróconego i skutkuje 0 pkt za równanie.",
          },
          {
            wrongAnswer:
              "Zapis jonowy reakcji kwasu octowego z zasadą sodową: H⁺ + OH⁻ → H₂O.",
            correctAnswer:
              "Kwas octowy jest słabym elektrolitem, więc w formie jonowej skróconej zapisujemy go w postaci cząsteczkowej: $\\ce{CH3COOH + OH- -> CH3COO- + H2O}$.",
            examinerReason:
              "Równanie $\\ce{H+ + OH- -> H2O}$ dotyczy wyłącznie zobojętniania mocnego kwasu mocną zasadą.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m1-l1-tf",
            type: "tf",
            statement:
              "W skróconym zapisie jonowym reakcji wytrącania osadu siarczku miedzi(II) z roztworu siarczanu(VI) miedzi(II) pod wpływem siarkowodoru cząsteczkę H₂S należy zapisać jako niezdysocjowaną.",
            isTrue: true,
            explanation:
              "Prawda — siarkowodór jest bardzo słabym elektrolitem, dlatego zgodnie z regułami CKE w równaniu jonowym skróconym pozostaje w zapisie cząsteczkowym: Cu²⁺ + H₂S → CuS↓ + 2 H⁺.",
          },
          {
            id: "chem-m1-l1-mcq",
            type: "mcq",
            question:
              "Które równanie poprawnie przedstawia zapis jonowy skrócony reakcji fluorowodoru (słabego kwasu) z wodorotlenkiem potasu w roztworze wodnym?",
            options: [
              "H⁺(aq) + OH⁻(aq) → H₂O(l)",
              "HF(aq) + KOH(aq) → KF(aq) + H₂O(l)",
              "HF(aq) + OH⁻(aq) → F⁻(aq) + H₂O(l)",
              "H⁺(aq) + F⁻(aq) + K⁺(aq) + OH⁻(aq) → K⁺(aq) + F⁻(aq) + H₂O(l)",
            ],
            correctIndex: 2,
            explanation:
              "KOH jest mocnym elektrolitem (rozpisujemy na K⁺ i OH⁻), KF jest dobrze rozpuszczalną solą (K⁺ i F⁻), natomiast HF to słaby kwas i pozostaje w formie cząsteczkowej. Po skróceniu K⁺ otrzymujemy HF(aq) + OH⁻(aq) → F⁻(aq) + H₂O(l).",
          },
          {
            id: "chem-m1-l1-open",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–1 pkt",
            prompt:
              "Napisz w formie jonowej skróconej równanie reakcji zachodzącej po dodaniu roztworu kwasu azotowego(V) do stałego wodorotlenku miedzi(II).",
            modelAnswer:
              "Cu(OH)₂(s) + 2 H⁺(aq) → Cu²⁺(aq) + 2 H₂O(l) (dopuszczalny jest również zapis z jonami oksoniowymi: Cu(OH)₂ + 2 H₃O⁺ → Cu²⁺ + 4 H₂O).",
            rubricChecklist: [
              "pozostawiono trudno rozpuszczalny osad Cu(OH)₂ w formie niezdysocjowanej po stronie substratów",
              "zapisano jony H⁺ (lub H₃O⁺) z mocnego kwasu HNO₃ oraz pominięto jony obserwatorowe NO₃⁻",
              "zastosowano poprawne współczynniki stechiometryczne i zachowano bilans ładunku (+2 po obu stronach)",
            ],
          },
        ],
        audioSummaryScript:
          "Na maturze z chemii punkty tracimy najczęściej nie przez brak wiedzy, lecz przez nieprecyzyjny zapis. Przy równaniach jonowych skróconych pamiętaj o dwóch żelaznych regułach: rozpisujesz na jony wyłącznie mocne elektrolity dobrze rozpuszczalne w wodzie, czyli mocne kwasy, mocne zasady i rozpuszczalne sole. Wszelkie osady, gazy, woda oraz słabe kwasy, takie jak kwas fluorowodorowy, octowy czy siarkowodorowy, pozostają w zapisie cząsteczkowym. Zawsze sprawdzaj bilans ładunku po obu stronach równania. W obliczeniach nie zaokrąglaj wyników pośrednich, pilnuj przeliczeń decymetrów sześciennych na centymetry i stosuj dokładność końcową zgodną z poleceniem zadania.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Zadania z chemii nieorganicznej: sprawdź wymagania dotyczące równań jonowych skróconych",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2022 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2022-maj-f2015",
            taskHint:
              "Przećwicz poprawność zapisu jonowego przy roztwarzaniu osadów i zobojętnianiu",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m1-l2",
        title:
          "Stechiometria reakcji: mol, masa/objętość molowa, wydajność i dobór substratu w nadmiarze/niedomiarze",
        estimatedMinutes: 16,
        examWeightLabel: "Pewniak CKE • 5–9 pkt w każdym arkuszu",
        isFreePreview: true,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-209-stechiometria-mol-prawa-gazowe-wydajnosc-i-czystosc-substratow",
        relatedChapter: {
          label: "Stechiometria: mol, prawa gazowe, wydajność i czystość (Chemia CKE)",
          href: "/theory/chemia/chem1-czesc-209-stechiometria-mol-prawa-gazowe-wydajnosc-i-czystosc-substratow",
        },
        summary:
          "Uniwersalny algorytm obliczeń stechiometrycznych na molach: przeliczanie masy i objętości gazów w warunkach normalnych, identyfikacja substratu limitującego oraz uwzględnianie czystości surowców i wydajności reakcji.",
        coreExplanation: [
          "Podstawą każdego zadania stechiometrycznego CKE jest przejście z danych wejściowych na <strong>liczbę moli ($n$)</strong> zgodnie ze zbilansowanym równaniem reakcji: $n = \\frac{m}{M} = \\frac{N}{N_A} = \\frac{V}{V_m}$, gdzie w <strong>warunkach normalnych</strong> ($T = 273{,}15\\text{ K}$, $p = 1013{,}25\\text{ hPa}$) objętość molowa każdego gazu doskonałego wynosi $V_m = 22{,}4\\text{ dm}^3/\\text{mol}$. Pamiętaj, aby przed użyciem $V_m$ upewnić się, że dana substancja jest w tych warunkach gazem (np. $\\ce{H2O}$ lub $\\ce{SO3}$ w $0\\,^\\circ\\text{C}$ nie są gazami!).",
          "Gdy w treści zadania podano ilości obu substratów $A$ i $B$ reagujących według równania $a\\,A + b\\,B \\to c\\,C$, bezwzględnie wykonaj test na <strong>substrat limitujący (w niedomiarze)</strong>. Oblicz ilorazy $\\frac{n_A}{a}$ oraz $\\frac{n_B}{b}$ — mniejsza z tych dwóch wartości wskazuje substrat w niedomiarze, który przereaguje w całości i wyznaczy maksymalną teoretyczną ilość produktu $C$ ($n_{C,\\text{teor}} = c \\cdot \\min(\\frac{n_A}{a}, \\frac{n_B}{b})$).",
          "$$[Substrat limitujący, czystość surowca i wydajność reakcji | klucz CKE]W = \\frac{n_{\\text{rzecz}}}{n_{\\text{teor}}} \\cdot 100\\%, \\qquad m_{\\text{czysta}} = m_{\\text{techniczna}} \\cdot \\frac{p_{\\text{czystości}}}{100\\%}$$",
          "W zadaniach z <strong>wydajnością</strong> ($W \\lt 100\\%$) pamiętaj o kierunku obliczeń: gdy liczysz rzeczywistą masę otrzymanego produktu z podanej ilości substratu, wynik teoretyczny <strong>mnożysz</strong> przez $W$ (uzyskujesz mniej produktu). Odwrotnie — gdy na podstawie uzyskanej masy produktu wyznaczasz wymaganą masę substratu lub surowca z zanieczyszczeniami, zapotrzebowanie teoretyczne <strong>dzielisz</strong> przez $W$ oraz przez ułamek czystości, ponieważ surowca trzeba użyć więcej.",
        ],
        keyTakeaways: [
          "Objętość molowa $V_m = 22{,}4\\text{ dm}^3/\\text{mol}$ dotyczy wyłącznie gazów w warunkach normalnych (273,15 K, 1013,25 hPa).",
          "Przy dwóch substratach zawsze porównuj ilorazy $n_i / \\nu_i$, aby uniknąć liczenia produktu z substratu użytego w nadmiarze.",
          "Wydajność wieloetapowa jest iloczynem wydajności poszczególnych etapów: $W_{\\text{całk}} = W_1 \\cdot W_2$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W reakcji spalania 1 mol CH₄ + 2 mol O₂ → CO₂ + 2 H₂O w warunkach normalnych objętość 2 moli powstałej wody wynosi 44,8 dm³.",
            correctAnswer:
              "W warunkach normalnych (0 °C, 1013,25 hPa) woda jest cieczą, więc do obliczenia jej objętości nie wolno stosować objętości molowej gazu $V_m = 22{,}4\\text{ dm}^3/\\text{mol}$.",
            examinerReason:
              "Stosowanie prawa Avogadra i stałej $22{,}4\\text{ dm}^3/\\text{mol}$ do cieczy lub ciał stałych to klasyczna pułapka maturalna dyskwalifikująca obliczenia.",
          },
          {
            wrongAnswer:
              "Aby otrzymać 10 g estru z wydajnością 80%, wystarczy użyć substratu w ilości odpowiadającej 8 g produktu (10 g × 0,8).",
            correctAnswer:
              "Skoro wydajność wynosi 80%, teoretyczna ilość produktu (odpowiadająca ilości zużytego substratu) musi być większa: $m_{\\text{teor}} = \\frac{10\\text{ g}}{0{,}80} = 12{,}5\\text{ g}$.",
            examinerReason:
              "Pomylenie kierunku stosowania wydajności przy przejściu od masy produktu do wymaganej masy substratu.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m1-l2-tf",
            type: "tf",
            statement:
              "Jeżeli w reakcji syntezy amoniaku N₂ + 3 H₂ → 2 NH₃ zmieszano 2 mole azotu i 3 mole wodoru, to substratem limitującym jest azot, ponieważ jego liczba moli jest mniejsza niż liczba moli wodoru.",
            isTrue: false,
            explanation:
              "Fałsz — dzielimy liczbę moli przez współczynnik stechiometryczny: dla azotu 2 / 1 = 2, a dla wodoru 3 / 3 = 1. Mniejszy iloraz ma wodór, więc to wodór jest substratem limitującym (przereaguje 1 mol N₂ i 3 mole H₂, pozostanie 1 mol N₂ w nadmiarze).",
          },
          {
            id: "chem-m1-l2-mcq",
            type: "mcq",
            question:
              "Ile gramów tlenku wapnia (M = 56 g/mol) o czystości 80% (zanieczyszczenia nie reagują) znajduje się w próbce zawierającej 4,0 mole czystego CaO?",
            options: ["179,2 g", "224,0 g", "280,0 g", "350,0 g"],
            correctIndex: 2,
            explanation:
              "Masa czystego CaO wynosi m = 4,0 mol × 56 g/mol = 224,0 g. Ponieważ stanowi to 80% masy całej próbki technicznej, masa próbki wynosi 224,0 g / 0,80 = 280,0 g.",
          },
          {
            id: "chem-m1-l2-open",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zmieszano 11,2 dm³ chlorowodoru (warunki normalne) z 11,2 dm³ amoniaku (warunki normalne), uzyskując stały chlorek amonu z wydajnością 85%. Oblicz masę otrzymanego NH₄Cl (M = 53,5 g/mol).",
            modelAnswer:
              "n(HCl) = 11,2 / 22,4 = 0,50 mol; n(NH₃) = 11,2 / 22,4 = 0,50 mol. Reakcja HCl + NH₃ → NH₄Cl zachodzi w stosunku 1:1, więc oba substraty są w ilościach stechiometrycznych i n_teor(NH₄Cl) = 0,50 mol. Masa teoretyczna: 0,50 × 53,5 = 26,75 g. Masa rzeczywista przy wydajności 85%: m = 26,75 × 0,85 = 22,74 g (22,7 g).",
            rubricChecklist: [
              "poprawnie przeliczono objętości obu gazów na liczbę moli (po 0,50 mol)",
              "wyznaczono teoretyczną liczbę moli i masę NH₄Cl (0,50 mol; 26,75 g)",
              "uwzględniono wydajność 85% i podano prawidłowy wynik końcowy z jednostką (ok. 22,7 g)",
            ],
          },
        ],
        audioSummaryScript:
          "Każde zadanie stechiometryczne rozwiązuj w jednym, powtarzalnym rytmie: najpierw zbilansuj równanie, potem przelicz wszystkie dane na mole. Gdy masz ilości dwóch substratów, nigdy nie zgaduj na oko, który się wyczerpie pierwszy. Podziel liczbę moli każdego substratu przez jego współczynnik stechiometryczny z równania. Mniejsza wartość wyznacza substrat limitujący i to od niej liczysz produkty. Pamiętaj też o kierunku pracy z wydajnością i czystością surowca: gdy wyznaczasz masę uzyskanego produktu, wynik teoretyczny mnożysz przez wydajność, a gdy liczysz potrzebną ilość technicznego substratu, dzielisz przez wydajność i zawartość czystego składnika.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Zadania obliczeniowe ze stechiometrii reakcji z wydajnością i czystością",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2021 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2021-maj-f2015",
            taskHint:
              "Przećwicz identyfikację substratu w nadmiarze i bilans mieszaniny poreakcyjnej",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m1-l3",
        title:
          "Równanie Clapeyrona (pV = nRT), gęstość i mieszaniny gazów, wzory empiryczne i rzeczywiste",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 3–6 pkt w zadaniach gazowych",
        isFreePreview: true,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-105-kinetyczna-teoria-gazow-i-wyznaczanie-masy-molowej",
        relatedChapter: {
          label: "Kinetyczna teoria gazów i wyznaczanie masy molowej (Chemia CKE)",
          href: "/theory/chemia/chem1-czesc-105-kinetyczna-teoria-gazow-i-wyznaczanie-masy-molowej",
        },
        summary:
          "Zastosowanie równania stanu gazu doskonałego w dowolnych warunkach p i T, wyznaczanie gęstości bezwzględnej i względnej gazów, średnia masa molowa mieszaniny oraz ustalanie wzoru empirycznego i rzeczywistego związku.",
        coreExplanation: [
          "Gdy reakcja lub pomiar objętości gazu nie zachodzi w warunkach normalnych, stosujesz <strong>równanie Clapeyrona</strong>: $pV = nRT$. W układzie najczęściej używanym w tablicach CKE stała gazowa wynosi $R = 8{,}314\\text{ J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1} = 8{,}314\\text{ kPa}\\cdot\\text{dm}^3\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1} = 83{,}14\\text{ hPa}\\cdot\\text{dm}^3\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$. Zawsze pilnuj spójności pary jednostek $(p, V)$ — najbezpieczniej zamienić ciśnienie na $\\text{hPa}$ (lub $\\text{kPa}$) oraz objętość na $\\text{dm}^3$.",
          "Przekształcając równanie Clapeyrona dla $n = \\frac{m}{M}$ i gęstości $d = \\frac{m}{V}$, wyprowadzasz wzór na <strong>masę molową gazu na podstawie gęstości</strong>: $M = \\frac{dRT}{p}$. W warunkach normalnych upraszcza się on do $M = d \\cdot 22{,}4$. Dla pary gazów $A$ i $B$ w tych samych warunkach $(p, T)$ <strong>gęstość względna</strong> równa jest stosunkowi ich mas molowych: $d_{A/B} = \\frac{d_A}{d_B} = \\frac{M_A}{M_B}$, co pozwala błyskawicznie znaleźć $M_A$ bez znajomości $p$ i $T$.",
          "$$[Clapeyron, średnia masa molowa mieszaniny i gęstość gazu | wzory CKE]pV = \\frac{m}{M}RT, \\qquad d = \\frac{pM}{RT}, \\qquad \\overline{M} = x_1 M_1 + x_2 M_2 = \\frac{\\varphi_1}{100\\%} M_1 + \\frac{\\varphi_2}{100\\%} M_2$$",
          "Dla mieszaniny gazów doskonałych udział objętościowy $\\varphi_i$ równy jest udziałowi molowemu $x_i = \\frac{n_i}{n_{\\text{całk}}}$ (prawo Avogadra). W zadaniach na <strong>wzór empiryczny (najprostszy)</strong> wyznaczasz stosunek molowy pierwiastków $n_C : n_H : n_O = \\frac{\\%C}{M_C} : \\frac{\\%H}{M_H} : \\frac{\\%O}{M_O}$, sprowadzając go do najmniejszych liczb całkowitych, a następnie wyliczasz krotność $k = \\frac{M_{\\text{rzecz}}}{M_{\\text{emp}}}$, aby otrzymać wzór rzeczywisty.",
        ],
        keyTakeaways: [
          "W równaniu $pV = nRT$ temperaturę wyrażamy wyłącznie w kelwinach ($T = t + 273{,}15\\text{ K}$).",
          "Gęstość gazu względem powietrza $d_{X/\\text{pow}} = M_X / 29$ od razu pozwala wyliczyć przybliżoną masę molową nieznanego gazu.",
          "Po podzieleniu udziałów masowych przez masy atomowe czasem pojawia się ułamek typu $1{,}5$ lub $1{,}33$ — wtedy cały stosunek mnożymy przez $2$ lub $3$, nigdy nie zaokrąglamy do całości!",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Obliczając liczbę moli z równania pV = nRT przy R = 8,314 J/(mol·K), podstawiam ciśnienie w hPa i objętość w dm³.",
            correctAnswer:
              "Gdy ciśnienie podano w $\\text{hPa}$ (np. $1013\\text{ hPa}$) i objętość w $\\text{dm}^3$, należy użyć $R = 83{,}14\\text{ hPa}\\cdot\\text{dm}^3/(\\text{mol}\\cdot\\text{K})$ albo przeliczyć $p$ na $\\text{Pa}$ i $V$ na $\\text{m}^3$ ($R = 8{,}314$).",
            examinerReason:
              "Błąd o rząd wielkości (czynnik 10 lub 1000) z powodu niezgodności jednostek ciśnienia i objętości z wybraną postacią stałej gazowej $R$.",
          },
          {
            wrongAnswer:
              "Stosunek molowy C : H wynosi 1 : 1,33, więc po zaokrągleniu wzór empiryczny to CH.",
            correctAnswer:
              "Stosunek $1 : 1{,}33$ to $1 : \\frac{4}{3}$, więc po pomnożeniu obu liczb przez $3$ otrzymujemy $3 : 4$ i wzór empiryczny $\\ce{C3H4}$.",
            examinerReason:
              "Nieuprawnione zaokrąglenie ułamka ułamkowego zamiast rozszerzenia proporcji do najmniejszych liczb całkowitych całkowicie zmienia skład związku.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m1-l3-tf",
            type: "tf",
            statement:
              "W stałych warunkach ciśnienia i temperatury gęstość gazu doskonałego jest wprost proporcjonalna do jego masy molowej, więc azot (M = 28 g/mol) ma w tych samych warunkach mniejszą gęstość niż tlen (M = 32 g/mol).",
            isTrue: true,
            explanation:
              "Prawda — ze wzoru d = pM/(RT) wynika bezpośrednia proporcjonalność d ~ M przy ustalonych p i T, zatem azot ma mniejszą gęstość niż tlen.",
          },
          {
            id: "chem-m1-l3-mcq",
            type: "mcq",
            question:
              "Węglowodór zawiera 85,7% masowych węgla i 14,3% masowych wodoru, a jego gęstość względem wodoru (M(H₂) = 2 g/mol) w tych samych warunkach p i T wynosi 21. Jaki jest wzór rzeczywisty tego węglowodoru?",
            options: ["CH₂", "C₂H₄", "C₃H₆", "C₄H₈"],
            correctIndex: 2,
            explanation:
              "Stosunek molowy C : H = (85,7/12) : (14,3/1) = 7,14 : 14,3 = 1 : 2, więc wzór empiryczny to CH₂ (M_emp = 14 g/mol). Masa molowa z gęstości względnej: M = 21 × 2 = 42 g/mol. Krotność k = 42 / 14 = 3, co daje wzór rzeczywisty C₃H₆.",
          },
          {
            id: "chem-m1-l3-open",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zbiornik o objętości 4,0 dm³ zawiera mieszaninę gazów złożoną w 60% objętościowych z CO₂ (M = 44 g/mol) i w 40% objętościowych z N₂ (M = 28 g/mol) pod ciśnieniem 200 kPa w temperaturze 27 °C (300,15 K). Oblicz średnią masę molową tej mieszaniny oraz całkowitą masę gazu w zbiorniku (przyjmij R = 8,314 kPa·dm³/(mol·K)).",
            modelAnswer:
              "Średnia masa molowa: M_śr = 0,60 × 44 + 0,40 × 28 = 26,4 + 11,2 = 37,6 g/mol. Liczba moli z równania Clapeyrona: n = (pV)/(RT) = (200 × 4,0) / (8,314 × 300,15) = 800 / 2495,45 ≈ 0,3206 mol. Całkowita masa gazu: m = n × M_śr = 0,3206 × 37,6 ≈ 12,05 g (12,1 g).",
            rubricChecklist: [
              "obliczono średnią masę molową mieszaniny z udziałów objętościowych (37,6 g/mol)",
              "przeliczono temperaturę na kelwiny i wyznaczono całkowitą liczbę moli z pV = nRT (ok. 0,321 mol)",
              "obliczono całkowitą masę mieszaniny gazów (ok. 12,0–12,1 g) wraz z poprawną jednostką",
            ],
          },
        ],
        audioSummaryScript:
          "Gdy zadanie wspomina o gazie w temperaturze innej niż zero stopni Celsjusza lub pod innym ciśnieniem niż atmosferyczne, od razu sięgasz po równanie Clapeyrona. Pilnuj spójności jednostek ze stałą gazową: przy decymetrach sześciennych i kilopaskalach używasz osiem przecinek trzy jeden cztery, a przy hektopaskalach osiemdziesiąt trzy przecinek czternaście. Pamiętaj, że stosunek objętościowy gazów doskonałych jest dokładnie równy stosunkowi molowemu, co pozwala łatwo liczyć średnią masę molową mieszaniny. Z kolei przy wzorze empirycznym, gdy po dzieleniu wyjdzie półtora albo jeden i trzy dziesiąte trzy, nie zaokrąglaj, lecz przemnóż proporcję do najmniejszych liczb całkowitych.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Sprawdź zadania z zastosowaniem równania Clapeyrona oraz wyznaczaniem wzoru związku",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2019 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2019-maj-f2015",
            taskHint:
              "Zadanie z mieszaniną gazów i obliczeniem gęstości lub masy molowej",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m1-l4",
        title:
          "Pracownia chemiczna CKE: szkło, rozdzielanie mieszanin (destylacja, ekstrakcja, sączenie, krystalizacja) i BHP",
        estimatedMinutes: 12,
        examWeightLabel: "Pewniak CKE • 2–4 pkt w części doświadczalnej",
        isFreePreview: true,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-184-roztwory-cial-stalych-w-cieczach-rozpuszczalnosc-i-krystalizacja",
        relatedChapter: {
          label: "Roztwory, rozpuszczalność i krystalizacja (Chemia CKE)",
          href: "/theory/chemia/chem1-czesc-184-roztwory-cial-stalych-w-cieczach-rozpuszczalnosc-i-krystalizacja",
        },
        summary:
          "Dobór profesjonalnego szkła laboratoryjnego w projektowaniu doświadczeń, identyfikacja zestawów do rozdzielania mieszanin jednorodnych i niejednorodnych oraz rygorystyczne zasady BHP w arkuszach CKE.",
        coreExplanation: [
          "W zadaniach laboratoryjnych CKE rozróżnia <strong>szkło do odmierzania dokładnych objętości</strong> (kolba miarowa z jedną kreską do sporządzania roztworów o ściśle znanym $C_m$, pipeta jednomiarowa/wielomiarowa oraz biureta z kranikiem do miareczkowania) od <strong>szkła reakcyjnego i orientacyjnego</strong> (zlewka, kolba stożkowa Erlenmeyera, probówka, cylinder miarowy). Nigdy nie projektuj przygotowania roztworu mianowanego w zlewce ani miareczkowania przy użyciu cylindra.",
          "Metodę rozdzielania dobierasz ściśle do <strong>rodzaju mieszaniny</strong> i właściwości fizycznych jej składników. Mieszaniny <strong>niejednorodne</strong> rozdzielamy przez: <strong>sączenie (filtrację)</strong> (ciało stałe od cieczy na sączku w lejku stożkowym lub pod zmniejszonym ciśnieniem na lejku Büchnera), <strong>dekantację</strong> (zlanie cieczy znad ciężkiego osadu) lub <strong>rozdzielanie w rozdzielaczu</strong> (dwie niemieszające się ciecze o różnej gęstości, np. woda i heksan — dolna warstwa spływa pierwsza przez kranik).",
          "$$[Dobór metody rozdzielania mieszanin | własność fizyczna rozstrzygająca]\\text{Destylacja} \\leftrightarrow \\Delta T_{\\text{wrzenia}}, \\qquad \\text{Ekstrakcja} \\leftrightarrow \\Delta\\text{rozpuszczalności w 2 rozpuszczalnikach}, \\qquad \\text{Krystalizacja} \\leftrightarrow S(T)$$",
          "Mieszaniny <strong>jednorodne</strong> rozdzielamy przez: <strong>destylację</strong> (ciecze mieszające się o różnych temperaturach wrzenia — zestaw z kolbą destylacyjną, termometrem na wysokości odgałęzienia i chłodnicą Liebiga, do której woda chłodząca zawsze wpływa od dołu, a wypływa górą), <strong>krystalizację</strong> (wykorzystanie spadku rozpuszczalności soli podczas oziębiania nasyconego roztworu) lub <strong>ekstrakcję</strong> (przeniesienie składnika do drugiego, niemieszającego się rozpuszczalnika w rozdzielaczu). W <strong>BHP</strong> pamiętaj: stężony kwas (zwłaszcza $\\ce{H2SO4}$) wlewamy zawsze cienkim strumieniem <strong>do zimnej wody</strong> przy ciągłym mieszaniu (egzotermiczny proces rozpuszczania mógłby zagotować wodę i rozprysnąć kwas).",
        ],
        keyTakeaways: [
          "Woda w chłodnicy Liebiga płynie zawsze w przeciwprądzie (wlot u dołu, wylot u góry), aby zapewnić pełne wypełnienie płaszcza wodnego i efektywne skraplanie par.",
          "Z dwóch niemieszających się cieczy w rozdzielaczu dolną warstwę tworzy ciecz o większej gęstości (np. CHCl₃ pod wodą, ale woda pod heksanem lub olejem).",
          "Przy zadaniach z zaprojektowaniem doświadczenia CKE wymaga podania nie tylko metody, lecz także konkretnej właściwości fizycznej stanowiącej jej podstawę.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Aby rozdzielić jednorodny roztwór etanolu i wody, należy użyć rozdzielacza gruszkowego i odczekać na rozwarstwienie cieczy.",
            correctAnswer:
              "Etanol i woda mieszają się ze sobą w każdym stosunku (tworzą mieszaninę jednorodną), więc należy zastosować destylację (frakcyjną) wykorzystującą różnicę ich temperatur wrzenia.",
            examinerReason:
              "Rozdzielacz służy wyłącznie do cieczy niemieszających się (np. woda i benzyna lub tetrachlorometan).",
          },
          {
            wrongAnswer:
              "Podczas przygotowywania rozcieńczonego kwasu siarkowego(VI) do zlewki ze stężonym H₂SO₄ dolewamy ostrożnie wody destylowanej.",
            correctAnswer:
              "Zawsze wlewamy stężony kwas porcjami do większej objętości wody przy jednoczesnym mieszaniu i ewentualnym chłodzeniu naczynia.",
            examinerReason:
              "Woda ma mniejszą gęstość niż stężony H₂SO₄ (1,84 g/cm³) i wydzielane ciepło hydratacji powoduje miejscowe wrzenie wody na powierzchni oraz gwałtowne pryskanie stężonego kwasu.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m1-l4-tf",
            type: "tf",
            statement:
              "Do sporządzenia dokładnie 250 cm³ roztworu NaOH o stężeniu 0,100 mol/dm³ w laboratorium należy użyć zlewki z podziałką oraz zważyć odczynnik na wadze laboratoryjnej.",
            isTrue: false,
            explanation:
              "Fałsz — zlewka posiada jedynie podziałkę orientacyjną i nie służy do dokładnego odmierzania objętości roztworu mianowanego. Roztwór należy rozpuścić w małej zlewce, przenieść ilościowo do kolby miarowej o pojemności 250 cm³ i uzupełnić wodą destylowaną do kreski.",
          },
          {
            id: "chem-m1-l4-mcq",
            type: "mcq",
            question:
              "Wodny roztwór jodu wytrząśnięto w rozdzielaczu z heksanem (d = 0,66 g/cm³). Który zestaw opisuje prawidłową obserwację oraz kolejność spuszczania warstw z rozdzielacza?",
            options: [
              "Warstwa dolna to fioletowy roztwór jodu w heksanie — spuszczamy ją jako pierwszą.",
              "Warstwa górna to fioletowy roztwór jodu w heksanie, a dolna to odbarwiona warstwa wodna — jako pierwszą spuszczamy warstwę wodną.",
              "Obie ciecze utworzą jednorodny, fioletowy roztwór niemożliwy do rozdzielenia w rozdzielaczu.",
              "Jod pozostanie wyłącznie w dolnej warstwie wodnej, a bezbarwny heksan wypłynie z rozdzielacza jako pierwszy.",
            ],
            correctIndex: 1,
            explanation:
              "Heksan nie miesza się z wodą i ma mniejszą gęstość (0,66 g/cm³ < 1,00 g/cm³), więc zbiera się u góry i ekstrahuje niepolarny jod (barwa fioletowa). Przez dolny kranik spuszczamy najpierw gęstszą dolną warstwę wodną.",
          },
          {
            id: "chem-m1-l4-open",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Dysponujesz stałą mieszaniną chlorku sodu (NaCl) i piasku (SiO₂). Wymień kolejne trzy etapy postępowania prowadzące do wyodrębnienia czystego, suchego stałego NaCl oraz podaj nazwę głównego sprzętu laboratoryjnego użytego w kroku rozdzielenia ciał stałych od cieczy.",
            modelAnswer:
              "1. Rozpuszczanie mieszaniny w wodzie destylowanej (NaCl się rozpuszcza, SiO₂ nie). 2. Sączenie (filtracja) przez lejek z sączkiem bibułowym do kolby lub zlewki — na sączku pozostaje piasek, a do przesączu przechodzi wodny roztwór NaCl. 3. Odparowanie wody (lub krystalizacja i wysuszenie) z przesączu w parowniczce porcelanowej w celu uzyskania suchego kryształu NaCl.",
            rubricChecklist: [
              "wskazano selektywne rozpuszczenie NaCl w wodzie z pozostawieniem nierozpuszczalnego SiO₂",
              "podano sączenie (filtrację) z wymienieniem lejka i sączka (lub zestawu do sączenia pod zmniejszonym ciśnieniem)",
              "uwzględniono odparowanie wody lub krystalizację z przesączu w celu otrzymania suchego NaCl",
            ],
          },
        ],
        audioSummaryScript:
          "Zadania z pracowni chemicznej są na maturze bardzo wdzięczne, jeśli pilnujesz trzech zasad. Po pierwsze, dokładną objętość roztworu przygotowujesz wyłącznie w kolbie miarowej, a miareczkowanie prowadzisz z biurety, nigdy ze zlewki ani z cylindra. Po drugie, metoda rozdzielania musi wynikać z właściwości fizycznych: do mieszanin niejednorodnych stosujesz sączenie lub dekantację, do cieczy niemieszających się rozdzielacz, gdzie warstwa o większej gęstości schodzi na dół, a do mieszanin jednorodnych destylację, krystalizację albo ekstrakcję. Po trzecie, w chłodnicy podczas destylacji woda zawsze wpływa od dołu, a stężony kwas wlewasz powoli do wody.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Zadanie z rozdzielaniem mieszaniny lub identyfikacją elementów aparatury destylacyjnej",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2018 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2018-maj-f2015",
            taskHint:
              "Sprawdź zasady doboru szkła laboratoryjnego i kolejności etapów rozdzielania",
          },
        ],
      }),
    ],
  },
  {
    id: "chem-mod-2",
    title: "Moduł 2: Budowa Atomu i Układ Okresowy",
    isFreePreview: false,
    lessons: [
      makeChemLesson({
        id: "chem-m2-l1",
        title:
          "Budowa atomu, izotopy, średnia masa atomowa i przemiany promieniotwórcze (α, β⁻, β⁺, wychwyt K, czas półtrwania)",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 3–5 pkt w Zadaniu 1–3",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-202-izotopy-promieniotworczosc-i-okres-poltrwania",
        relatedChapter: {
          label: "Izotopy, promieniotwórczość i okres półtrwania (Chemia CKE)",
          href: "/theory/chemia/chem1-czesc-202-izotopy-promieniotworczosc-i-okres-poltrwania",
        },
        summary:
          "Bilans nukleonów w izotopach i jonach, obliczanie średniej masy atomowej oraz zawartości procentowej izotopów, równania przemian jądrowych i prawo rozpadu promieniotwórczego.",
        coreExplanation: [
          "Każdy nuklid opisujemy zapisem $^A_Z \\text{E}^q$, gdzie <strong>liczba atomowa $Z$</strong> określa liczbę protonów w jądrze (i jednoznacznie identyfikuje pierwiastek), <strong>liczba masowa $A$</strong> jest sumą protonów oraz neutronów ($N = A - Z$), a liczba elektronów w jonie o ładunku $q$ wynosi $Z - q$. <strong>Izotopy</strong> mają tę samą liczbę $Z$ (identyczne położenie w układzie okresowym i niemal identyczne właściwości chemiczne), ale różnią się liczbą neutronów $N$ i masą atomową, co wpływa na właściwości fizyczne (gęstość, szybkość dyfuzji).",
          "<strong>Średnia masa atomowa</strong> pierwiastka będącego mieszaniną izotopów o masach $m_i$ i udziałach procentowych $p_i$ wynosi $\\overline{m} = \\frac{\\sum p_i m_i}{100\\%}$. W zadaniach odwrotnych, gdy znasz średnią masę atomową z układu okresowego (np. dla boru $10{,}81\\text{ u}$) oraz masy dwóch trwałych izotopów ($10\\text{ u}$ i $11\\text{ u}$), układasz układ równań z warunkiem $x + (1 - x) = 1$, co pozwala dokładnie obliczyć procentową zawartość każdego izotopu.",
          "$$[Bilans przemian jądrowych i czas półtrwania | zachowanie A i Z]\\ce{^{A}_{Z}X -> ^{A-4}_{Z-2}Y + ^{4}_{2}He}\\;(\\alpha), \\qquad \\ce{^{A}_{Z}X -> ^{A}_{Z+1}Y + ^{0}_{-1}e}\\;(\\beta^-), \\qquad m(t) = m_0 \\cdot \\left(\\frac{1}{2}\\right)^{t / T_{1/2}}$$",
          "W równaniach <strong>przemian jądrowych</strong> zawsze musi zgadzać się suma liczb masowych $A$ oraz suma ładunków $Z$ po obu stronach. Rozpad $\\alpha$ ($^4_2\\text{He}$) zmniejsza $A$ o 4 i $Z$ o 2; rozpad $\\beta^-$ ($^0_{-1}e$) zachowuje $A$ i zwiększa $Z$ o 1; rozpad $\\beta^+$ ($^0_{+1}e$, pozyton) oraz <strong>wychwyt elektronu K</strong> (po lewej stronie dodajemy $^0_{-1}e$) zachowują $A$ i zmniejszają $Z$ o 1. Podczas obliczania czasu półtrwania $T_{1/2}$ pamiętaj, że po upływie $k$ okresów półtrwania pozostaje $\\left(\\frac{1}{2}\\right)^k$ początkowej masy izotopu, a ubywa $1 - \\left(\\frac{1}{2}\\right)^k$.",
        ],
        keyTakeaways: [
          "W wychwycie K elektron $^0_{-1}e$ stoi po stronie substratów (przed strzałką), obniżając liczbę atomową Z o 1 przy stałym A.",
          "O właściwościach chemicznych atomu decyduje liczba elektronów walencyjnych (zależna od Z), dlatego izotopy wchodzą w te same reakcje chemiczne.",
          "W zadaniach z rozpadem promieniotwórczym uważnie czytaj, czy pytanie dotyczy masy izotopu, która POZOSTAŁA, czy masy, która ULEGŁA ROZPADOWI.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Wychwyt K dla izotopu berylu-7 zapisujemy jako: ⁷₄Be → ⁷₃Li + ⁰₋₁e.",
            correctAnswer:
              "W wychwycie K jądro pochłania elektron z powłoki K, więc elektron zapisujemy po stronie substratów: $^7_4\\text{Be} + ^0_{-1}e \\to ^7_3\\text{Li}$ (z emisją neutrina).",
            examinerReason:
              "Umieszczenie elektronu po prawej stronie łamie bilans liczby atomowej ($4 \\ne 3 + (-1)$) i myli wychwyt K z rozpadem $\\beta^-$.",
          },
          {
            wrongAnswer:
              "Po upływie 3 okresów półtrwania z 16 g radionuklidu rozpadły się 2 g substancji.",
            correctAnswer:
              "Po 3 okresach półtrwania POZOSTAŁO $16 \\cdot (1/2)^3 = 2\\text{ g}$ radionuklidu, natomiast ROZPADŁO SIĘ $16 - 2 = 14\\text{ g}$.",
            examinerReason:
              "Wzór $m = m_0 \\cdot (1/2)^k$ wyznacza masę niezmienionego izotopu pozostałą w próbce, a nie ubytek masy.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m2-l1-tf",
            type: "tf",
            statement:
              "W wyniku jednej przemiany α oraz dwóch następujących po niej przemian β⁻ powstaje izotop tego samego pierwiastka, od którego rozpoczął się szereg rozpadu.",
            isTrue: true,
            explanation:
              "Prawda — przemiana α zmniejsza Z o 2 (i A o 4), a dwie przemiany β⁻ zwiększają Z o 2 × 1 = 2. Łączna zmiana liczby atomowej wynosi −2 + 2 = 0, więc powstaje izotop wyjściowego pierwiastka o liczbie masowej mniejszej o 4.",
          },
          {
            id: "chem-m2-l1-mcq",
            type: "mcq",
            question:
              "Pierwiastek gal składa się z dwóch trwałych izotopów: ⁶⁹Ga (masa 68,93 u) oraz ⁷¹Ga (masa 70,92 u). Średnia masa atomowa galu wynosi 69,72 u. Jaki jest przybliżony udział procentowy izotopu ⁶⁹Ga?",
            options: ["39,8%", "50,0%", "60,3%", "72,5%"],
            correctIndex: 2,
            explanation:
              "Z równania 68,93x + 70,92(1 − x) = 69,72 otrzymujemy 1,99x = 1,20, czyli x ≈ 0,603 (60,3% dla izotopu ⁶⁹Ga).",
          },
          {
            id: "chem-m2-l1-open",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Nuklid fosforu-30 (Z = 15) ulega rozpadowi β⁺ do krzemu-30 (1 pkt), a próbka zawierająca 24 mg innego izotopu o okresie półtrwania 8 dni ulega rozpadowi przez 24 dni (1 pkt). Zapisz równanie przemiany jądrowej fosforu-30 oraz oblicz masę izotopu, która uległa rozpadowi po 24 dniach.",
            modelAnswer:
              "Równanie przemiany β⁺: ³⁰₁₅P → ³⁰₁₄Si + ⁰₊₁e (dopuszczalne dopisanie neutrina elektronowego ν_e). Liczba okresów półtrwania: k = 24 / 8 = 3. Pozostała masa izotopu: m_poz = 24 · (1/2)³ = 3 mg. Masa izotopu, która uległa rozpadowi: 24 − 3 = 21 mg.",
            rubricChecklist: [
              "zapisano poprawne równanie rozpadu β⁺ z cząstką ⁰₊₁e (pozytonem) po prawej stronie oraz zgodnym bilansem A = 30 i Z = 15",
              "wyznaczono liczbę okresów półtrwania k = 3 oraz pozostałą masę 3 mg",
              "obliczono masę izotopu, która uległa rozpadowi (21 mg)",
            ],
          },
        ],
        audioSummaryScript:
          "W przemianach jądrowych zawsze kontroluj dwa równania: u góry bilans liczby masowej, a u dołu bilans liczby atomowej. Rozpad alfa obniża górę o cztery i dół o dwa. Przemiana beta minus podnosi dół o jeden, natomiast przemiana beta plus oraz wychwyt elektronu K obniżają liczbę atomową o jeden przy niezmienionej liczbie masowej. Pamiętaj, że przy wychwycie K elektron stoi przed strzałką, a przy rozpadzie beta po strzałce. W zadaniach z czasem półtrwania sprawdzaj uważnie ostatnie zdanie polecenia, czy masz obliczyć masę izotopu pozostałą w próbce, czy tę część, która już się rozpadła.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Zad. 1: analiza składu nukleonów, izotopów lub równań przemian jądrowych",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2020 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2020-maj-f2015",
            taskHint:
              "Przećwicz obliczanie średniej masy atomowej oraz zapis wychwytu K / rozpadu β",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m2-l2",
        title:
          "Liczby kwantowe (n, l, m, ms), orbitale, reguła Hunda i zakaz Pauliego",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 2–4 pkt w każdym arkuszu",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-201-budowa-atomu-liczby-kwantowe-i-konfiguracje-elektronowe",
        relatedChapter: {
          label: "Budowa atomu: liczby kwantowe i konfiguracje (Chemia CKE)",
          href: "/theory/chemia/chem1-czesc-201-budowa-atomu-liczby-kwantowe-i-konfiguracje-elektronowe",
        },
        summary:
          "Fizyczny sens i dopuszczalne wartości czterech liczb kwantowych, kształty orbitali s, p, d, obsadzanie podpowłok według zasady Aufbau, zakazu Pauliego i reguły Hunda oraz identyfikacja stanów podstawowych i wzbudzonych.",
        coreExplanation: [
          "Stan każdego pojedynczego elektronu w atomie opisuje jednoznaczna czwórka <strong>liczb kwantowych $(n, l, m, m_s)$</strong>. <strong>Główna liczba kwantowa $n \\in \\{1, 2, 3, \\dots\\}$</strong> określa numer powłoki (K, L, M…) i główny poziom energetyczny; <strong>poboczna (orbitalna) $l \\in \\{0, 1, \\dots, n - 1\\}$</strong> definiuje typ podpowłoki i kształt orbitalu ($l = 0 \\to s$ kulisty; $l = 1 \\to p$ hantlowy/podwójnie gruszkowy; $l = 2 \\to d$; $l = 3 \\to f$).",
          "<strong>Magnetyczna liczba kwantowa $m \\in \\{-l, \\dots, 0, \\dots, +l\\}$</strong> wskazuje orientację orbitalu w przestrzeni. Liczba orbitali na danej podpowłoce wynosi zawsze $2l + 1$ (1 orbital $s$, 3 orbitale $p$, 5 orbitali $d$, 7 orbitali $f$), a całkowita liczba orbitali na powłoce to $n^2$. <strong>Magnetyczna spinowa liczba kwantowa $m_s$</strong> przyjmuje wyłącznie dwie wartości: $+\\frac{1}{2}$ lub $-\\frac{1}{2}$, co oznacza, że jeden orbital mieści maksymalnie 2 elektrony o przeciwnych spinach (<strong>zakaz Pauliego</strong>: w atomie nie ma dwóch elektronów o identycznym zestawie 4 liczb kwantowych).",
          "$$[Dozwolone zestawy liczb kwantowych oraz pojemność powłok | CKE]0 \\le l \\le n - 1, \\qquad -l \\le m \\le +l, \\qquad m_s = \\pm\\frac{1}{2}, \\qquad N_{\\text{max}}(n) = 2n^2$$",
          "Podpowłoki obsadzamy w kolejności rosnącej energii zgodnie z regułą $(n + l)$, a przy równej sumie $(n + l)$ niższą energię ma podpowłoka o mniejszym $n$ (dlatego $4s$ ma $4+0=4$ i zapełnia się przed $3d$, gdzie $3+2=5$). W obrębie orbitali zdegenerowanych o tej samej energii (np. trzech orbitali $2p$) obowiązuje <strong>reguła Hunda</strong>: elektrony zajmują najpierw możliwie najwięcej osobnych orbitali z równoległymi spinami (maksymalna suma spinów), zanim zaczną tworzyć pary elektronowe. Naruszenie reguły Hunda lub przeniesienie elektronu na wyższy poziom przy zachowaniu zakazu Pauliego daje <strong>stan wzbudzony</strong>, natomiast umieszczenie dwóch elektronów o zgodnym spinie w jednej klatce jest w ogóle niemożliwe (łamie zakaz Pauliego).",
        ],
        keyTakeaways: [
          "Dla danej podpowłoki $l$ liczba możliwych wartości $m$ wynosi $2l + 1$, a maksymalna liczba elektronów na niej to $2(2l + 1)$.",
          "Liczba kwantowa $l$ musi być ZAWSZE ostro mniejsza od $n$ ($l_{\\text{max}} = n - 1$), więc nie istnieją podpowłoki $1p$, $2d$ ani $3f$.",
          "W stanie podstawowym maksymalizujemy liczbę niesparowanych elektronów na podpowłoce (reguła Hunda).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Dla elektronu z podpowłoki 3d zestaw liczb kwantowych może wynosić n = 3, l = 3, m = −1, ms = +1/2.",
            correctAnswer:
              "Podpowłoka $d$ ma $l = 2$ (gdyż dla $n = 3$ dopuszczalne jest tylko $l \\in \\{0, 1, 2\\}$), więc poprawny zestaw to np. $n = 3, l = 2, m = -1, m_s = +\\frac{1}{2}$.",
            examinerReason:
              "Mylenie wartości pobocznej liczby kwantowej $l$ z numerem powłoki $n$ lub pominięcie faktu, że $s=0, p=1, d=2, f=3$.",
          },
          {
            wrongAnswer:
              "Zapis klatkowy podpowłoki 2p z dwoma elektronami w jednej klatce (↑↓, pusta, pusta) jest konfiguracją wykluczoną przez zakaz Pauliego.",
            correctAnswer:
              "Ten zapis nie łamie zakazu Pauliego (elektrony mają przeciwne spiny), lecz narusza regułę Hunda — opisuje więc możliwy <strong>stan wzbudzony</strong> atomu węgla, a nie stan podstawowy.",
            examinerReason:
              "CKE bardzo często sprawdza rozróżnienie między zapisem niemożliwym (złamanie zakazu Pauliego: dwa spiny ↑↑ w jednej klatce) a dopuszczalnym stanem wzbudzonym (złamanie reguły Hunda lub zasady Aufbau).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m2-l2-tf",
            type: "tf",
            statement:
              "W atomie fosforu (Z = 15) w stanie podstawowym liczba elektronów walencyjnych opisanych magnetyczną liczbą kwantową m = 0 wynosi dokładnie 3.",
            isTrue: true,
            explanation:
              "Prawda — konfiguracja walencyjna fosforu to 3s² 3p³. Na podpowłoce 3s (l = 0) oba elektrony mają m = 0 (2 elektrony), a na podpowłoce 3p (l = 1) trzy niesparowane elektrony zajmują po jednym orbitalu (m = −1, 0, +1), więc dokładnie 1 elektron ma m = 0. Łącznie daje to 2 + 1 = 3 elektrony walencyjne o m = 0.",
          },
          {
            id: "chem-m2-l2-mcq",
            type: "mcq",
            question:
              "Który z poniższych zestawów czterech liczb kwantowych (n, l, m, ms) opisuje elektron mogący występować w stanie podstawowym atomu azotu (Z = 7)?",
            options: [
              "(2, 2, 0, +1/2)",
              "(2, 1, −2, −1/2)",
              "(2, 1, +1, +1/2)",
              "(3, 0, 0, −1/2)",
            ],
            correctIndex: 2,
            explanation:
              "Atom azotu w stanie podstawowym ma konfigurację 1s² 2s² 2p³. Zestaw A jest niemożliwy (l nie może być równe n), zestaw B jest niemożliwy (|m| nie może przekraczać l), zestaw D dotyczy powłoki 3s nieobsadzonej w stanie podstawowym azotu. Zestaw C poprawnie opisuje elektron podpowłoki 2p.",
          },
          {
            id: "chem-m2-l2-open",
            type: "open-rubric",
            operationalVerb: "Podaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "W atomie pewnego pierwiastka w stanie podstawowym elektrony zajmują łącznie 3 powłoki, a na podpowłoce o najwyższej energii (3p) znajdują się dokładnie 3 niesparowane elektrony. Podaj symbol tego pierwiastka (1 pkt) oraz wypisz wszystkie dozwolone wartości liczb kwantowych n, l i m dla elektronów niesparowanych tej podpowłoki (1 pkt).",
            modelAnswer:
              "Pierwiastek to fosfor (P, Z = 15, konfiguracja [Ne] 3s² 3p³). Dla elektronów niesparowanych na podpowłoce 3p: n = 3, l = 1, a m przyjmuje kolejno wartości −1, 0, +1 (po jednym elektronie na każdym orbitalu zgodnie z regułą Hunda).",
            rubricChecklist: [
              "zidentyfikowano fosfor (P) na podstawie konfiguracji walencyjnej 3s² 3p³",
              "podano poprawne wartości głównej i pobocznej liczby kwantowej: n = 3 oraz l = 1",
              "wskazano komplet trzech wartości magnetycznej liczby kwantowej: m ∈ {−1, 0, +1}",
            ],
          },
        ],
        audioSummaryScript:
          "Liczby kwantowe to zestaw czterech współrzędnych dla każdego elektronu. Główna liczba n wyznacza powłokę, poboczna l podpowłokę od zera do n minus jeden, przy czym zero to s, jeden to p, a dwa to d. Magnetyczna liczba m biegnie od minus l do plus l i wyznacza liczbę orbitali w podpowłoce. Spinowa przyjmuje tylko plus lub minus jedną drugą. Na maturze uważaj na dwa klasyczne rozróżnienia: zakaz Pauliego absolutnie wyklucza dwa elektrony o tym samym spinie w jednym orbitalu, natomiast złamanie reguły Hunda daje możliwy energetycznie stan wzbudzony atomu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Zadanie z liczbami kwantowymi oraz rozpoznawaniem stanów podstawowych i wzbudzonych",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2022 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2022-maj-f2015",
            taskHint:
              "Przećwicz wyznaczanie liczby elektronów opisanych konkretnymi wartościami n, l, m",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m2-l3",
        title:
          "Konfiguracje elektronowe atomów i jonów (bloki s, p, d; promocje Cr, Cu; elektrony walencyjne)",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 3–6 pkt w Zadaniu 1–2",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-201-budowa-atomu-liczby-kwantowe-i-konfiguracje-elektronowe",
        relatedChapter: {
          label: "Budowa atomu: liczby kwantowe i konfiguracje (Chemia CKE)",
          href: "/theory/chemia/chem1-czesc-201-budowa-atomu-liczby-kwantowe-i-konfiguracje-elektronowe",
        },
        summary:
          "Zapis pełnej i skróconej konfiguracji elektronowej pierwiastków bloków s, p i d, wyjątki promocji elektronowej (Cr, Cu), reguła jonizacji metali przejściowych (4s przed 3d) oraz wyznaczanie elektronów walencyjnych i sparowania.",
        coreExplanation: [
          "Konfigurację elektronową w stanie podstawowym budujesz zgodnie z kolejnością zapełniania podpowłok ($1s\\,2s\\,2p\\,3s\\,3p\\,4s\\,3d\\,4p\\,5s\\,4d\\,5p$). Zapis skrócony opierasz na symbolu poprzedzającego gazu szlachetnego w nawiasie kwadratowym (np. $[\\ce{Ar}]$ zastępuje $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6$). W <strong>bloku s i p</strong> elektrony walencyjne to wyłącznie elektrony z powłoki zewnętrznej ($ns, np$), natomiast w <strong>bloku d</strong> do elektronów walencyjnych zaliczamy zarówno elektrony $ns$, jak i elektrony niecałkowicie zapełnionej podpowłoki $(n-1)d$ (np. żelazo $[\\ce{Ar}]\\,3d^6\\,4s^2$ ma 8 elektronów walencyjnych, a cynk $[\\ce{Ar}]\\,3d^{10}\\,4s^2$ — wg konwencji CKE 2 lub 12; zawsze sprawdzaj definicję lub pytanie o grupę).",
          "Dla <strong>chromu ($Z = 24$)</strong> i <strong>miedzi ($Z = 29$)</strong> w stanie podstawowym zachodzi <strong>promocja elektronowa</strong> z podpowłoki $4s$ na $3d$. Całkowicie zapełniona ($d^{10}$) lub dokładnie w połowie zapełniona ($d^5$) podpowłoka $3d$ o równoległych spinach zapewnia niższą energię układu i wyższą symetrię rozkładu gęstości elektronowej.",
          "$$[Promocje Cr i Cu oraz kolejność jonizacji kationów bloku d | CKE]\\ce{_{24}Cr}: [\\ce{Ar}]\\,3d^5\\,4s^1, \\qquad \\ce{_{29}Cu}: [\\ce{Ar}]\\,3d^{10}\\,4s^1, \\qquad \\ce{_{26}Fe^2+}: [\\ce{Ar}]\\,3d^6, \\qquad \\ce{_{26}Fe^3+}: [\\ce{Ar}]\\,3d^5$$",
          "Absolutny priorytet w zadaniach CKE ma <strong>reguła tworzenia kationów metali bloku d</strong>: mimo że przy budowie atomu neutralnego podpowłoka $4s$ zapełnia się przed $3d$, podczas jonizacji energia podpowłoki $3d$ spada poniżej $4s$, dlatego <strong>elektrony opuszczają najpierw najwyższą powłokę zewnętrzną ($4s$ przed $3d$)</strong>! Zatem kation $\\ce{Fe^2+}$ ma konfigurację $[\\ce{Ar}]\\,3d^6$ (4 niesparowane elektrony), kation $\\ce{Fe^3+}$ ma $[\\ce{Ar}]\\,3d^5$ (5 niesparowanych elektronów — wyjątkowo trwała konfiguracja półwypełniona), a kation $\\ce{Cu^+}$ ma $[\\ce{Ar}]\\,3d^{10}$ (wszystkie elektrony sparowane).",
        ],
        keyTakeaways: [
          "Kationy metali bloku d ZAWSZE tracą najpierw elektrony z podpowłoki zewnętrznej $ns$, a dopiero potem z $(n-1)d$.",
          "W zapisie skróconym CKE podpowłoki wolno porządkować według rosnącego $n$ ($3d^5\\,4s^1$) albo kolejności zapełniania ($4s^1\\,3d^5$) — oba zapisy są w pełni akceptowane, lecz porządek powłokowy ułatwia jonizację.",
          "Aniony bloków s i p powstają przez dopisanie elektronów do ostatniej niepełnej podpowłoki (np. $\\ce{S^2-}: [\\ce{Ne}]\\,3s^2\\,3p^6 = [\\ce{Ar}]$).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Konfiguracja jonu Mn²⁺ (Z = 25) to [Ar] 4s² 3d³.",
            correctAnswer:
              "Atom manganu ma konfigurację $[\\ce{Ar}]\\,3d^5\\,4s^2$. Przy tworzeniu kationu $\\ce{Mn^2+}$ usuwamy dwa elektrony z powłoki zewnętrznej $4s$, otrzymując $[\\ce{Ar}]\\,3d^5$.",
            examinerReason:
              "Odebranie elektronów z podpowłoki $3d$ przed $4s$ to najczęstszy błąd w Zadaniu 1 matury z chemii (0 pkt).",
          },
          {
            wrongAnswer:
              "Atom chromu w stanie podstawowym ma 4 niesparowane elektrony, bo jego konfiguracja to [Ar] 4s² 3d⁴.",
            correctAnswer:
              "Wskutek promocji elektronowej konfiguracja chromu to $[\\ce{Ar}]\\,3d^5\\,4s^1$, dzięki czemu atom chromu posiada aż 6 niesparowanych elektronów (5 na $3d$ i 1 na $4s$).",
            examinerReason:
              "Pominięcie promocji elektronowej u chromu lub miedzi zaniża liczbę niesparowanych elektronów i uniemożliwia poprawną identyfikację pierwiastka.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m2-l3-tf",
            type: "tf",
            statement:
              "Kation miedzi(I) Cu⁺ oraz atom cynku Zn są układami diamagnetycznymi, ponieważ wszystkie elektrony na ich obsadzonych podpowłokach są sparowane.",
            isTrue: true,
            explanation:
              "Prawda — po oderwaniu jednego elektronu 4s¹ z atomu miedzi ([Ar] 3d¹⁰ 4s¹) kation Cu⁺ ma konfigurację [Ar] 3d¹⁰ (wszystkie orbitale zapełnione parami elektronów), podobnie jak obojętny atom cynku ([Ar] 3d¹⁰ 4s²).",
          },
          {
            id: "chem-m2-l3-mcq",
            type: "mcq",
            question:
              "Który z poniższych jonów posiada największą liczbę niesparowanych elektronów w stanie podstawowym?",
            options: ["Ti²⁺ (Z = 22)", "Cr³⁺ (Z = 24)", "Fe³⁺ (Z = 26)", "Ni²⁺ (Z = 28)"],
            correctIndex: 2,
            explanation:
              "Po odjęciu elektronów z 4s przed 3d otrzymujemy: Ti²⁺ → [Ar] 3d² (2 niesparowane); Cr³⁺ → [Ar] 3d³ (3 niesparowane); Fe³⁺ → [Ar] 3d⁵ (5 niesparowanych); Ni²⁺ → [Ar] 3d⁸ (2 niesparowane). Najwięcej ma Fe³⁺.",
          },
          {
            id: "chem-m2-l3-open",
            type: "open-rubric",
            operationalVerb: "Uzupełnij i wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz skróconą konfigurację elektronową atomu kobaltu (Z = 27) oraz jonu Co³⁺ w stanie podstawowym (1 pkt), a następnie podaj liczbę niesparowanych elektronów w tym jonie oraz numer okresu i grupy kobaltu w układzie okresowym (1 pkt).",
            modelAnswer:
              "Atom Co: [Ar] 3d⁷ 4s². Jon Co³⁺ (odebrano 2 elektrony z 4s i 1 elektron z 3d): [Ar] 3d⁶. Na pięciu orbitalach 3d sześć elektronów tworzy jedną parę elektronową i 4 elektrony niesparowane. Kobalt leży w 4. okresie i 9. grupie układu okresowego.",
            rubricChecklist: [
              "zapisano poprawną konfigurację skróconą atomu Co ([Ar] 3d⁷ 4s²) oraz kationu Co³⁺ ([Ar] 3d⁶)",
              "wskazano prawidłową liczbę niesparowanych elektronów w jonie Co³⁺ równą 4",
              "podano poprawne położenie kobaltu: 4. okres, 9. grupa",
            ],
          },
        ],
        audioSummaryScript:
          "Pisząc konfiguracje pierwiastków czwartego okresu z bloku d, musisz pamiętać o dwóch żelaznych wyjątkach oraz jednej bezwzględnej regule jonizacji. Wyjątki to chrom z konfiguracją trzy d pięć cztery s jeden oraz miedź z konfiguracją trzy d dziesięć cztery s jeden, które w stanie podstawowym przenoszą jeden elektron dla uzyskania trwalszej podpowłoki d. Natomiast podczas tworzenia każdego kationu metalu przejściowego, na przykład żelaza dwa plus, miedzi dwa plus czy manganu dwa plus, bez wyjątku usuwasz najpierw elektrony z zewnętrznej powłoki cztery s, a dopiero potem z podpowłoki trzy d.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Zad. 1: zapis konfiguracji elektronowej kationów bloku d oraz liczby niesparowanych elektronów",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Przećwicz wyznaczanie elektronów walencyjnych i bloków energetycznych pierwiastków",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m2-l4",
        title:
          "Układ okresowy i zmienność właściwości (promień atomowy/jonowy, energia jonizacji, elektroujemność, charakter tlenków/wodorków)",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z okresowości",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-203-uklad-okresowy-okresowosc-promienie-i-energia-jonizacji",
        relatedChapter: {
          label: "Układ okresowy: okresowość, promienie i energia jonizacji (Chemia CKE)",
          href: "/theory/chemia/chem1-czesc-203-uklad-okresowy-okresowosc-promienie-i-energia-jonizacji",
        },
        summary:
          "Wyjaśnianie trendów promieni atomowych i jonowych (serie izoelektronowe), nieregularności pierwszej energii jonizacji (Be/B, N/O), elektroujemności oraz zmian kwasowo-zasadowych tlenków i wodorków w układzie okresowym.",
        coreExplanation: [
          "W miarę przesuwania się <strong>w okresie od lewej do prawej</strong> liczba powłok elektronowych nie ulega zmianie, natomiast rośnie ładunek jądra ($Z$) i efektywny ładunek jądrowy przyciągający elektrony walencyjne. Skutek: <strong>promień atomowy maleje</strong>, a <strong>pierwsza energia jonizacji ($E_{j1}$) oraz elektroujemność rosną</strong> (w stronę $\\ce{F}$). Z kolei <strong>w grupie w dół</strong> przybywa kolejnych powłok elektronowych, które silnie ekranują jądro, dlatego promień atomowy rośnie, a $E_{j1}$, elektroujemność i aktywność niemetali maleją (aktywność metali zaś rośnie).",
          "Przy porównywaniu <strong>promieni jonowych</strong> pamiętaj, że kation jest zawsze mniejszy od atomu macierzystego ($r_{\\ce{Na+}} \\lt r_{\\ce{Na}}$, utrata powłoki walencyjnej i większe przyciąganie na elektron), natomiast anion jest od niego większy ($r_{\\ce{Cl-}} \\gt r_{\\ce{Cl}}$, wzrost odpychania międzyelektronowego). W <strong>serii izoelektronowej</strong> (jony o tej samej liczbie elektronów, np. 10 elektronów) o promieniu decyduje wyłącznie liczba protonów $Z$: im większe $Z$, tym mniejszy promień.",
          "$$[Seria izoelektronowa oraz nieregularności Ej1 w 2. okresie | klucz CKE]r(\\ce{N^3-}) \\gt r(\\ce{O^2-}) \\gt r(\\ce{F-}) \\gt r(\\ce{Na+}) \\gt r(\\ce{Mg^2+}) \\gt r(\\ce{Al^3+}), \\qquad E_{j1}(\\ce{Be}) \\gt E_{j1}(\\ce{B}), \\quad E_{j1}(\\ce{N}) \\gt E_{j1}(\\ce{O})$$",
          "W zadaniach na <strong>energię jonizacji</strong> CKE często pyta o dwa załamania trendu: $E_{j1}(\\ce{Be}) \\gt E_{j1}(\\ce{B})$ (łatwiej oderwać pojedynczy elektron z wyższej energetycznie podpowłoki $2p^1$ boru niż ze sparowanej $2s^2$ berylu) oraz $E_{j1}(\\ce{N}) \\gt E_{j1}(\\ce{O})$ (azot ma trwałą, w połowie zapełnioną podpowłokę $2p^3$, a tlen $2p^4$ ma jedną parę elektronową, w której odpychanie ułatwia usunięcie czwartego elektronu). W tym samym okresie charakter tlenków zmienia się od <strong>zasadowego</strong> ($\\ce{Na2O, MgO}$), przez <strong>amfoteryczny</strong> ($\\ce{Al2O3}$), do <strong>kwasowego</strong> ($\\ce{SiO2, P4O10, SO3, Cl2O7}$), a moc wodorków niemetali w 17. grupie rośnie w dół ($\\ce{HF \\lt HCl \\lt HBr \\lt HI}$) wskutek wzrostu promienia atomu i osłabienia wiązania $\\ce{H-X}$.",
        ],
        keyTakeaways: [
          "W uzasadnieniu zmian promienia w okresie zawsze wskaż stałą liczbę powłok i rosnący ładunek jądra (silniejsze przyciąganie elektronów walencyjnych).",
          "W serii izoelektronowej promień maleje ze wzrostem liczby atomowej Z, czyli jony o najwyższym ładunku ujemnym są największe.",
          "Kwasowość tlenków rośnie w okresie w prawo oraz wraz ze wzrostem stopnia utlenienia niemetalu/metalu (np. $\\ce{CrO}$ zasadowy, $\\ce{Cr2O3}$ amfoteryczny, $\\ce{CrO3}$ kwasowy).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Pierwsza energia jonizacji boru jest większa niż berylu, a tlenu większa niż azotu, ponieważ energia jonizacji zawsze rośnie monotonicznie w okresie.",
            correctAnswer:
              "Beryl ($2s^2$) ma większą $E_{j1}$ niż bor ($2s^2\\,2p^1$), a azot ($2p^3$) większą niż tlen ($2p^4$) ze względu na trwałość całkowicie lub w połowie zapełnionych podpowłok oraz odpychanie elektronów w parze.",
            examinerReason:
              "Mechaniczne stosowanie ogólnego trendu bez uwzględnienia struktury podpowłokowej $ns^2$ i $np^3$ prowadzi do błędnego uszeregowania w 2. i 3. okresie.",
          },
          {
            wrongAnswer:
              "Kwas fluorowodorowy HF jest najsilniejszym kwasem beztlenowym w 17. grupie, ponieważ fluor ma największą elektroujemność.",
            correctAnswer:
              "HF jest jedynym słabym kwasem w 17. grupie ($\\ce{HF \\lt HCl \\lt HBr \\lt HI}$), ponieważ mały promień fluoru zapewnia bardzo silne wiązanie $\\ce{H-F}$ oraz powstają silne wiązania wodorowe utrudniające dysocjację.",
            examinerReason:
              "Wyciąganie wniosku o mocy kwasu beztlenowego wyłącznie z elektroujemności zamiast z energii wiązania $\\ce{H-X}$ i promienia anionu.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m2-l4-tf",
            type: "tf",
            statement:
              "Spośród drobin Ne, F⁻ oraz Na⁺ największy promień ma kation sodu Na⁺, ponieważ ma największą liczbę protonów przy tej samej liczbie elektronów.",
            isTrue: false,
            explanation:
              "Fałsz — wszystkie trzy drobiny mają po 10 elektronów, ale Na⁺ ma 11 protonów, Ne ma 10 protonów, a F⁻ tylko 9 protonów. Najsłabiej 10 elektronów przyciąga jądro F⁻ (największy promień), a najsilniej jądro Na⁺ (najmniejszy promień).",
          },
          {
            id: "chem-m2-l4-mcq",
            type: "mcq",
            question:
              "Który szereg poprawnie porządkuje tlenki według wzrastającego charakteru kwasowego (od najbardziej zasadowego do najsilniej kwasowego)?",
            options: [
              "SO₃ < Al₂O₃ < MgO < Cl₂O₇",
              "MgO < Al₂O₃ < P₄O₁₀ < Cl₂O₇",
              "Al₂O₃ < MgO < SiO₂ < SO₃",
              "P₄O₁₀ < SO₃ < Al₂O₃ < Na₂O",
            ],
            correctIndex: 1,
            explanation:
              "W 3. okresie wraz ze wzrostem liczby atomowej tlenki przechodzą od zasadowego MgO, przez amfoteryczny Al₂O₃, do coraz silniej kwasowych tlenków niemetali P₄O₁₀ i Cl₂O₇.",
          },
          {
            id: "chem-m2-l4-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, dlaczego w obrębie jednego okresu (od litu do fluoru) promień atomowy pierwiastków maleje (1 pkt) oraz dlaczego pierwsza energia jonizacji azotu jest większa niż tlenu (1 pkt).",
            modelAnswer:
              "Od litu do fluoru elektrony trafiają na tę samą powłokę walencyjną (n = 2), natomiast liczba protonów w jądrze rośnie od 3 do 9, co zwiększa siłę przyciągania elektrostatycznego między jądrem a powłoką walencyjną i zmniejsza promień atomu. Azot ma trwałą, w połowie zapełnioną podpowłokę 2p³ (trzy niesparowane elektrony), podczas gdy u tlenu (2p⁴) na jednym z orbitali 2p pojawia się para elektronowa — wzajemne odpychanie elektronów w tej parze ułatwia oderwanie czwartego elektronu, obniżając energię jonizacji tlenu względem azotu.",
            rubricChecklist: [
              "wskazano stałą liczbę powłok elektronowych przy jednoczesnym wzroście ładunku jądra (Z) w okresie",
              "powiązano większy ładunek jądra z silniejszym przyciąganiem elektronów walencyjnych i kurczeniem się promienia",
              "wyjaśniono wyższą energię jonizacji azotu trwałością półwypełnionej podpowłoki 2p³ lub odpychaniem pary elektronowej na orbitalu 2p u tlenu (2p⁴)",
            ],
          },
        ],
        audioSummaryScript:
          "Każdy trend w układzie okresowym wyjaśniasz za pomocą dwóch czynników: liczby powłok oraz ładunku jądra. W okresie w prawo liczba powłok jest stała, ale rośnie liczba protonów, więc jądro mocniej przyciąga elektrony, promień maleje, a energia jonizacji i elektroujemność rosną. W grupie w dół przybywają nowe powłoki, więc promień gwałtownie rośnie. W serii izoelektronowej zawsze wygrywa mniejsza liczba protonów jako obiekt największy, czyli anion. Pamiętaj też o dwóch wyjątkach energii jonizacji: beryl ma wyższą energię niż bor, a azot wyższą niż tlen z powodu trwałości półwypełnionej podpowłoki p.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Porównanie promieni jonowych i zmian energii jonizacji w okresie",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2021 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2021-maj-f2015",
            taskHint:
              "Zadanie z charakterem chemicznym tlenków oraz mocą wodorków w grupie",
          },
        ],
      }),
    ],
  },
];
