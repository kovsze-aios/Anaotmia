import type { SportNotesLesson, SportNotesModule } from "@/types/courses";

function makeChemLesson(
  input: Omit<SportNotesLesson, "contentHtml" | "duration" | "audioUrl">,
): SportNotesLesson {
  return {
    ...input,
    duration: `${input.estimatedMinutes ?? 20} min`,
    contentHtml: (input.coreExplanation ?? [])
      .map((p) => `<p>${p}</p>`)
      .join(""),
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
        estimatedMinutes: 19,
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
          "Egzaminator CKE ocenia odpowiedzi otwarte według ścisłego klucza <strong>czasowników operacyjnych</strong>. Polecenia <strong>„Podaj / Napisz / Określ”</strong> wymagają wyłącznie zwięzłego faktu, wzoru lub wartości liczbowej — każdy zbędny, błędny dopisek merytoryczny automatycznie odbiera punkt, nawet jeśli właściwa odpowiedź została zapisana poprawnie. Natomiast czasowniki <strong>„Wyjaśnij”</strong> oraz <strong>„Uzasadnij”</strong> wymuszają pełny ciąg przyczynowo-skutkowy (np. wskazanie zmiany stanu równowagi, porównanie energii wiązań, różnicy elektroujemności lub wartości potencjałów standardowych $E^\\circ$). W zadaniach doświadczalnych oddzielaj bezwzględnie <strong>obserwacje</strong> (barwa roztworu, wytrącenie osadu, wydzielenie pęcherzyków gazu, zmiana temperatury) od <strong>wniosków</strong> (identyfikacja reakcji lub charakteru chemicznego substancji).",
          "Przy zapisie <strong>równania reakcji w formie jonowej skróconej</strong> w roztworze wodnym rozpisujesz na jony wyłącznie substancje spełniające oba warunki jednocześnie: są dobrze rozpuszczalne w wodzie (wg tabeli rozpuszczalności CKE) oraz są <strong>mocnymi elektrolitami</strong>. Do mocnych elektrolitów zaliczamy 6 mocnych kwasów ($\\ce{HCl}$, $\\ce{HBr}$, $\\ce{HI}$, $\\ce{HNO3}$, $\\ce{H2SO4}$ w rozcieńczonych roztworach, $\\ce{HClO4}$), wodorotlenki litowców i cięższych berylowców ($\\ce{Ca(OH)2}$, $\\ce{Sr(OH)2}$, $\\ce{Ba(OH)2}$) oraz rozpuszczalne sole. Wszystkie słabe elektrolity ($\\ce{HF}$, $\\ce{CH3COOH}$, $\\ce{HCOOH}$, $\\ce{HNO2}$, $\\ce{H2SO3}$, $\\ce{H2CO3}$, $\\ce{H2S}$, $\\ce{H3PO4}$, $\\ce{NH3*H2O}$), osady trudno rozpuszczalne, gazy, tlenki, metale oraz wodę zapisujemy wyłącznie w formie cząsteczkowej (niezdysocjowanej).",
          "$$[Zapis jonowy skrócony — mocny vs słaby elektrolit i osad | Klucz CKE]\\ce{CH3COOH(aq) + OH-(aq) -> CH3COO-(aq) + H2O(l)} \\qquad | \\qquad \\ce{CaCO3(s) + 2 H+(aq) -> Ca^2+(aq) + CO2(g) ^ + H2O(l)}$$",
          "Po skreśleniu jonów obserwatorów (niebiorących udziału w przemianie) zawsze sprawdzaj dwa warunki: <strong>bilans atomów</strong> oraz <strong>bilans ładunku elektrycznego</strong> po obu stronach równania (suma ładunków po stronie substratów musi być identyczna jak po stronie produktów). Gdy reakcja prowadzi do strącenia osadu lub wydzielenia gazu, oznaczaj je zgodnie z konwencją CKE strzałkami ($\\ce{AgCl v}$, $\\ce{CO2 ^}$) albo symbolami faz $(s)$, $(g)$ — uważając na czytelność zapisu ładunku jonu i stanu skupienia.",
          "W zadaniach rachunkowych obowiązuje rygorystyczna zasada zachowania <strong>minimum 4 cyfr znaczących</strong> (lub dokładnego ułamka zwykłego) na wszystkich etapach pośrednich; zaokrąglamy dopiero wynik końcowy zgodnie z poleceniem zadania lub do dokładności najmniej precyzyjnej danej wejściowej. Przed podstawieniem do jakiegokolwiek wzoru ujednolicaj jednostki do układu spójnego z wybraną stałą: $1\\text{ dm}^3 = 1\\text{ L} = 1000\\text{ cm}^3 = 10^{-3}\\text{ m}^3$, $1\\text{ hPa} = 100\\text{ Pa} = 0{,}1\\text{ kPa}$, $1\\text{ g/cm}^3 = 1\\text{ kg/dm}^3$, a temperatura bezwzględna w skali Kelvina to $T = t + 273{,}15$ (lub $t + 273$, jeśli tak wskazano w treści zadania).",
        ],
        workedExamples: [
          {
            title:
              "Zapis jonowy skrócony reakcji z udziałem osadu i słabego kwasu oraz kontrola bilansu ładunku",
            taskPrompt:
              "Zapisz w formie cząsteczkowej, jonowej pełnej oraz jonowej skróconej równanie reakcji roztwarzania stałego węglanu magnezu w wodnym roztworze kwasu octowego (etanowego).",
            givenAndEquation:
              "Substraty: $\\ce{MgCO3(s)}$ (osad trudno rozpuszczalny) oraz $\\ce{CH3COOH(aq)}$ (słaby kwas, nie dysocjuje w zapisie jonowym). Produkty: $\\ce{(CH3COO)2Mg(aq)}$ (sól rozpuszczalna, mocny elektrolit), $\\ce{CO2(g) ^}$, $\\ce{H2O(l)}$.",
            steps: [
              "1. Zapisujemy i bilansujemy równanie cząsteczkowe (uwzględniając nietrwałość kwasu węglowego $\\ce{H2CO3 -> CO2 ^ + H2O}$): $\\ce{MgCO3(s) + 2 CH3COOH(aq) -> (CH3COO)2Mg(aq) + CO2(g) ^ + H2O(l)}$.",
              "2. Rozpisujemy na jony wyłącznie rozpuszczalne mocne elektrolity — tutaj jest to tylko produktowa sól octan magnezu: $\\ce{MgCO3(s) + 2 CH3COOH(aq) -> 2 CH3COO-(aq) + Mg^2+(aq) + CO2(g) ^ + H2O(l)}$.",
              "3. Sprawdzamy obecność jonów obserwatorów po obu stronach: żaden jon nie powtarza się w tej samej postaci po obu stronach strzałki, więc forma jonowa pełna jest jednocześnie formą skróconą.",
              "4. Weryfikujemy bilans atomów i ładunku: lewa strona ma łączny ładunek $0$, prawa strona $2\\cdot(-1) + (+2) = 0$. Oba bilanse są zachowane.",
            ],
            finalAnswer:
              "Forma jonowa skrócona: $\\ce{MgCO3(s) + 2 CH3COOH(aq) -> Mg^2+(aq) + 2 CH3COO-(aq) + CO2(g) ^ + H2O(l)}$ (ładunek $0 = 0$).",
          },
          {
            title:
              "Konwersja jednostek SI oraz wpływ zachowania ≥ 4 cyfr znaczących w krokach pośrednich",
            taskPrompt:
              "Próbka roztworu o objętości $V = 25{,}0\\text{ cm}^3$ zawiera $\\ce{HCl}$ uwolniony z $360\\text{ cm}^3$ gazu w warunkach $T = 20{,}0\\,^\\circ\\text{C}$ i $p = 1013\\text{ hPa}$. Oblicz stężenie molowe uzyskanego roztworu z dokładnością do 3 cyfr znaczących ($R = 83{,}14\\text{ hPa}\\cdot\\text{dm}^3/(\\text{mol}\\cdot\\text{K})$).",
            givenAndEquation:
              "Dane: $V_{\\text{gazu}} = 360\\text{ cm}^3$, $p = 1013\\text{ hPa}$, $t = 20{,}0\\,^\\circ\\text{C}$, $V_{\\text{roztw}} = 25{,}0\\text{ cm}^3$. Wzory: $n = \\frac{pV_{\\text{gazu}}}{RT}$, $C_m = \\frac{n}{V_{\\text{roztw}}}$.",
            steps: [
              "1. Przeliczamy jednostki na spójne z $R = 83{,}14\\text{ hPa}\\cdot\\text{dm}^3/(\\text{mol}\\cdot\\text{K})$: $V_{\\text{gazu}} = 360\\text{ cm}^3 = 0{,}360\\text{ dm}^3$, $V_{\\text{roztw}} = 25{,}0\\text{ cm}^3 = 0{,}0250\\text{ dm}^3$, $T = 20{,}0 + 273{,}15 = 293{,}15\\text{ K}$.",
              "2. Obliczamy liczbę moli $\\ce{HCl}$, zachowując co najmniej 4 cyfry znaczące: $n = \\frac{1013 \\cdot 0{,}360}{83{,}14 \\cdot 293{,}15} = \\frac{364{,}68}{24\\,372{,}49} \\approx 0{,}014963\\text{ mol}$ (uwaga: przedwczesne zaokrąglenie do $0{,}015\\text{ mol}$ zmieniłoby wynik końcowy).",
              "3. Obliczamy stężenie molowe: $C_m = \\frac{0{,}014963\\text{ mol}}{0{,}0250\\text{ dm}^3} = 0{,}59852\\text{ mol/dm}^3$.",
              "4. Zaokrąglamy wynik końcowy do 3 cyfr znaczących zgodnie z dokładnością danych wejściowych ($25{,}0\\text{ cm}^3$, $0{,}360\\text{ dm}^3$).",
            ],
            finalAnswer:
              "$C_m(\\ce{HCl}) = 0{,}599\\text{ mol/dm}^3$ (przedwczesne zaokrąglenie $n$ do $0{,}015\\text{ mol}$ dałoby błędne $0{,}600\\text{ mol/dm}^3$).",
          },
        ],
        comparisonMatrix: {
          title: "Czasowniki operacyjne CKE i zasady zapisu równań jonowych",
          headers: [
            "Polecenie / Zapis CKE",
            "Wymagana struktura odpowiedzi",
            "Typowy błąd powodujący 0 pkt",
            "Wzorcowy fragment odpowiedzi",
          ],
          rows: [
            [
              "Podaj / Napisz / Określ",
              "Krótki, jednoznaczny fakt, wzór, nazwa lub wartość bez komentarza.",
              "Dopisanie błędnego uzasadnienia do poprawnego wyniku odbiera punkt.",
              "„Typ wiązania: jonowe” lub „$\\ce{Cr}$: $[\\ce{Ar}]\\,3d^5\\,4s^1$”.",
            ],
            [
              "Wyjaśnij / Uzasadnij",
              "Pełny łańcuch: przyczyna (budowa/czynnik) → mechanizm → skutek.",
              "Powtórzenie tezy z pytania lub samo hasło bez mechanizmu fizykochemicznego.",
              "„Wzrost $T$ przesuwa równowagę reakcji endotermicznej w prawo zgodnie z regułą przekory, co zwiększa $K$.”",
            ],
            [
              "Mocny elektrolit rozpuszczalny",
              "Rozpisanie na kationy i aniony w pełnym i skróconym zapisie jonowym.",
              "Pozostawienie $\\ce{HCl}$, $\\ce{HNO3}$ lub $\\ce{NaOH}$ w formie cząsteczkowej.",
              "$\\ce{H+(aq) + OH-(aq) -> H2O(l)}$",
            ],
            [
              "Słaby elektrolit lub osad",
              "Zapis cząsteczkowy po odpowiedniej stronie równania jonowego.",
              "Rozpisanie $\\ce{CH3COOH}$, $\\ce{HF}$, $\\ce{H2S}$ lub $\\ce{CaCO3(s)}$ na jony.",
              "$\\ce{HF(aq) + OH-(aq) -> F-(aq) + H2O(l)}$",
            ],
            [
              "Obserwacje vs Wnioski",
              "Obserwacje = zjawiska zmysłowe; Wnioski = interpretacja chemiczna.",
              "Wpisanie „wydzielił się $\\ce{CO2}$” lub „zaszła reakcja redoks” w rubryce Obserwacje.",
              "Obserwacja: „Wydzielił się bezbarwny gaz, a osad roztworzył się.”",
            ],
          ],
          caption:
            "Zestawienie najczęstszych wymagań formalnych w kluczach oceniania arkuszy CKE Formuły 2015 i 2023.",
        },
        methodologyBox: {
          title:
            "Metodologia doświadczalna CKE: rozróżnianie obserwacji od wniosków i kontrola próby",
          scenario:
            "Uczeń bada działanie wodnego roztworu kwasu chlorowodorowego na węglan wapnia w porównaniu z działaniem samej wody destylowanej: do probówki 1 wsypuje stały $\\ce{CaCO3}$ i dolewa $5\\text{ cm}^3$ roztworu $\\ce{HCl(aq)}$ ($1\\text{ mol/dm}^3$), a do probówki 2 wsypuje identyczną porcję stałego $\\ce{CaCO3}$ i dolewa $5\\text{ cm}^3$ wody destylowanej.",
          researchProblem:
            "Czy stały węglan wapnia ulega reakcji chemicznej w wodnym roztworze kwasu chlorowodorowego w warunkach normalnego ciśnienia?",
          hypothesis:
            "Stały węglan wapnia reaguje z jonami oksoniowymi obecnymi w roztworze kwasu chlorowodorowego z wydzieleniem gazu i roztworzeniem osadu, natomiast w samej wodzie destylowanej pozostaje nierozpuszczalny.",
          independentVariable:
            "Rodzaj dodanego roztworu ciekłego: roztwór $\\ce{HCl(aq)}$ w probówce 1 wobec czystej wody destylowanej w probówce 2.",
          dependentVariable:
            "Zanik białego osadu $\\ce{CaCO3}$ oraz wydzielanie bezbarwnego gazu w probówce (obserwacje makroskopowe).",
          controlSetup:
            "Probówka 2 zawierająca stały $\\ce{CaCO3}$ oraz identyczną objętość wody destylowanej ($5\\text{ cm}^3$) — potwierdza, że roztworzenie osadu i wydzielenie gazu nie wynikają z samego kontaktu z wodą.",
          expectedConclusion:
            "Obserwacje: w probówce 1 biały osad zanika i wydzielają się pęcherzyki bezbarwnego gazu; w probówce 2 brak widocznych zmian. Wniosek: $\\ce{CaCO3}$ reaguje z mocnym kwasem $\\ce{HCl}$ zgodnie z równaniem $\\ce{CaCO3(s) + 2 H+(aq) -> Ca^2+(aq) + CO2(g) ^ + H2O(l)}$.",
        },
        keyTakeaways: [
          "W zapisie jonowym skróconym zawsze redukujesz jony obserwatorów i sprawdzasz bilans atomów oraz bilans ładunku po obu stronach strzałki.",
          "Słabe kwasy ($\\ce{HF}$, $\\ce{CH3COOH}$, $\\ce{H2S}$, $\\ce{H2CO3}$) i osady w równaniach jonowych zawsze zapisujesz w formie cząsteczkowej.",
          "Polecenie „Podaj/Napisz” nie znosi zbędnych dopisków, a „Wyjaśnij/Uzasadnij” wymaga mechanizmu łączącego przyczynę ze skutkiem.",
          "Przedwczesne zaokrąglenie liczby moli w kroku pośrednim zmienia cyfry znaczące wyniku końcowego — zachowuj co najmniej 4 cyfry znaczące aż do finału.",
          "Zawsze ujednolicaj $\\text{cm}^3 \\to \\text{dm}^3$ (dzielenie przez $1000$), $\\text{hPa} \\to \\text{kPa}$ (dzielenie przez $10$) oraz $^{\\circ}\\text{C} \\to \\text{K}$ przed podstawieniem do wzoru.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Reakcja roztwarzania węglanu wapnia w kwasie solnym w formie jonowej skróconej: CO₃²⁻ + 2 H⁺ → H₂O + CO₂.",
            correctAnswer:
              "Węglan wapnia jest <strong>osadem trudno rozpuszczalnym w wodzie</strong>, dlatego nie wolno rozpisywać go na jony: $\\ce{CaCO3(s) + 2 H+(aq) -> Ca^2+(aq) + CO2(g) ^ + H2O(l)}$ (lub z $\\ce{H3O+}$).",
            examinerReason:
              "Rozpisanie trudno rozpuszczalnej soli na jony narusza podstawową regułę zapisu jonowego skróconego i skutkuje 0 pkt za równanie.",
          },
          {
            wrongAnswer:
              "Zapis jonowy reakcji kwasu octowego z zasadą sodową: H⁺ + OH⁻ → H₂O.",
            correctAnswer:
              "Kwas octowy jest <strong>słabym elektrolitem</strong>, więc w formie jonowej skróconej zapisujemy go w <strong>postaci cząsteczkowej</strong>: $\\ce{CH3COOH(aq) + OH-(aq) -> CH3COO-(aq) + H2O(l)}$.",
            examinerReason:
              "Równanie $\\ce{H+ + OH- -> H2O}$ dotyczy wyłącznie zobojętniania mocnego kwasu mocną zasadą.",
          },
          {
            wrongAnswer:
              "Obserwacja w doświadczeniu z $\\ce{CaCO3}$ i $\\ce{HCl}$: „Wydzielił się dwutlenek węgla i powstał roztwór chlorku wapnia”.",
            correctAnswer:
              "W rubryce Obserwacje wpisujesz wyłącznie zjawiska zmysłowe: <strong>„Roztworzenie białego osadu i wydzielenie pęcherzyków bezbarwnego gazu”</strong>; nazwa produktu ($\\ce{CO2}$) należy do wniosków.",
            examinerReason:
              "Klucz CKE przyznaje 0 pkt za wpisanie wzorów lub nazw zidentyfikowanych produktów w polu przeznaczonym na opis obserwacji.",
          },
          {
            wrongAnswer:
              "W zadaniu z wieloma krokami zaokrąglam każdą pośrednią liczbę moli do 2 cyfr znaczących (np. $n = 0{,}0146\\text{ mol} \\approx 0{,}015\\text{ mol}$).",
            correctAnswer:
              "Na każdym etapie pośrednim zachowujesz <strong>minimum 4 cyfry znaczące</strong> (np. $0{,}01462\\text{ mol}$) i zaokrąglasz dopiero <strong>wynik końcowy</strong> do żądanej dokładności.",
            examinerReason:
              "Kumulacja błędów zaokrągleń przesuwa wynik końcowy poza wąski przedział tolerancji punktowej CKE.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m1-l1-tf-1",
            type: "tf",
            statement:
              "W skróconym zapisie jonowym reakcji wytrącania osadu siarczku miedzi(II) z roztworu siarczanu(VI) miedzi(II) pod wpływem siarkowodoru cząsteczkę H₂S należy zapisać jako niezdysocjowaną.",
            isTrue: true,
            explanation:
              "Prawda — siarkowodór jest bardzo słabym elektrolitem, dlatego zgodnie z regułami CKE w równaniu jonowym skróconym pozostaje w zapisie cząsteczkowym: Cu²⁺(aq) + H₂S(aq) → CuS(s)↓ + 2 H⁺(aq).",
          },
          {
            id: "chem-m1-l1-tf-2",
            type: "tf",
            statement:
              "Jeżeli w poleceniu „Podaj wzór sumaryczny osadu” uczeń napisze poprawny wzór AgCl, ale doda błędny komentarz „osad o barwie żółtej”, egzaminator i tak przyzna pełny punkt za poprawny wzór.",
            isTrue: false,
            explanation:
              "Fałsz — zgodnie z zasadami oceniania CKE przy czasowniku „Podaj/Napisz” każda dodatkowa błędna informacja merytoryczna (AgCl jest biały, nie żółty) unieważnia odpowiedź i skutkuje 0 pkt.",
          },
          {
            id: "chem-m1-l1-mcq-1",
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
            id: "chem-m1-l1-open-1",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–1 pkt",
            prompt:
              "Napisz w formie jonowej skróconej równanie reakcji zachodzącej po dodaniu roztworu kwasu azotowego(V) do stałego wodorotlenku miedzi(II).",
            modelAnswer:
              "<strong>Osad pozostawiamy w formie cząsteczkowej</strong>, a mocny kwas rozpisujemy na jony: Cu(OH)₂(s) + 2 H⁺(aq) → Cu²⁺(aq) + 2 H₂O(l) (dopuszczalny również zapis z jonami oksoniowymi: Cu(OH)₂(s) + 2 H₃O⁺(aq) → Cu²⁺(aq) + 4 H₂O(l)).",
            rubricChecklist: [
              "pozostawiono trudno rozpuszczalny osad Cu(OH)₂ w formie niezdysocjowanej po stronie substratów",
              "zapisano jony H⁺ (lub H₃O⁺) z mocnego kwasu HNO₃ oraz pominięto jony obserwatorowe NO₃⁻",
              "zastosowano poprawne współczynniki stechiometryczne i zachowano bilans ładunku (+2 po obu stronach)",
            ],
          },
          {
            id: "chem-m1-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–1 pkt",
            prompt:
              "Napisz w formie jonowej skróconej równanie reakcji zachodzącej po zmieszaniu wodnych roztworów wodorotlenku baru oraz kwasu siarkowego(VI) w stosunku stechiometrycznym 1:1.",
            modelAnswer:
              "W tej reakcji powstają jednocześnie trudno rozpuszczalny osad oraz woda, więc <strong>żadnych jonów nie można skrócić</strong>: Ba²⁺(aq) + 2 OH⁻(aq) + 2 H⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)↓ + 2 H₂O(l).",
            rubricChecklist: [
              "rozpisano oba mocne elektrolity wyjściowe (Ba(OH)₂ oraz H₂SO₄) na wszystkie jony",
              "pozostawiono trudno rozpuszczalny osad BaSO₄ oraz H₂O w formie niezdysocjowanej po stronie produktów",
              "uzgodniono współczynniki stechiometryczne i bilans ładunku (0 po obu stronach równania)",
            ],
          },
          {
            id: "chem-m1-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–1 pkt",
            prompt:
              "Przelicz objętość 450 cm³ na m³ oraz ciśnienie 985 hPa na kPa, a następnie oblicz wartość iloczynu p·V w dżulach (J) przy zachowaniu co najmniej 4 cyfr znaczących na etapie pośrednim (wynik podaj z dokładnością do 3 cyfr znaczących).",
            modelAnswer:
              "<strong>Ujednolicenie jednostek do układu SI</strong>: V = 450 cm³ = 4,50·10⁻⁴ m³ oraz p = 985 hPa = 98,5 kPa = 98 500 Pa. Iloczyn: p·V = 98 500 Pa · 4,50·10⁻⁴ m³ = 44,325 J ≈ 44,3 J.",
            rubricChecklist: [
              "poprawnie przeliczono 450 cm³ na 4,50·10⁻⁴ m³ (lub 0,450 dm³)",
              "poprawnie przeliczono 985 hPa na 98,5 kPa (lub 98 500 Pa)",
              "obliczono wartość 44,325 J i zaokrąglono wynik końcowy do 44,3 J",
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
        estimatedMinutes: 21,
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
          "Podstawą każdego zadania stechiometrycznego CKE jest zbilansowanie równania reakcji i natychmiastowe przejście ze wszystkich danych na <strong>liczbę moli ($n$)</strong>: $n = \\frac{m}{M} = \\frac{N}{N_A} = \\frac{V}{V_m} = C_m \\cdot V_{\\text{roztw}}$. W <strong>warunkach normalnych (STP)</strong>, zdefiniowanych jako $T = 273{,}15\\text{ K}$ ($0\\,^\\circ\\text{C}$) i $p = 1013{,}25\\text{ hPa}$, objętość molowa każdego gazu doskonałego wynosi $V_m = 22{,}4\\text{ dm}^3/\\text{mol}$. Przed użyciem $V_m$ bezwzględnie zweryfikuj stan skupienia substancji — w $0\\,^\\circ\\text{C}$ woda ($\\ce{H2O}$), brom ($\\ce{Br2}$) i tlenek siarki(VI) ($\\ce{SO3}$) nie są gazami, więc prawo Avogadra i wartość $22{,}4\\text{ dm}^3/\\text{mol}$ ich nie dotyczą.",
          "Gdy w treści zadania podano ilości dwóch lub więcej substratów $A$ i $B$ reagujących według równania $a\\,A + b\\,B \\to c\\,C$, obowiązkowo wykonaj test na <strong>substrat limitujący (w niedomiarze)</strong>. Oblicz ilorazy $\\frac{n_A}{a}$ oraz $\\frac{n_B}{b}$ — mniejsza z tych wartości wyznacza substrat limitujący, który przereaguje w $100\\%$ i narzuca maksymalną teoretyczną ilość produktu: $n_{C,\\text{teor}} = c \\cdot \\min\\left(\\frac{n_A}{a}, \\frac{n_B}{b}\\right)$. Substrat o większym ilorazie pozostaje w mieszaninie poreakcyjnej w nadmiarze równym $n_{\\text{nadm}} = n_{\\text{pocz}} - \\nu \\cdot n_{\\text{reag}}$.",
          "$$[Substrat limitujący, czystość surowca i wydajność wieloetapowa | Klucz CKE]\\frac{n_A}{a} \\text{ vs } \\frac{n_B}{b}, \\qquad W = \\frac{n_{\\text{rzecz}}}{n_{\\text{teor}}} \\cdot 100\\%, \\qquad W_{\\text{całk}} = W_1 \\cdot W_2 \\cdot \\dots \\cdot W_k$$",
          "W zadaniach z <strong>czystością surowca</strong> ($p_{\\text{czyst}}$) i <strong>wydajnością reakcji</strong> ($W \\lt 100\\%$) kluczowy jest kierunek obliczeń. Gdy wychodzisz od masy surowca technicznego i wyznaczasz masę uzyskanego produktu, najpierw obliczasz masę czystego substratu ($m_{\\text{czysta}} = m_{\\text{tech}} \\cdot p_{\\text{czyst}}$), liczysz ilość teoretyczną produktu ze stechiometrii, a następnie <strong>mnożysz</strong> ją przez całkowitą wydajność ($m_{\\text{rzecz}} = m_{\\text{teor}} \\cdot W_{\\text{całk}}$), bo w praktyce powstaje mniej produktu.",
          "$$[Kierunek obliczeń wstecz: od produktu do surowca technicznego | Reguła CKE]m_{P,\\text{teor}} = \\frac{m_{P,\\text{rzecz}}}{W_1 \\cdot W_2}, \\qquad m_{\\text{tech}} = \\frac{m_{\\text{czysta}}}{p_{\\text{czyst}}}$$",
        ],
        workedExamples: [
          {
            title:
              "Test substratu limitującego (ni / νi), obliczenie nadmiaru i objętości gazu w STP",
            taskPrompt:
              "Do naczynia wprowadzono $8{,}10\\text{ g}$ glinu ($M = 27{,}0\\text{ g/mol}$) oraz $300\\text{ cm}^3$ roztworu $\\ce{HCl}$ o stężeniu $2{,}00\\text{ mol/dm}^3$. Oblicz objętość wydzielonego wodoru w warunkach normalnych oraz masę substratu pozostałego w nadmiarze (wydajność $100\\%$).",
            givenAndEquation:
              "Równanie: $\\ce{2 Al(s) + 6 HCl(aq) -> 2 AlCl3(aq) + 3 H2(g) ^}$. Dane: $m(\\ce{Al}) = 8{,}10\\text{ g}$, $V(\\ce{HCl}) = 0{,}300\\text{ dm}^3$, $C_m = 2{,}00\\text{ mol/dm}^3$, $V_m = 22{,}4\\text{ dm}^3/\\text{mol}$.",
            steps: [
              "1. Przeliczamy oba substraty na mole: $n(\\ce{Al}) = \\frac{8{,}10}{27{,}0} = 0{,}3000\\text{ mol}$; $n(\\ce{HCl}) = 0{,}300 \\cdot 2{,}00 = 0{,}6000\\text{ mol}$.",
              "2. Wykonujemy test $n_i / \\nu_i$: dla glinu $\\frac{0{,}3000}{2} = 0{,}1500$; dla kwasu $\\frac{0{,}6000}{6} = 0{,}1000$. Ponieważ $0{,}1000 \\lt 0{,}1500$, substratem limitującym jest $\\ce{HCl}$.",
              "3. Obliczamy liczbę moli i objętość wydzielonego $\\ce{H2}$ z ilości $\\ce{HCl}$: $n(\\ce{H2}) = 3 \\cdot 0{,}1000 = 0{,}3000\\text{ mol}$, skąd $V(\\ce{H2}) = 0{,}3000 \\cdot 22{,}4 = 6{,}720\\text{ dm}^3$.",
              "4. Obliczamy przereagowaną i pozostałą ilość glinu: $n_{\\text{reag}}(\\ce{Al}) = 2 \\cdot 0{,}1000 = 0{,}2000\\text{ mol}$, więc pozostaje $n_{\\text{nadm}}(\\ce{Al}) = 0{,}3000 - 0{,}2000 = 0{,}1000\\text{ mol}$, co odpowiada masie $m_{\\text{nadm}} = 0{,}1000 \\cdot 27{,}0 = 2{,}70\\text{ g}$.",
            ],
            finalAnswer:
              "Wydzieliło się $V(\\ce{H2}) = 6{,}72\\text{ dm}^3$ wodoru (STP), a w nadmiarze pozostało $2{,}70\\text{ g}$ glinu.",
          },
          {
            title:
              "Obliczenia wsteczne: wydajność dwuetapowa oraz czystość rudy siarczkowej",
            taskPrompt:
              "Kwas siarkowy(VI) otrzymano z pirytu ($\\ce{FeS2}$, $M = 120{,}0\\text{ g/mol}$) zawierającego $80{,}0\\%$ czystego składnika w ciągu przemian $\\ce{FeS2 -> 2 SO2 -> 2 SO3 -> 2 H2SO4}$. Wydajność utleniania $\\ce{SO2}$ do $\\ce{SO3}$ wyniosła $90{,}0\\%$, a absorpcji $\\ce{SO3}$ do $\\ce{H2SO4}$ wyniosła $95{,}0\\%$ (pierwszy etap zaszedł ze $100\\%$ wydajnością). Oblicz masę rudy pirytowej potrzebną do otrzymania $196{,}0\\text{ g}$ czystego $\\ce{H2SO4}$ ($M = 98{,}0\\text{ g/mol}$).",
            givenAndEquation:
              "Bilans całkowity: $1\\text{ mol } \\ce{FeS2} \\to 2\\text{ mole } \\ce{H2SO4}$. Wydajność całkowita: $W_{\\text{całk}} = 1{,}00 \\cdot 0{,}900 \\cdot 0{,}950 = 0{,}8550$ ($85{,}5\\%$).",
            steps: [
              "1. Wyznaczamy rzeczywistą liczbę moli otrzymanego $\\ce{H2SO4}$: $n_{\\text{rzecz}}(\\ce{H2SO4}) = \\frac{196{,}0}{98{,}0} = 2{,}000\\text{ mol}$.",
              "2. Ponieważ liczymy wstecz (od produktu do surowca), dzielimy ilość rzeczywistą przez wydajność całkowitą: $n_{\\text{teor}}(\\ce{H2SO4}) = \\frac{2{,}000}{0{,}8550} = 2{,}3392\\text{ mol}$.",
              "3. Z proporcji $1\\text{ mol } \\ce{FeS2} : 2\\text{ mol } \\ce{H2SO4}$ obliczamy mole czystego $\\ce{FeS2}$: $n(\\ce{FeS2}) = \\frac{2{,}3392}{2} = 1{,}1696\\text{ mol}$, co daje masę czystego $\\ce{FeS2}$: $m_{\\text{czysta}} = 1{,}1696 \\cdot 120{,}0 = 140{,}35\\text{ g}$.",
              "4. Uwzględniamy czystość rudy ($80{,}0\\%$), dzieląc masę czystą przez $0{,}800$: $m_{\\text{rudy}} = \\frac{140{,}35}{0{,}800} = 175{,}44\\text{ g} \\approx 175\\text{ g}$.",
            ],
            finalAnswer:
              "Należy użyć $175{,}4\\text{ g}$ (lub $175\\text{ g}$ do 3 cyfr znaczących) technicznej rudy pirytowej.",
          },
        ],
        comparisonMatrix: {
          title:
            "Kierunek obliczeń stechiometrycznych z czystością, nadmiarem i wydajnością",
          headers: [
            "Parametr zadania",
            "Kierunek: substrat → produkt",
            "Kierunek: produkt → substrat",
            "Najczęstszy błąd CKE",
          ],
          rows: [
            [
              "Wydajność jednoetapowa ($W$)",
              "Mnożysz wynik teoretyczny przez $W$ ($n_{\\text{rzecz}} = n_{\\text{teor}} \\cdot W$).",
              "Dzielisz wynik rzeczywisty przez $W$ ($n_{\\text{teor}} = n_{\\text{rzecz}} / W$).",
              "Mnożenie przez $W$ przy obliczaniu potrzebnej ilości substratu.",
            ],
            [
              "Wydajność wieloetapowa ($W_1, W_2$)",
              "Mnożysz przez iloczyn wydajności: $W_{\\text{całk}} = W_1 \\cdot W_2$.",
              "Dzielisz przez iloczyn wydajności: $n_{\\text{teor}} = n_{\\text{rzecz}} / (W_1 \\cdot W_2)$.",
              "Dodawanie lub uśrednianie wydajności zamiast mnożenia ułamków.",
            ],
            [
              "Czystość surowca ($p_{\\text{czyst}}$)",
              "Mnożysz masę techniczną przez $p_{\\text{czyst}}$, by uzyskać masę czystą.",
              "Dzielisz wymaganą masę czystą przez $p_{\\text{czyst}}$, by uzyskać masę techniczną.",
              "Podstawianie masy rudy z zanieczyszczeniami bezpośrednio do stechiometrii.",
            ],
            [
              "Objętość molowa ($V_m = 22{,}4\\text{ dm}^3/\\text{mol}$)",
              "Stosujesz wyłącznie dla gazów w $0\\,^\\circ\\text{C}$ i $1013{,}25\\text{ hPa}$.",
              "Obliczasz $n = V / 22{,}4$ tylko dla gazowego substratu w STP.",
              "Stosowanie $22{,}4\\text{ dm}^3/\\text{mol}$ do ciekłej wody lub w $25\\,^\\circ\\text{C}$.",
            ],
          ],
          caption:
            "Zasady kierunkowe CKE gwarantujące poprawny bilans masowy i molowy w zadaniach wieloetapowych.",
        },
        methodologyBox: {
          title:
            "Metodologia doświadczalna CKE: weryfikacja substratu limitującego w reakcji metalu z kwasem",
          scenario:
            "Do dwóch kolbek z podłączonymi strzykawkami gazowymi wsypano po $0{,}24\\text{ g}$ ($0{,}010\\text{ mol}$) wstążki magnezowej. Do kolby 1 wlano $20\\text{ cm}^3$ roztworu $\\ce{HCl}$ o stężeniu $0{,}50\\text{ mol/dm}^3$ ($0{,}010\\text{ mol}$ $\\ce{HCl}$), a do kolby 2 wlano $20\\text{ cm}^3$ roztworu $\\ce{HCl}$ o stężeniu $2{,}0\\text{ mol/dm}^3$ ($0{,}040\\text{ mol}$ $\\ce{HCl}$).",
          researchProblem:
            "Jak zmiana stosunku molowego substratów wpływa na objętość wydzielonego wodoru i całkowite przereagowanie magnezu?",
          hypothesis:
            "W układzie z niedomiarem kwasu (kolba 1) wydziela się mniejsza objętość wodoru i część magnezu pozostaje nieprzereagowana, natomiast w obecności nadmiaru kwasu (kolba 2) magnez reaguje całkowicie, dając objętość gazu ograniczoną masą metalu.",
          independentVariable:
            "Stężenie molowe (liczba moli) wprowadzonego roztworu $\\ce{HCl}$ przy stałej masie magnezu.",
          dependentVariable:
            "Objętość wydzielonego wodoru odczytana na strzykawce gazowej oraz obecność resztek nieroztworzonego metalu na dnie kolby.",
          controlSetup:
            "Kolba 2 z wyraźnym nadmiarem kwasu ($n(\\ce{HCl})/2 = 0{,}020 \\gt n(\\ce{Mg}) = 0{,}010$) stanowi punkt odniesienia maksymalnej objętości wodoru możliwej do uzyskania z $0{,}24\\text{ g}$ $\\ce{Mg}$.",
          expectedConclusion:
            "Obserwacje: w kolbie 1 po ustaniu wydzielania gazu na dnie pozostaje połowa wstążki $\\ce{Mg}$, a objętość $\\ce{H2}$ jest dwukrotnie mniejsza niż w kolbie 2, gdzie metal zanika całkowicie. Wniosek: w kolbie 1 substratem limitującym jest $\\ce{HCl}$, a w kolbie 2 substratem limitującym jest $\\ce{Mg}$.",
        },
        keyTakeaways: [
          "Objętość molowa $V_m = 22{,}4\\text{ dm}^3/\\text{mol}$ dotyczy wyłącznie gazów w warunkach normalnych ($273{,}15\\text{ K}$, $1013{,}25\\text{ hPa}$).",
          "Przy dwóch substratach zawsze porównuj ilorazy $n_i / \\nu_i$, aby wyznaczyć substrat w niedomiarze i uniknąć liczenia produktu z nadmiaru.",
          "Wydajność wieloetapowa jest iloczynem wydajności ułamkowych kolejnych etapów: $W_{\\text{całk}} = W_1 \\cdot W_2$.",
          "Idąc od surowca do produktu, mnożysz przez czystość i wydajność; idąc od produktu do surowca technicznego, dzielisz przez wydajność i czystość.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W reakcji spalania 1 mol CH₄ + 2 mol O₂ → CO₂ + 2 H₂O w warunkach normalnych objętość 2 moli powstałej wody wynosi 44,8 dm³.",
            correctAnswer:
              "W warunkach normalnych ($0\\,^\\circ\\text{C}$, $1013{,}25\\text{ hPa}$) <strong>woda jest cieczą</strong>, więc do obliczenia jej objętości <strong>nie wolno stosować stałej $V_m = 22{,}4\\text{ dm}^3/\\text{mol}$</strong> (dotyczy tylko $\\ce{CO2}$).",
            examinerReason:
              "Stosowanie prawa Avogadra i stałej $22{,}4\\text{ dm}^3/\\text{mol}$ do cieczy lub ciał stałych to klasyczna pułapka maturalna dyskwalifikująca obliczenia.",
          },
          {
            wrongAnswer:
              "Aby otrzymać 10 g estru z wydajnością 80%, wystarczy użyć substratu w ilości odpowiadającej 8 g produktu (10 g × 0,8).",
            correctAnswer:
              "Skoro wydajność wynosi $80\\%$, <strong>teoretyczna ilość produktu</strong> (wyznaczająca zapotrzebowanie na substrat) musi być większa: $m_{\\text{teor}} = \\frac{10\\text{ g}}{0{,}80} = \\mathbf{12{,}5\\text{ g}}$.",
            examinerReason:
              "Pomylenie kierunku stosowania wydajności przy przejściu od masy produktu do wymaganej masy substratu.",
          },
          {
            wrongAnswer:
              "Gdy reakcja składa się z dwóch etapów o wydajnościach $80\\%$ i $50\\%$, średnia wydajność wynosi $65\\%$.",
            correctAnswer:
              "Wydajności kolejnych etapów <strong>mnoży się jako ułamki dziesiętne</strong>: $W_{\\text{całk}} = 0{,}80 \\cdot 0{,}50 = \\mathbf{0{,}40}$ ($40\\%$).",
            examinerReason:
              "Uśrednianie lub dodawanie wydajności zamiast mnożenia zawyża wynik i skutkuje utratą punktów za metodę.",
          },
          {
            wrongAnswer:
              "W reakcji $\\ce{2 H2 + O2 -> 2 H2O}$ z $3\\text{ moli } \\ce{H2}$ i $2\\text{ moli } \\ce{O2}$ substratem limitującym jest tlen, bo jest go mniej ($2 \\lt 3$).",
            correctAnswer:
              "Dzielimy liczbę moli przez <strong>współczynnik stechiometryczny</strong>: $\\frac{n(\\ce{H2})}{2} = 1{,}5$ oraz $\\frac{n(\\ce{O2})}{1} = 2{,}0$, więc <strong>substratem limitującym jest wodór</strong>.",
            examinerReason:
              "Porównywanie bezwzględnych liczb moli bez uwzględnienia współczynników stechiometrycznych jest najczęstszym błędem w zadaniach z nadmiarem.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m1-l2-tf-1",
            type: "tf",
            statement:
              "Jeżeli w reakcji syntezy amoniaku N₂ + 3 H₂ → 2 NH₃ zmieszano 2 mole azotu i 3 mole wodoru, to substratem limitującym jest azot, ponieważ jego liczba moli jest mniejsza niż liczba moli wodoru.",
            isTrue: false,
            explanation:
              "Fałsz — dzielimy liczbę moli przez współczynnik stechiometryczny: dla azotu 2 / 1 = 2, a dla wodoru 3 / 3 = 1. Mniejszy iloraz ma wodór, więc to wodór jest substratem limitującym (przereaguje 1 mol N₂ i 3 mole H₂, pozostanie 1 mol N₂ w nadmiarze).",
          },
          {
            id: "chem-m1-l2-tf-2",
            type: "tf",
            statement:
              "Objętość molową równą 22,4 dm³/mol można zastosować w warunkach normalnych zarówno do obliczenia objętości gazu CO₂, jak i powstałego równocześnie tlenku siarki(VI) SO₃.",
            isTrue: false,
            explanation:
              "Fałsz — w warunkach normalnych (0 °C, 1013,25 hPa) tlenek siarki(VI) jest ciałem stałym (temperatura topnienia ok. 17 °C), dlatego stała V_m = 22,4 dm³/mol nie ma do niego zastosowania.",
          },
          {
            id: "chem-m1-l2-mcq-1",
            type: "mcq",
            question:
              "Ile gramów tlenku wapnia (M = 56 g/mol) o czystości 80% (zanieczyszczenia nie reagują) znajduje się w próbce zawierającej 4,0 mole czystego CaO?",
            options: ["179,2 g", "224,0 g", "280,0 g", "350,0 g"],
            correctIndex: 2,
            explanation:
              "Masa czystego CaO wynosi m = 4,0 mol × 56 g/mol = 224,0 g. Ponieważ stanowi to 80% masy całej próbki technicznej, masa próbki wynosi 224,0 g / 0,80 = 280,0 g.",
          },
          {
            id: "chem-m1-l2-open-1",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zmieszano 11,2 dm³ chlorowodoru (warunki normalne) z 11,2 dm³ amoniaku (warunki normalne), uzyskując stały chlorek amonu z wydajnością 85%. Oblicz masę otrzymanego NH₄Cl (M = 53,5 g/mol).",
            modelAnswer:
              "n(HCl) = 11,2 / 22,4 = 0,5000 mol; n(NH₃) = 11,2 / 22,4 = 0,5000 mol. Reakcja HCl + NH₃ → NH₄Cl zachodzi w stosunku 1:1, więc oba substraty są w ilościach stechiometrycznych i n_teor(NH₄Cl) = 0,5000 mol. Masa teoretyczna: 0,5000 × 53,5 = 26,75 g. <strong>Masa rzeczywista przy wydajności 85%</strong>: m = 26,75 × 0,85 = 22,7375 g ≈ 22,7 g.",
            rubricChecklist: [
              "poprawnie przeliczono objętości obu gazów w STP na liczbę moli (po 0,500 mol)",
              "wyznaczono teoretyczną liczbę moli i masę NH₄Cl (0,500 mol; 26,75 g)",
              "uwzględniono wydajność 85% (mnożenie) i podano prawidłowy wynik końcowy z jednostką (22,7 g)",
            ],
          },
          {
            id: "chem-m1-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Przeprowadzono dwuetapową syntezę: w pierwszym etapie otrzymano produkt pośredni B z wydajnością 80%, a w drugim etapie z B uzyskano 36,0 g produktu końcowego C (M = 90,0 g/mol) z wydajnością 75%. Oblicz, ile moli substratu A (M_A -> 1 mol B -> 1 mol C w stosunku 1:1:1) należało wprowadzić do reaktora.",
            modelAnswer:
              "Liczba moli uzyskanego produktu C: n_rzecz(C) = 36,0 / 90,0 = 0,4000 mol. Całkowita wydajność procesu dwuetapowego: W_całk = 0,80 × 0,75 = 0,6000 (60%). <strong>Dzieląc przez wydajność całkowitą (obliczenie wsteczne)</strong>: n(A) = 0,4000 / 0,6000 = 0,6667 mol ≈ 0,667 mol.",
            rubricChecklist: [
              "obliczono rzeczywistą liczbę moli produktu C równą 0,400 mol",
              "poprawnie wyznaczono wydajność całkowitą jako iloczyn 0,80 × 0,75 = 0,60",
              "podzielono 0,400 mol przez 0,60 i uzyskano wynik ok. 0,667 mol",
            ],
          },
          {
            id: "chem-m1-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zmieszano 12,0 g węgla (M = 12,0 g/mol) z 33,6 dm³ tlenu (warunki normalne) i przeprowadzono całkowite spalanie do CO₂. Wskaż substrat w nadmiarze oraz oblicz jego masę pozostałą po reakcji (M(O₂) = 32,0 g/mol).",
            modelAnswer:
              "Reakcja: C + O₂ → CO₂ (1:1). Liczby moli: n(C) = 12,0 / 12,0 = 1,000 mol; n(O₂) = 33,6 / 22,4 = 1,500 mol. <strong>Test n_i / ν_i wskazuje węgiel jako substrat limitujący</strong> (1,000 < 1,500). Tlen pozostaje w nadmiarze: n_nadm(O₂) = 1,500 − 1,000 = 0,500 mol, co odpowiada masie m_nadm(O₂) = 0,500 × 32,0 = 16,0 g.",
            rubricChecklist: [
              "przeliczono węgiel (1,00 mol) oraz tlen w STP (1,50 mol) na mole",
              "wskazano tlen jako substrat w nadmiarze i węgiel jako substrat limitujący",
              "obliczono masę nieprzereagowanego tlenu równą 16,0 g",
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
        estimatedMinutes: 20,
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
          "Gdy pomiar lub reakcja z udziałem gazu zachodzi poza warunkami normalnymi, stosujesz <strong>równanie Clapeyrona</strong>: $pV = nRT$. W tablicach CKE stała gazowa przyjmuje najczęściej wartość $R = 8{,}314\\text{ J}/(\\text{mol}\\cdot\\text{K}) = 8{,}314\\text{ kPa}\\cdot\\text{dm}^3/(\\text{mol}\\cdot\\text{K})$ (dla $p$ w $\\text{kPa}$ i $V$ w $\\text{dm}^3$, albo $p$ w $\\text{Pa}$ i $V$ w $\\text{m}^3$) lub $R = 83{,}1\\text{ hPa}\\cdot\\text{dm}^3/(\\text{mol}\\cdot\\text{K})$ ($83{,}14$ dla $p$ w $\\text{hPa}$ i $V$ w $\\text{dm}^3$). Temperatura $T$ musi być zawsze wyrażona w kelwinach ($T = t + 273{,}15\\text{ K}$).",
          "Podstawiając $n = \\frac{m}{M}$ i definicję gęstości $d = \\frac{m}{V}$, wyprowadzasz wzór na <strong>gęstość bezwzględną gazu</strong> $d = \\frac{pM}{RT}$ oraz jego przekształcenie do wyznaczania masy molowej $M = \\frac{dRT}{p}$. W tych samych warunkach $(p, T)$ stosunek gęstości dwóch gazów równa się stosunkowi ich mas molowych (<strong>gęstość względna</strong>): $d_{A/B} = \\frac{d_A}{d_B} = \\frac{M_A}{M_B}$, co pozwala obliczyć $M_A$ bez znajomości ciśnienia i temperatury (np. względem powietrza $M_{\\text{pow}} \\approx 28{,}9\\text{ g/mol}$ lub $29\\text{ g/mol}$).",
          "$$[Równanie Clapeyrona, gęstość gazu i średnia masa molowa mieszaniny | Klucz CKE]pV = \\frac{m}{M}RT, \\qquad d = \\frac{pM}{RT}, \\qquad \\overline{M} = \\sum_i x_i M_i = \\sum_i \\frac{\\varphi_i}{100\\%} M_i$$",
          "Dla mieszaniny gazów doskonałych udział objętościowy $\\varphi_i$ jest równy udziałowi molowemu $x_i = \\frac{n_i}{n_{\\text{całk}}}$ (prawo Avogadra), skąd bezpośrednio wyliczasz średnią masę molową $\\overline{M}$. W zadaniach na <strong>wzór empiryczny (elementarny)</strong> obliczasz stosunek molowy pierwiastków $n_A : n_B : n_C = \\frac{\\%A}{M_A} : \\frac{\\%B}{M_B} : \\frac{\\%C}{M_C}$, dzielisz przez najmniejszą wartość i — jeśli pojawia się ułamek ($1{,}5$; $1{,}33$; $1{,}25$) — rozszerzasz całą proporcję przez $2, 3$ lub $4$ do liczb całkowitych. Wzór <strong>rzeczywisty (sumaryczny)</strong> uzyskujesz przez pomnożenie indeksów empirycznych przez krotność $k = \\frac{M_{\\text{rzecz}}}{M_{\\text{emp}}}$.",
          "Osobny typ maturalny stanowią <strong>wzory hydratów (soli uwodnionych)</strong> typu $\\text{Sól}\\cdot x\\,\\ce{H2O}$. Z masy próbki hydratu przed prażeniem ($m_{\\text{hydrat}}$) oraz masy soli bezwodnej po wyprażeniu do stałej masy ($m_{\\text{sól}}$) wyznaczasz masę wody krystalizacyjnej $m_{\\ce{H2O}} = m_{\\text{hydrat}} - m_{\\text{sól}}$, a następnie obliczasz stosunek molowy $x = \\frac{n(\\ce{H2O})}{n(\\text{sól})}$. Pamiętaj przy obliczeniach roztworów, że podczas rozpuszczania hydratu w wodzie masą substancji rozpuszczonej ($m_s$) jest wyłącznie masa soli bezwodnej, podczas gdy woda krystalizacyjna zasila masę rozpuszczalnika!",
        ],
        workedExamples: [
          {
            title:
              "Równanie Clapeyrona i średnia masa molowa mieszaniny gazów poza warunkami normalnymi",
            taskPrompt:
              "Zbiornik o objętości $V = 5{,}00\\text{ dm}^3$ zawiera mieszaninę złożoną w $40{,}0\\%$ objętościowych z $\\ce{CO2}$ ($M = 44{,}0\\text{ g/mol}$) i w $60{,}0\\%$ objętościowych z $\\ce{N2}$ ($M = 28{,}0\\text{ g/mol}$) pod ciśnieniem $1500\\text{ hPa}$ w temperaturze $27{,}0\\,^\\circ\\text{C}$. Oblicz gęstość tej mieszaniny w podanych warunkach ($R = 83{,}14\\text{ hPa}\\cdot\\text{dm}^3/(\\text{mol}\\cdot\\text{K})$).",
            givenAndEquation:
              "Dane: $\\varphi(\\ce{CO2}) = 0{,}400$, $\\varphi(\\ce{N2}) = 0{,}600$, $p = 1500\\text{ hPa}$, $T = 27{,}0 + 273{,}15 = 300{,}15\\text{ K}$. Wzór: $d = \\frac{p\\overline{M}}{RT}$.",
            steps: [
              "1. Wyznaczamy średnią masę molową mieszaniny (korzystając z równości udziałów objętościowych i molowych): $\\overline{M} = 0{,}400 \\cdot 44{,}0 + 0{,}600 \\cdot 28{,}0 = 17{,}60 + 16{,}80 = 34{,}40\\text{ g/mol}$.",
              "2. Wyliczamy całkowitą liczbę moli mieszaniny z równania Clapeyrona: $n = \\frac{1500 \\cdot 5{,}00}{83{,}14 \\cdot 300{,}15} = \\frac{7500}{24\\,954{,}47} \\approx 0{,}30055\\text{ mol}$.",
              "3. Obliczamy całkowitą masę gazu w zbiorniku: $m = n \\cdot \\overline{M} = 0{,}30055 \\cdot 34{,}40 = 10{,}339\\text{ g}$.",
              "4. Dzielimy masę przez objętość (lub liczymy bezpośrednio z $d = \\frac{p\\overline{M}}{RT}$): $d = \\frac{10{,}339\\text{ g}}{5{,}00\\text{ dm}^3} = 2{,}0678\\text{ g/dm}^3 \\approx 2{,}07\\text{ g/dm}^3$.",
            ],
            finalAnswer:
              "Gęstość mieszaniny gazów w tych warunkach wynosi $d = 2{,}07\\text{ g/dm}^3$ (średnia masa molowa $\\overline{M} = 34{,}4\\text{ g/mol}$).",
          },
          {
            title:
              "Wyznaczanie wzoru hydratu przez prażenie do stałej masy",
            taskPrompt:
              "Próbkę uwodnionego węglanu sodu ($\\ce{Na2CO3}\\cdot x\\,\\ce{H2O}$) o masie $5{,}720\\text{ g}$ prażono w tyglu do uzyskania stałej masy bezwodnej soli równej $2{,}120\\text{ g}$. Ustal wzór hydratu ($M(\\ce{Na2CO3}) = 106{,}0\\text{ g/mol}$, $M(\\ce{H2O}) = 18{,}02\\text{ g/mol}$).",
            givenAndEquation:
              "Dane: $m_{\\text{hydrat}} = 5{,}720\\text{ g}$, $m(\\ce{Na2CO3}) = 2{,}120\\text{ g}$. Szukane: $x = \\frac{n(\\ce{H2O})}{n(\\ce{Na2CO3})}$.",
            steps: [
              "1. Obliczamy masę odparowanej wody krystalizacyjnej: $m(\\ce{H2O}) = 5{,}720 - 2{,}120 = 3{,}600\\text{ g}$.",
              "2. Przeliczamy bezwodną sól na mole: $n(\\ce{Na2CO3}) = \\frac{2{,}120}{106{,}0} = 0{,}02000\\text{ mol}$.",
              "3. Przeliczamy wodę krystalizacyjną na mole: $n(\\ce{H2O}) = \\frac{3{,}600}{18{,}02} = 0{,}1998\\text{ mol}$.",
              "4. Wyznaczamy stosunek molowy: $x = \\frac{0{,}1998}{0{,}02000} = 9{,}99 \\approx 10$.",
            ],
            finalAnswer:
              "Wzór hydratu to $\\ce{Na2CO3 \\cdot 10 H2O}$ (dekahydrat węglanu sodu).",
          },
        ],
        comparisonMatrix: {
          title:
            "Zestawienie wielkości gazowych oraz metod ustalania wzorów związków i hydratów",
          headers: [
            "Wielkość / Typ zadania",
            "Kluczowy wzór lub zależność",
            "Wymagane jednostki",
            "Pułapka egzaminacyjna",
          ],
          rows: [
            [
              "Równanie Clapeyrona",
              "$pV = nRT$",
              "$p$ [hPa] i $V$ [dm³] dla $R = 83{,}14$; $p$ [kPa] i $V$ [dm³] dla $R = 8{,}314$; $T$ [K]",
              "Podstawienie $t$ w $^\\circ\\text{C}$ lub niezgodność pary $(p, V)$ z wartością $R$.",
            ],
            [
              "Gęstość gazu i masa molowa",
              "$d = \\frac{pM}{RT}$ oraz $d_{A/B} = \\frac{M_A}{M_B}$",
              "$d$ w $\\text{g/dm}^3$ (przy $M$ w $\\text{g/mol}$ i $V$ w $\\text{dm}^3$)",
              "Mylenie gęstości bezwzględnej [g/dm³] z bezwymiarową gęstością względną.",
            ],
            [
              "Mieszanina gazów doskonałych",
              "$\\overline{M} = \\sum x_i M_i$, gdzie $x_i = \\frac{\\varphi_i}{100\\%}$",
              "Ułamki molowe/objętościowe bezwymiarowe; $M_i$ w $\\text{g/mol}$",
              "Stosowanie udziałów masowych zamiast objętościowych/molowych w $\\overline{M}$.",
            ],
            [
              "Wzór empiryczny i hydrat",
              "$n_A : n_B = \\frac{m_A}{M_A} : \\frac{m_B}{M_B}$",
              "Masy w gramach lub udziały w $\\%$; $k = M_{\\text{rzecz}}/M_{\\text{emp}}$",
              "Zaokrąglanie $1{,}33$ lub $1{,}5$ do $1$ zamiast pomnożenia proporcji przez $3$ lub $2$.",
            ],
          ],
          caption:
            "Dobór stałej R oraz przekształceń równania Clapeyrona zgodnie z tablicami fizykochemicznymi CKE.",
        },
        methodologyBox: {
          title:
            "Metodologia doświadczalna CKE: badanie odwodnienia hydratu podczas prażenia",
          scenario:
            "W probówce 1 umieszczono kryształki niebieskiego pięciowodnego siarczanu(VI) miedzi(II) ($\\ce{CuSO4 \\cdot 5 H2O}$) i ogrzewano je łagodnie nad palnikiem. W probówce 2 (identyczna porcja soli) nie stosowano ogrzewania, przechowując próbkę w temperaturze pokojowej. Następnie do ostudzonej probówki 1 dodano kilka kropel wody destylowanej.",
          researchProblem:
            "Czy ogrzewanie hydratu soli miedzi(II) prowadzi do odwracalnego usunięcia wody krystalizacyjnej ze struktury kryształu?",
          hypothesis:
            "Ogrzewanie niebieskiego pentahydratu siarczanu(VI) miedzi(II) powoduje odparowanie wody krystalizacyjnej i powstanie białej soli bezwodnej, która po ponownym zwilżeniu wodą odzyskuje barwę niebieską.",
          independentVariable:
            "Zastosowanie ogrzewania (probówka 1) wobec braku ogrzewania (probówka 2), a następnie dodatek wody do odwodnionej soli.",
          dependentVariable:
            "Zmiana barwy ciała stałego w probówce oraz pojawienie się kropelek cieczy na chłodnych ściankach wylotu probówki.",
          controlSetup:
            "Probówka 2 z nieogrzewanym niebieskim hydratem $\\ce{CuSO4 \\cdot 5 H2O}$ umożliwia jednoznaczne porównanie barwy początkowej i wyklucza samoistny rozkład soli w temperaturze pokojowej.",
          expectedConclusion:
            "Obserwacje: w probówce 1 niebieskie kryształy zmieniają barwę na białą (szarobiałą), a na górnych ściankach skrapla się bezbarwna ciecz; po dodaniu wody biały proszek znów błękitnieje. Wniosek: podczas prażenia zachodzi odwracalna dehydratacja hydratu do bezwodnego $\\ce{CuSO4}$.",
        },
        keyTakeaways: [
          "W równaniu $pV = nRT$ temperaturę wyrażamy wyłącznie w kelwinach ($T = t + 273{,}15\\text{ K}$), a stałą $R$ dobieramy do jednostek ciśnienia ($83{,}14$ dla $\\text{hPa}\\cdot\\text{dm}^3$, $8{,}314$ dla $\\text{kPa}\\cdot\\text{dm}^3$).",
          "Gęstość względna $d_{A/B} = M_A / M_B$ nie zależy od ciśnienia ani temperatury (o ile oba gazy są w tych samych warunkach), a $M_{\\text{pow}} \\approx 29\\text{ g/mol}$.",
          "W mieszaninie gazów doskonałych stosunek objętościowy jest równy stosunkowi molowemu, więc $\\overline{M} = \\sum (\\varphi_i/100\\%)\\cdot M_i$.",
          "Gdy w obliczeniach wzoru empirycznego pojawia się ułamek ($1{,}5$; $1{,}33$; $1{,}25$), mnóż cały stosunek przez $2, 3$ lub $4$ — nigdy nie zaokrąglaj do całości.",
          "Przy sporządzaniu roztworu z hydratu jako masę substancji rozpuszczonej liczysz wyłącznie masę soli bezwodnej, a woda krystalizacyjna wchodzi w skład wody (rozpuszczalnika).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Obliczając liczbę moli z równania pV = nRT przy R = 8,314 J/(mol·K), podstawiam ciśnienie w hPa i objętość w dm³.",
            correctAnswer:
              "Gdy ciśnienie podano w $\\text{hPa}$ i objętość w $\\text{dm}^3$, należy użyć <strong>$R = 83{,}14\\text{ hPa}\\cdot\\text{dm}^3/(\\text{mol}\\cdot\\text{K})$</strong> albo przeliczyć <strong>ciśnienie na $\\text{kPa}$</strong> (dla $R = 8{,}314$).",
            examinerReason:
              "Błąd o rząd wielkości (czynnik 10 lub 1000) z powodu niezgodności jednostek ciśnienia i objętości z wybraną postacią stałej gazowej $R$.",
          },
          {
            wrongAnswer:
              "Stosunek molowy C : H wynosi 1 : 1,33, więc po zaokrągleniu wzór empiryczny to CH.",
            correctAnswer:
              "Stosunek $1 : 1{,}33$ to $1 : \\frac{4}{3}$, więc należy <strong>pomnożyć oba wyrazy przez 3</strong>, uzyskując $3 : 4$ i poprawny wzór empiryczny <strong>$\\ce{C3H4}$</strong>.",
            examinerReason:
              "Nieuprawnione zaokrąglenie ułamka zamiast rozszerzenia proporcji do najmniejszych liczb całkowitych całkowicie zmienia skład związku.",
          },
          {
            wrongAnswer:
              "Rozpuszczając $25{,}0\\text{ g}$ $\\ce{CuSO4 \\cdot 5 H2O}$ w $100\\text{ g}$ wody, otrzymuję roztwór o masie substancji rozpuszczonej $m_s = 25{,}0\\text{ g}$.",
            correctAnswer:
              "Masą substancji rozpuszczonej jest wyłącznie <strong>masa soli bezwodnej</strong> ($m(\\ce{CuSO4}) = 16{,}0\\text{ g}$), natomiast pozostałe $9{,}0\\text{ g}$ to <strong>woda krystalizacyjna</strong> powiększająca masę rozpuszczalnika.",
            examinerReason:
              "Zaliczenie wody krystalizacyjnej do masy substancji rozpuszczonej zawyża stężenie procentowe i molowe roztworu soli.",
          },
          {
            wrongAnswer:
              "Średnią masę molową mieszaniny zawierającej po $50\\%$ masowych $\\ce{H2}$ ($M = 2$) i $\\ce{O2}$ ($M = 32$) liczę jako $0{,}5 \\cdot 2 + 0{,}5 \\cdot 32 = 17\\text{ g/mol}$.",
            correctAnswer:
              "Wzór $\\overline{M} = \\sum x_i M_i$ wymaga <strong>udziałów molowych (lub objętościowych)</strong>, a nie masowych — przy równych masach jest $16\\times$ więcej moli $\\ce{H2}$, więc $\\overline{M} = 3{,}76\\text{ g/mol}$.",
            examinerReason:
              "Mylenie udziału masowego z udziałem molowym/objętościowym to częsty błąd w zadaniach z mieszaninami gazów.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m1-l3-tf-1",
            type: "tf",
            statement:
              "W stałych warunkach ciśnienia i temperatury gęstość gazu doskonałego jest wprost proporcjonalna do jego masy molowej, więc azot (M = 28 g/mol) ma w tych samych warunkach mniejszą gęstość niż tlen (M = 32 g/mol).",
            isTrue: true,
            explanation:
              "Prawda — ze wzoru d = pM/(RT) wynika bezpośrednia proporcjonalność d ~ M przy ustalonych p i T, zatem azot ma mniejszą gęstość niż tlen.",
          },
          {
            id: "chem-m1-l3-tf-2",
            type: "tf",
            statement:
              "Jeżeli udział masowy wody w hydracie CaCl₂·x H₂O wynosi 24,5%, to po wyprażeniu 100 g tego hydratu w tyglu pozostanie 75,5 g czystego CaCl₂ i dokładnie tyle należy użyć jako masy substancji rozpuszczonej po rozpuszczeniu hydratu w wodzie.",
            isTrue: true,
            explanation:
              "Prawda — po odparowaniu wody krystalizacyjnej (24,5 g) pozostaje 75,5 g soli bezwodnej CaCl₂ i dokładnie ta masa bezwodnej soli stanowi substancję rozpuszczoną w roztworze wodnym.",
          },
          {
            id: "chem-m1-l3-mcq-1",
            type: "mcq",
            question:
              "Węglowodór zawiera 85,7% masowych węgla i 14,3% masowych wodoru, a jego gęstość względem wodoru (M(H₂) = 2 g/mol) w tych samych warunkach p i T wynosi 21. Jaki jest wzór rzeczywisty tego węglowodoru?",
            options: ["CH₂", "C₂H₄", "C₃H₆", "C₄H₈"],
            correctIndex: 2,
            explanation:
              "Stosunek molowy C : H = (85,7/12) : (14,3/1) = 7,14 : 14,3 = 1 : 2, więc wzór empiryczny to CH₂ (M_emp = 14 g/mol). Masa molowa z gęstości względnej: M = 21 × 2 = 42 g/mol. Krotność k = 42 / 14 = 3, co daje wzór rzeczywisty C₃H₆.",
          },
          {
            id: "chem-m1-l3-open-1",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zbiornik o objętości 4,0 dm³ zawiera mieszaninę gazów złożoną w 60% objętościowych z CO₂ (M = 44 g/mol) i w 40% objętościowych z N₂ (M = 28 g/mol) pod ciśnieniem 200 kPa w temperaturze 27 °C (300,15 K). Oblicz średnią masę molową tej mieszaniny oraz całkowitą masę gazu w zbiorniku (przyjmij R = 8,314 kPa·dm³/(mol·K)).",
            modelAnswer:
              "Średnia masa molowa: M_śr = 0,60 × 44 + 0,40 × 28 = 26,4 + 11,2 = <strong>37,6 g/mol</strong>. Liczba moli z równania Clapeyrona: n = (pV)/(RT) = (200 × 4,0) / (8,314 × 300,15) = 800 / 2495,45 ≈ 0,3206 mol. Całkowita masa gazu: m = n × M_śr = 0,3206 × 37,6 ≈ 12,05 g (12,1 g).",
            rubricChecklist: [
              "obliczono średnią masę molową mieszaniny z udziałów objętościowych (37,6 g/mol)",
              "przeliczono temperaturę na kelwiny i wyznaczono całkowitą liczbę moli z pV = nRT (ok. 0,321 mol)",
              "obliczono całkowitą masę mieszaniny gazów (ok. 12,0–12,1 g) wraz z poprawną jednostką",
            ],
          },
          {
            id: "chem-m1-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Ustal",
            pointsLabel: "0–2 pkt",
            prompt:
              "Związek organiczny zawiera 40,0% węgla, 6,7% wodoru i 53,3% tlenu (masowo). W temperaturze 127 °C (400,15 K) i pod ciśnieniem 100 kPa gęstość par tego związku wynosi 1,80 g/dm³ (R = 8,314 kPa·dm³/(mol·K)). Ustal wzór empiryczny i rzeczywisty tego związku.",
            modelAnswer:
              "Stosunek molowy C : H : O = (40,0/12) : (6,7/1,01) : (53,3/16) = 3,33 : 6,63 : 3,33 = 1 : 2 : 1 → <strong>wzór empiryczny CH₂O</strong> (M_emp = 30,0 g/mol). Masa molowa z gęstości: M = (dRT)/p = (1,80 × 8,314 × 400,15) / 100 ≈ 59,88 g/mol ≈ 60 g/mol. Krotność k = 60 / 30 = 2 → <strong>wzór rzeczywisty C₂H₄O₂</strong>.",
            rubricChecklist: [
              "wyznaczono stosunek molowy pierwiastków 1 : 2 : 1 i podano wzór empiryczny CH₂O",
              "obliczono masę molową par związku z przekształcenia M = dRT/p (ok. 60 g/mol)",
              "wyznaczono krotność k = 2 i podano wzór rzeczywisty C₂H₄O₂",
            ],
          },
          {
            id: "chem-m1-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Po wyprażeniu do stałej masy 4,99 g niebieskiego hydratu CuSO₄·x H₂O otrzymano 3,19 g białej soli bezwodnej. Oblicz wartość współczynnika stechiometrycznego x i zapisz wzór hydratu (M(CuSO₄) = 159,6 g/mol, M(H₂O) = 18,0 g/mol).",
            modelAnswer:
              "Masa odparowanej wody krystalizacyjnej: m(H₂O) = 4,99 − 3,19 = 1,80 g. Liczba moli bezwodnego CuSO₄: n = 3,19 / 159,6 = 0,01999 mol ≈ 0,0200 mol. Liczba moli wody: n(H₂O) = 1,80 / 18,0 = 0,100 mol. <strong>Stosunek molowy x = 0,100 / 0,0200 = 5</strong>, więc wzór hydratu to <strong>CuSO₄·5 H₂O</strong>.",
            rubricChecklist: [
              "obliczono masę wody krystalizacyjnej przez odjęcie masy soli bezwodnej (1,80 g)",
              "wyznaczono liczbę moli CuSO₄ (0,0200 mol) oraz H₂O (0,100 mol)",
              "ustalono współczynnik x = 5 i zapisano wzór CuSO₄·5 H₂O",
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
        estimatedMinutes: 18,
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
          "W zadaniach doświadczalnych CKE wyraźnie rozróżnia <strong>szkło miarowe do dokładnych objętości</strong> od szkła reakcyjnego i orientacyjnego. Do sporządzania roztworu o dokładnie znanym stężeniu molowym służy wyłącznie <strong>kolba miarowa</strong> z jedną kreską kalibracyjną na szyjce; do precyzyjnego pobierania stałych porcji cieczy używasz <strong>pipety</strong> (jednomiarowej lub wielomiarowej), a do miareczkowania służy <strong>biureta z kranikiem</strong> ustawiona nad <strong>kolbą stożkową (Erlenmeyera)</strong> (jej zwężona szyjka umożliwia bezpieczne mieszanie bez rozchlapywania). Zlewka, probówka i cylinder miarowy służą wyłącznie do odmierzania orientacyjnego lub prowadzenia reakcji.",
          "Metodę rozdzielania dobierasz ściśle do rodzaju mieszaniny i właściwości fizycznych jej składników. Mieszaniny <strong>niejednorodne</strong> rozdzielamy przez: <strong>sączenie (filtrację)</strong> (oddzielenie fazy stałej od ciekłej na sączku w lejku stożkowym lub pod zmniejszonym ciśnieniem na <strong>lejku Büchnera</strong> z kolbą ssawkową), <strong>dekantację</strong> (zlanie klarownej cieczy znad ciężkiego osadu po sedymentacji) oraz <strong>rozdzielanie w rozdzielaczu gruszkowym</strong> (dwie niemieszające się ciecze o różnej gęstości — warstwa o większej gęstości zbiera się na dnie i spływa pierwsza po otwarciu kranika).",
          "$$[Kryterium fizyczne wyboru metody rozdzielania mieszanin | Klucz CKE]\\text{Destylacja} \\leftrightarrow \\Delta T_{\\text{wrzenia}}, \\qquad \\text{Ekstrakcja} \\leftrightarrow \\Delta S_{\\text{rozp 1 / rozp 2}}, \\qquad \\text{Krystalizacja} \\leftrightarrow S(T), \\qquad \\text{Sublimacja} \\leftrightarrow (\\text{s}) \\to (\\text{g})$$",
          "Mieszaniny <strong>jednorodne</strong> rozdzielamy przez: <strong>destylację</strong> (ciecze mieszające się o różnych temperaturach wrzenia — prosta przy dużych różnicach lub z nielotną domieszką, frakcyjna z kolumną rektyfikacyjną przy bliskich $T_{\\text{wrz}}$, np. etanol i woda), <strong>ekstrakcję</strong> (przeniesienie składnika z jednego rozpuszczalnika do drugiego, niemieszającego się z nim, prowadzone w rozdzielaczu) oraz <strong>krystalizację</strong> (wykorzystanie wyraźnego spadku rozpuszczalności soli przy oziębianiu nasyconego roztworu). Stałe mieszaniny zawierające składnik łatwo sublimujący (np. $\\ce{I2}$, naftalen, $\\ce{NH4Cl}$) rozdzielamy przez <strong>sublimację</strong>. W zestawie destylacyjnym zbiorniczek termometru umieszczasz dokładnie na wysokości odgałęzienia nasadki, a w <strong>chłodnicy Liebiga</strong> woda chłodząca zawsze wpływa od dołu i wypływa górą (przeciwprąd gwarantujący pełne wypełnienie płaszcza wodnego).",
          "W pytaniach z zakresu <strong>BHP w laboratorium</strong> CKE wymaga trzech bezwzględnych zasad: po pierwsze, rozcieńczając stężone kwasy (zwłaszcza $\\ce{H2SO4}$ o gęstości $1{,}84\\text{ g/cm}^3$), <strong>wlewamy stężony kwas powoli cienkim strumieniem do zimnej wody</strong> przy ciągłym mieszaniu i chłodzeniu (dolanie wody do kwasu powoduje lokalne wrzenie lżejszej warstwy wody na powierzchni i gwałtowne rozpryskiwanie żrącego kwasu pod wpływem silnie egzotermicznej hydratacji). Po drugie, doświadczenia z gazami toksycznymi lub duszącymi ($\\ce{Cl2}$, $\\ce{NO2}$, $\\ce{HCl}$, $\\ce{SO2}$, $\\ce{NH3}$) wykonujemy wyłącznie pod czynnym wyciągiem (dygestorium). Po trzecie, palnych rozpuszczalników organicznych o niskiej temperaturze wrzenia (np. eter dietylowy, heksan) nigdy nie ogrzewamy nad otwartym płomieniem palnika, lecz na łaźni wodnej lub czaszy grzejnej.",
        ],
        workedExamples: [
          {
            title:
              "Projektowanie wieloetapowego rozdzielania trójskładnikowej mieszaniny stałej",
            taskPrompt:
              "Zaprojektuj procedurę wyodrębnienia w czystej postaci każdego z trzech składników ze stałej mieszaniny: jodu ($\\ce{I2}$), chlorku sodu ($\\ce{NaCl}$) oraz piasku ($\\ce{SiO2}$). Podaj kolejność metod, wskazując właściwość fizyczną i sprzęt dla każdego etapu.",
            givenAndEquation:
              "Właściwości składników: $\\ce{I2}$ sublimuje przy łagodnym ogrzewaniu (nie rozpuszcza się dobrze w wodzie); $\\ce{NaCl}$ jest bardzo dobrze rozpuszczalny w wodzie; $\\ce{SiO2}$ jest nierozpuszczalny w wodzie i nie sublimuje.",
            steps: [
              "1. Etap I — Sublimacja jodu: mieszaninę umieszczamy w zlewce przykrytej parowniczką lub kolbą z zimną wodą (lodem) i łagodnie ogrzewamy. Fioletowe pary $\\ce{I2}$ sublimują i resublimują na zimnej powierzchni dna kolby, oddzielając czysty stały jod od mieszaniny $\\ce{NaCl} + \\ce{SiO2}$.",
              "2. Etap II — Rozpuszczanie i sączenie: pozostałość zalewamy wodą destylowaną i mieszamy bagietką w zlewce (rozpuszcza się wyłącznie $\\ce{NaCl}$). Zawiesinę sączymy przez lejek z sączkiem bibułowym do kolby — na sączku pozostaje nierozpuszczalny piasek $\\ce{SiO2}$, który przemywamy wodą i suszymy.",
              "3. Etap III — Odparowanie / krystalizacja przesączu: wodny przesącz zawierający $\\ce{NaCl}$ przenosimy do parowniczki porcelanowej i odparowujemy wodę do sucha (lub krystalizujemy i suszymy), otrzymując czysty krystaliczny chlorek sodu.",
            ],
            finalAnswer:
              "Kolejność metod: (1) sublimacja/resublimacja → czysty $\\ce{I2}$; (2) rozpuszczanie w wodzie + sączenie → $\\ce{SiO2}$ na sączku; (3) odparowanie przesączu w parowniczce → czysty $\\ce{NaCl}$.",
          },
          {
            title:
              "Dobór szkła miarowego i procedura BHP przy przygotowaniu roztworu kwasu do miareczkowania",
            taskPrompt:
              "Zaproponuj zestaw sprzętu i kolejność czynności bezpiecznego przygotowania $250\\text{ cm}^3$ wodnego roztworu $\\ce{H2SO4}$ o stężeniu $0{,}100\\text{ mol/dm}^3$ ze stężonego kwasu ($98\\%$), a następnie miareczkowania nim próbki roztworu $\\ce{NaOH}$.",
            givenAndEquation:
              "Wymagana dokładność objętości roztworu mianowanego: kolba miarowa $250\\text{ cm}^3$; pobieranie porcji: pipeta jednomiarowa; miareczkowanie: biureta + kolba stożkowa (Erlenmeyera).",
            steps: [
              "1. Rozcieńczenie wstępne (BHP): do zlewki wlewamy ok. $150\\text{ cm}^3$ zimnej wody destylowanej, a następnie odmierzony pipetą/cylindrem stężony kwas $\\ce{H2SO4}$ wlewamy powoli cienkim strumieniem do wody przy ciągłym mieszaniu bagietką (nigdy odwrotnie!).",
              "2. Przeniesienie ilościowe i uzupełnienie do kreski: po ostudzeniu roztworu do $20\\,^\\circ\\text{C}$ przelewamy go przez lejek do kolby miarowej o pojemności $250\\text{ cm}^3$, popłukujemy zlewkę wodą destylowaną do kolby i uzupełniamy wodą dokładnie do kreski (dolny menisk styczny do kreski).",
              "3. Miareczkowanie: przygotowanym roztworem $\\ce{H2SO4}$ napełniamy biuretę (po wcześniejszym przepłukaniu jej tym roztworem), a odmierzoną pipetą próbkę $\\ce{NaOH}$ ze wskaźnikiem umieszczamy w kolbie stożkowej Erlenmeyera.",
            ],
            finalAnswer:
              "Szkło kluczowe: zlewka (rozcieńczanie kwasu w wodzie), kolba miarowa $250\\text{ cm}^3$ (dokładna objętość), biureta + pipeta + kolba stożkowa (miareczkowanie).",
          },
        ],
        comparisonMatrix: {
          title:
            "Szkło laboratoryjne oraz metody rozdzielania mieszanin w zadaniach CKE",
          headers: [
            "Metoda / Sprzęt",
            "Typ mieszaniny",
            "Rozstrzygająca cecha fizyczna",
            "Kluczowy detal konstrukcyjny / BHP",
          ],
          rows: [
            [
              "Destylacja prosta / frakcyjna (chłodnica Liebiga)",
              "Jednorodna (ciecz + ciecz lub ciecz + nielotne ciało stałe)",
              "Różnica temperatur wrzenia składników ($\\Delta T_{\\text{wrz}}$)",
              "Woda w chłodnicy Liebiga wpływa od dołu i wypływa górą; termometr przy odgałęzieniu.",
            ],
            [
              "Ekstrakcja (rozdzielacz gruszkowy)",
              "Jednorodna → powstają 2 warstwy niemieszające się",
              "Różnica rozpuszczalności w dwóch niemieszających się rozpuszczalnikach + różnica gęstości",
              "Gęstsza warstwa zbiera się na dole i spływa pierwsza przez kranik (korek otwarty przy spuszczaniu!).",
            ],
            [
              "Sączenie / Filtracja (lejek stożkowy lub Büchnera)",
              "Niejednorodna (ciało stałe + ciecz)",
              "Różnica wielkości cząstek fazy stałej i ciekłej (brak rozpuszczalności osadu)",
              "Sączenie pod zmniejszonym ciśnieniem (lejek Büchnera + kolba ssawkowa) przyspiesza proces.",
            ],
            [
              "Krystalizacja",
              "Jednorodna (roztwór nasycony ciała stałego)",
              "Spadek rozpuszczalności substancji $S(T)$ wraz ze spadkiem temperatury",
              "Powolne oziębianie gorącego roztworu nasyconego i przemycie kryształów zimnym rozpuszczalnikiem.",
            ],
            [
              "Sublimacja",
              "Niejednorodna (mieszanina ciał stałych)",
              "Zdolność jednego składnika do przejścia bezpośrednio ze stanu stałego w gazowy",
              "Prowadzi się ostrożnie pod przykryciem z chłodzoną powierzchnią do resublimacji (np. $\\ce{I2}$).",
            ],
          ],
          caption:
            "Zestawienie aparatury i własności fizycznych wymaganych w uzasadnieniach doświadczalnych CKE.",
        },
        methodologyBox: {
          title:
            "Metodologia doświadczalna CKE: ekstrakcja jodu do rozpuszczalników organicznych o różnej gęstości",
          scenario:
            "Do dwóch rozdzielaczy nalano po $15\\text{ cm}^3$ żółtobrunatnej wody jodowej ($\\ce{I2(aq)}$). Do rozdzielacza 1 dodano $10\\text{ cm}^3$ heksanu ($d = 0{,}66\\text{ g/cm}^3$), a do rozdzielacza 2 dodano $10\\text{ cm}^3$ tetrachlorometanu ($d = 1{,}59\\text{ g/cm}^3$). Oba rozdzielacze energicznie wytrząśnięto i odstawiono do rozwarstwienia.",
          researchProblem:
            "Czy rodzaj niepolarnego rozpuszczalnika o różnej gęstości wpływa na położenie fazy organicznej zawierającej wyekstrahowany jod?",
          hypothesis:
            "Niepolarny jod przechodzi z warstwy wodnej do warstwy organicznej w obu rozdzielaczach, przy czym lżejszy od wody heksan tworzy fioletową warstwę górną, a cięższy tetrachlorometan tworzy fioletową warstwę dolną.",
          independentVariable:
            "Rodzaj niepolarnego rozpuszczalnika ekstrakcyjnego (heksan o $d \\lt d_{\\ce{H2O}}$ vs tetrachlorometan o $d \\gt d_{\\ce{H2O}}$).",
          dependentVariable:
            "Położenie zabarwionej na fioletowo warstwy organicznej (górna vs dolna) oraz stopień odbarwienia warstwy wodnej.",
          controlSetup:
            "Porównawcza próbka wyjściowej wody jodowej bez dodatku rozpuszczalnika organicznego potwierdza jednorodność roztworu wyjściowego i zmianę barwy po ekstrakcji.",
          expectedConclusion:
            "Obserwacje: w obu rozdzielaczach tworzą się dwie warstwy, a warstwa wodna blednie; w rozdzielaczu 1 fioletowa warstwa znajduje się u góry, a w rozdzielaczu 2 na dole. Wniosek: $\\ce{I2}$ ulega ekstrakcji do fazy niepolarnej, a kolejność spuszczania warstw przez kranik zależy od gęstości rozpuszczalnika.",
        },
        keyTakeaways: [
          "Dokładne objętości roztworów sporządzasz wyłącznie w kolbie miarowej, porcje przenosisz pipetą, a miareczkowanie wykonujesz z biurety do kolby stożkowej Erlenmeyera.",
          "Woda w chłodnicy Liebiga płynie zawsze w przeciwprądzie (wlot u dołu, wylot u góry), aby płaszcz chłodzący był wypełniony wodą w całości.",
          "Z dwóch niemieszających się cieczy w rozdzielaczu dolną warstwę tworzy ciecz o większej gęstości (np. $\\ce{CHCl3}$ pod wodą, ale woda pod heksanem lub olejem).",
          "Stężony kwas (zwłaszcza $\\ce{H2SO4}$) wlewasz zawsze cienkim strumieniem do większej objętości zimnej wody przy ciągłym mieszaniu — nigdy wody do kwasu.",
          "Projektując rozdzielenie mieszaniny na maturze, zawsze podaj nazwę metody, główny sprzęt oraz właściwość fizyczną stanowiącą podstawę rozdziału.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Aby rozdzielić jednorodny roztwór etanolu i wody, należy użyć rozdzielacza gruszkowego i odczekać na rozwarstwienie cieczy.",
            correctAnswer:
              "Etanol i woda mieszają się ze sobą w każdym stosunku (tworzą mieszaninę jednorodną), więc należy zastosować <strong>destylację frakcyjną</strong> wykorzystującą <strong>różnicę temperatur wrzenia</strong>.",
            examinerReason:
              "Rozdzielacz służy wyłącznie do cieczy niemieszających się (np. woda i benzyna lub tetrachlorometan).",
          },
          {
            wrongAnswer:
              "Podczas przygotowywania rozcieńczonego kwasu siarkowego(VI) do zlewki ze stężonym H₂SO₄ dolewamy ostrożnie wody destylowanej.",
            correctAnswer:
              "Zawsze wlewamy <strong>stężony kwas porcjami do większej objętości wody</strong> przy jednoczesnym mieszaniu i chłodzeniu naczynia.",
            examinerReason:
              "Woda ma mniejszą gęstość niż stężony H₂SO₄ (1,84 g/cm³) i wydzielane ciepło hydratacji powoduje miejscowe wrzenie wody na powierzchni oraz gwałtowne pryskanie kwasu.",
          },
          {
            wrongAnswer:
              "W zestawie destylacyjnym wodę chłodzącą podłącza się do górnego króćca chłodnicy Liebiga, żeby grawitacyjnie spływała w dół.",
            correctAnswer:
              "Woda musi wpływać przez <strong>dolny króciec i wypływać górnym</strong> (przeciwprąd), co zapewnia <strong>całkowite wypełnienie płaszcza chłodzącego</strong> i skuteczne skraplanie par.",
            examinerReason:
              "Podłączenie wody od góry pozostawia pustą przestrzeń powietrzną w płaszczu chłodnicy i grozi jej pęknięciem lub brakiem kondensacji.",
          },
          {
            wrongAnswer:
              "Do przygotowania dokładnie $100\\text{ cm}^3$ roztworu mianowanego $\\ce{NaOH}$ odważam zasadę i dopełniam wodą do kreski $100\\text{ cm}^3$ w zlewce lub cylindrze miarowym.",
            correctAnswer:
              "Roztwory o dokładnie znanym stężeniu sporządza się wyłącznie przez rozpuszczenie odważki w zlewce i <strong>ilościowe przeniesienie do kolby miarowej $100\\text{ cm}^3$</strong> oraz dopełnienie do kreski.",
            examinerReason:
              "Zlewka i cylinder miarowy nie mają wymaganej klasy dokładności szkła miarowego do sporządzania roztworów mianowanych.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m1-l4-tf-1",
            type: "tf",
            statement:
              "Do sporządzenia dokładnie 250 cm³ roztworu NaOH o stężeniu 0,100 mol/dm³ w laboratorium należy użyć zlewki z podziałką oraz zważyć odczynnik na wadze laboratoryjnej.",
            isTrue: false,
            explanation:
              "Fałsz — zlewka posiada jedynie podziałkę orientacyjną i nie służy do dokładnego odmierzania objętości roztworu mianowanego. Odważkę należy rozpuścić w małej zlewce, przenieść ilościowo do kolby miarowej o pojemności 250 cm³ i uzupełnić wodą destylowaną do kreski.",
          },
          {
            id: "chem-m1-l4-tf-2",
            type: "tf",
            statement:
              "Podczas spuszczania dolnej warstwy z rozdzielacza gruszkowego górny korek rozdzielacza musi być zdjęty (lub ustawiony w pozycji odpowietrzonej), aby wyrównać ciśnienie i umożliwić swobodny wypływ cieczy.",
            isTrue: true,
            explanation:
              "Prawda — przy zamkniętym górnym korku wypływ cieczy przez dolny kranik tworzy podciśnienie wewnątrz rozdzielacza i zatrzymuje spływanie warstwy.",
          },
          {
            id: "chem-m1-l4-mcq-1",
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
            id: "chem-m1-l4-open-1",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Dysponujesz stałą mieszaniną chlorku sodu (NaCl) i piasku (SiO₂). Wymień kolejne trzy etapy postępowania prowadzące do wyodrębnienia czystego, suchego stałego NaCl oraz podaj nazwę głównego sprzętu laboratoryjnego użytego w kroku rozdzielenia ciał stałych od cieczy.",
            modelAnswer:
              "1. Rozpuszczanie mieszaniny w wodzie destylowanej (NaCl rozpuszcza się selektywnie, SiO₂ nie). 2. <strong>Sączenie (filtracja) przez lejek z sączkiem bibułowym</strong> do kolby lub zlewki — na sączku pozostaje piasek, a do przesączu przechodzi wodny roztwór NaCl. 3. Odparowanie wody (lub krystalizacja i wysuszenie) z przesączu w parowniczce porcelanowej w celu uzyskania suchego kryształu NaCl.",
            rubricChecklist: [
              "wskazano selektywne rozpuszczenie NaCl w wodzie z pozostawieniem nierozpuszczalnego SiO₂",
              "podano sączenie (filtrację) z wymienieniem lejka i sączka (lub zestawu z lejkiem Büchnera)",
              "uwzględniono odparowanie wody lub krystalizację z przesączu w parowniczce w celu otrzymania suchego NaCl",
            ],
          },
          {
            id: "chem-m1-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij z odwołaniem do właściwości fizykochemicznych, dlaczego podczas rozcieńczania stężonego kwasu siarkowego(VI) należy wlewać kwas do zimnej wody, a nie wodę do kwasu.",
            modelAnswer:
              "<strong>Proces rozpuszczania i hydratacji stężonego H₂SO₄ jest silnie egzotermiczny</strong>, a woda ma mniejszą gęstość (1,00 g/cm³) niż stężony kwas (1,84 g/cm³). Wlanie wody na powierzchnię stężonego kwasu powoduje, że lżejsza woda pozostaje u góry, gwałtownie wrze w miejscu styku pod wpływem wydzielonego ciepła i rozpryskuje żrący kwas na zewnątrz naczynia.",
            rubricChecklist: [
              "wskazano silnie egzotermiczny charakter rozpuszczania/hydratacji H₂SO₄",
              "uwzględniono mniejszą gęstość wody względem stężonego H₂SO₄ (utrzymywanie się wody na powierzchni)",
              "powiązano oba czynniki z miejscowym wrzeniem wody i ryzykiem rozpryskania kwasu",
            ],
          },
          {
            id: "chem-m1-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Określ",
            pointsLabel: "0–2 pkt",
            prompt:
              "Podaj nazwę metody rozdzielania jednorodnego wodnego roztworu acetonu (T_wrz = 56 °C) i wody (T_wrz = 100 °C), wymień dwa kluczowe elementy szklane aparatury (poza kolbą i odbieralnikiem) oraz wskaż kierunek przepływu wody chłodzącej.",
            modelAnswer:
              "Metoda: <strong>destylacja (prosta lub frakcyjna)</strong> wykorzystująca różnicę temperatur wrzenia. Elementy aparatury: <strong>chłodnica Liebiga</strong> oraz nasadka destylacyjna z termometrem (lub kolumna frakcjonująca). Woda chłodząca w płaszczu chłodnicy zawsze wpływa od dołu i wypływa górnym króćcem.",
            rubricChecklist: [
              "wskazano destylację jako metodę opartą na różnicy temperatur wrzenia",
              "wymieniono chłodnicę Liebiga oraz nasadkę destylacyjną z termometrem (lub kolumnę rektyfikacyjną)",
              "określono kierunek przepływu wody chłodzącej: wlot od dołu, wylot u góry",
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
        estimatedMinutes: 19,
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
          "Każdy nuklid opisujemy zapisem $^A_Z \\text{E}^q$, gdzie <strong>liczba atomowa $Z$</strong> określa liczbę protonów w jądrze (i jednoznacznie identyfikuje pierwiastek), <strong>liczba masowa $A$</strong> jest sumą protonów oraz neutronów ($N = A - Z$), a liczba elektronów w jonie o ładunku $q$ wynosi $Z - q$ (kation $+q$ ma mniej elektronów, anion $-|q|$ więcej). <strong>Izotopy</strong> mają tę samą liczbę $Z$ (identyczne położenie w układzie okresowym oraz tę samą liczbę elektronów walencyjnych, co zapewnia niemal identyczne właściwości chemiczne), ale różnią się liczbą neutronów $N$ i masą atomową — dlatego wykazują różnice we właściwościach fizycznych (gęstość, szybkość dyfuzji, temperatura topnienia i wrzenia).",
          "<strong>Średnia masa atomowa</strong> pierwiastka występującego jako mieszanina trwałych izotopów o masach $m_i$ i udziałach procentowych (liczbowych/molowych) $p_i$ wynosi $\\overline{m} = \\frac{\\sum p_i m_i}{100\\%}$. W klasycznych zadaniach odwrotnych, znając średnią masę atomową z układu okresowego (np. $69{,}72\\text{ u}$ dla galu) oraz masy dwóch izotopów ($m_1$ i $m_2$), rozwiązujesz równanie $m_1 x + m_2(1 - x) = \\overline{m}$, uzyskując ułamek atomowy $x$ pierwszego izotopu.",
          "$$[Bilans przemian jądrowych i czas półtrwania | Klucz CKE]\\ce{^{A}_{Z}X -> ^{A-4}_{Z-2}Y + ^{4}_{2}He}\\;(\\alpha), \\qquad \\ce{^{A}_{Z}X + ^{0}_{-1}e -> ^{A}_{Z-1}Y}\\;(\\text{wychwyt K}), \\qquad m(t) = m_0 \\cdot \\left(\\frac{1}{2}\\right)^{t / t_{1/2}}$$",
          "W równaniach <strong>przemian jądrowych</strong> obowiązują dwie bezwzględne zasady zachowania: suma liczb masowych $A$ oraz suma liczb atomowych (ładunków) $Z$ po obu stronach strzałki muszą być równe. Rozpad $\\alpha$ (emisja jądra helu $^4_2\\text{He}$) obniża $A$ o 4 i $Z$ o 2; rozpad $\\beta^-$ (emisja elektronu $^0_{-1}e$) zachowuje $A$ i podnosi $Z$ o 1; rozpad $\\beta^+$ (emisja pozytonu $^0_{+1}e$) oraz <strong>wychwyt elektronu K</strong> (elektron $^0_{-1}e$ stoi po stronie substratów, przed strzałką!) zachowują $A$ i obniżają $Z$ o 1.",
          "W obliczeniach <strong>czasu półtrwania ($t_{1/2}$)</strong> wzór $m_{\\text{poz}}(t) = m_0 \\cdot \\left(\\frac{1}{2}\\right)^{t / t_{1/2}}$ (analogicznie dla liczby jąder $N(t)$ lub aktywności promieniotwórczej) wyznacza zawsze tę część próbki, która <strong>pozostała niezmieniona</strong> po czasie $t$. Masa lub odsetek izotopu, który <strong>uległ rozpadowi</strong>, wynosi $\\Delta m = m_0 - m_{\\text{poz}} = m_0 \\cdot \\left(1 - \\left(\\frac{1}{2}\\right)^{k}\\right)$, gdzie $k = \\frac{t}{t_{1/2}}$ oznacza liczbę okresów półtrwania.",
        ],
        workedExamples: [
          {
            title:
              "Średnia masa atomowa (obliczenie odwrotne) i równanie wychwytu elektronu K",
            taskPrompt:
              "Naturalny miedź składa się z dwóch trwałych izotopów: $^{63}\\text{Cu}$ ($62{,}93\\text{ u}$) oraz $^{65}\\text{Cu}$ ($64{,}93\\text{ u}$), a jej średnia masa atomowa wynosi $63{,}55\\text{ u}$. Oblicz udział procentowy izotopu $^{63}\\text{Cu}$ w przyrodzie oraz zapisz równanie przemiany promieniotwórczej jądra $^{40}_{19}\\text{K}$ zachodzącej przez wychwyt elektronu K.",
            givenAndEquation:
              "Dane: $m_1 = 62{,}93\\text{ u}$, $m_2 = 64{,}93\\text{ u}$, $\\overline{m} = 63{,}55\\text{ u}$. Równanie średniej ważonej: $m_1 x + m_2(1 - x) = \\overline{m}$.",
            steps: [
              "1. Podstawiamy masy do równania na udział atomowy $x$ izotopu $^{63}\\text{Cu}$: $62{,}93\\,x + 64{,}93\\,(1 - x) = 63{,}55$.",
              "2. Przekształcamy równanie: $64{,}93 - 2{,}000\\,x = 63{,}55 \\implies 2{,}000\\,x = 1{,}380 \\implies x = 0{,}6900$ ($69{,}0\\%$).",
              "3. W wychwycie elektronu K jądro $^{40}_{19}\\text{K}$ pochłania elektron z powłoki K ($^0_{-1}e$ po stronie substratów), więc liczba masowa pozostaje $A = 40$, a liczba atomowa maleje do $Z = 19 + (-1) = 18$ (argon).",
              "4. Zapisujemy pełne zbilansowane równanie: $\\ce{^{40}_{19}K + ^{0}_{-1}e -> ^{40}_{18}Ar}$ (z dopuszczalnym neutrinem elektronowym $\\nu_e$).",
            ],
            finalAnswer:
              "Udział izotopu $^{63}\\text{Cu}$ wynosi $69{,}0\\%$ (a $^{65}\\text{Cu}$ stanowi $31{,}0\\%$); równanie wychwytu K: $\\ce{^{40}_{19}K + ^{0}_{-1}e -> ^{40}_{18}Ar}$.",
          },
          {
            title:
              "Czas półtrwania (t₁/₂): rozróżnienie masy pozostałej od masy rozpadłej",
            taskPrompt:
              "Okres półtrwania izotopu jodu $^{131}\\text{I}$ wynosi $t_{1/2} = 8{,}0\\text{ dni}$. W próbce znajdowało się początkowo $64{,}0\\text{ mg}$ tego izotopu. Po ilu dniach w próbce ulegnie rozpadowi $56{,}0\\text{ mg}$ izotopu $^{131}\\text{I}$?",
            givenAndEquation:
              "Dane: $m_0 = 64{,}0\\text{ mg}$, $\\Delta m_{\\text{rozp}} = 56{,}0\\text{ mg}$, $t_{1/2} = 8{,}0\\text{ dni}$. Wzór: $m_{\\text{poz}} = m_0 \\cdot \\left(\\frac{1}{2}\\right)^k$.",
            steps: [
              "1. Wyznaczamy masę izotopu, która POZOSTAŁA niezmieniona w próbce: $m_{\\text{poz}} = m_0 - \\Delta m_{\\text{rozp}} = 64{,}0 - 56{,}0 = 8{,}00\\text{ mg}$.",
              "2. Podstawiamy do prawa rozpadu: $8{,}00 = 64{,}0 \\cdot \\left(\\frac{1}{2}\\right)^k \\implies \\left(\\frac{1}{2}\\right)^k = \\frac{8{,}00}{64{,}0} = \\frac{1}{8} = \\left(\\frac{1}{2}\\right)^3$.",
              "3. Odczytujemy liczbę okresów półtrwania $k = 3$ i wyliczamy całkowity czas rozpadu: $t = k \\cdot t_{1/2} = 3 \\cdot 8{,}0 = 24{,}0\\text{ dni}$.",
            ],
            finalAnswer:
              "$56{,}0\\text{ mg}$ izotopu $^{131}\\text{I}$ ulegnie rozpadowi po czasie $t = 24\\text{ dni}$ (pozostanie wtedy $8{,}0\\text{ mg}$).",
          },
        ],
        comparisonMatrix: {
          title: "Porównanie przemian promieniotwórczych i ich bilansu (A, Z)",
          headers: [
            "Rodzaj przemiany",
            "Cząstka i strona równania",
            "Zmiana liczby A i Z",
            "Położenie produktu względem substratu",
          ],
          rows: [
            [
              "Rozpad $\\alpha$",
              "Jądro $^4_2\\text{He}$ po prawej stronie (produkt)",
              "$\\Delta A = -4$, $\\Delta Z = -2$",
              "Przesunięcie o 2 miejsca w lewo w układzie okresowym.",
            ],
            [
              "Rozpad $\\beta^-$",
              "Elektron $^0_{-1}e$ po prawej stronie (produkt)",
              "$\\Delta A = 0$, $\\Delta Z = +1$",
              "Przesunięcie o 1 miejsce w prawo w układzie okresowym.",
            ],
            [
              "Rozpad $\\beta^+$",
              "Pozyton $^0_{+1}e$ po prawej stronie (produkt)",
              "$\\Delta A = 0$, $\\Delta Z = -1$",
              "Przesunięcie o 1 miejsce w lewo w układzie okresowym.",
            ],
            [
              "Wychwyt elektronu K",
              "Elektron $^0_{-1}e$ po lewej stronie (substrat)",
              "$\\Delta A = 0$, $\\Delta Z = -1$",
              "Przesunięcie o 1 miejsce w lewo (identyczny nuklid jak po $\\beta^+$).",
            ],
          ],
          caption:
            "Bilans nukleonów i ładunku w czterech typach przemian jądrowych wymaganych przez podstawę programową CKE.",
        },
        methodologyBox: {
          title:
            "Metodologia doświadczalna CKE: radiometryczne wyznaczanie okresu półtrwania próbki",
          scenario:
            "W dwóch odizolowanych pomiarach licznikiem Geigera-Müllera w stałej geometrii pomiarowej badano szybkość zliczeń na minutę: na stanowisku 1 umieszczono próbkę krótkożyciowego izotopu promieniotwórczego ($t_{1/2} = 10\\text{ min}$) i rejestrowano impulsy co $10\\text{ min}$ przez $30\\text{ min}$, natomiast na stanowisku 2 prowadzono identyczny pomiar bez źródła promieniotwórczego.",
          researchProblem:
            "Czy aktywność promieniotwórcza próbki (po korekcie o promieniowanie tła) maleje wykładniczo o połowę w stałych odstępach czasu?",
          hypothesis:
            "Skorygowana o tło aktywność próbki promieniotwórczej maleje dwukrotnie po każdym kolejnym okresie półtrwania równoważnym 10 minutom, niezależnie od początkowej masy izotopu.",
          independentVariable:
            "Czas trwania rozpadu promieniotwórczego ($0, 10, 20, 30\\text{ min}$) oraz obecność próbki na stanowisku pomiarowym.",
          dependentVariable:
            "Liczba zliczeń promieniowania jonizującego na minutę rejestrowana przez licznik Geigera-Müllera.",
          controlSetup:
            "Stanowisko 2 bez próbki radionuklidu wyznacza poziom promieniowania tła naturalnego, który odejmuje się od każdego odczytu stanowiska 1.",
          expectedConclusion:
            "Obserwacje: odczyty po odjęciu tła zmniejszają się w stosunku $1 : 1/2 : 1/4 : 1/8$ co $10\\text{ min}$, podczas gdy na stanowisku 2 utrzymuje się stały niski poziom tła. Wniosek: rozpad promieniotwórczy ma stały okres półtrwania charakterystyczny dla danego radionuklidu.",
        },
        keyTakeaways: [
          "Wychwyt K ma elektron $^0_{-1}e$ po stronie substratów (przed strzałką), obniża $Z$ o 1 i zachowuje $A$; rozpad $\\beta^-$ ma $^0_{-1}e$ po stronie produktów i podnosi $Z$ o 1.",
          "Izotopy mają identyczną liczbę $Z$ i elektronów walencyjnych (takie same właściwości chemiczne), ale różnią się liczbą neutronów $N$ i masą (różne właściwości fizyczne).",
          "W jonie o ładunku $q$ liczba elektronów wynosi $Z - q$, więc kation $\\ce{^{56}_{26}Fe^3+}$ ma 26 protonów, 30 neutronów i 23 elektrony.",
          "Wzór $m = m_0 \\cdot (1/2)^k$ wyznacza masę izotopu, która POZOSTAŁA w próbce — aby podać masę ROZPADŁĄ, odejmij ją od $m_0$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Wychwyt K dla izotopu berylu-7 zapisujemy jako: ⁷₄Be → ⁷₃Li + ⁰₋₁e.",
            correctAnswer:
              "W wychwycie K jądro pochłania elektron z powłoki K, więc elektron zapisujemy <strong>po stronie substratów</strong>: <strong>$^7_4\\text{Be} + ^0_{-1}e \\to ^7_3\\text{Li}$</strong> (z emisją neutrina).",
            examinerReason:
              "Umieszczenie elektronu po prawej stronie łamie bilans liczby atomowej ($4 \\ne 3 + (-1)$) i myli wychwyt K z rozpadem $\\beta^-$.",
          },
          {
            wrongAnswer:
              "Po upływie 3 okresów półtrwania z 16 g radionuklidu rozpadły się 2 g substancji.",
            correctAnswer:
              "Po 3 okresach półtrwania <strong>POZOSTAŁO $16 \\cdot (1/2)^3 = 2\\text{ g}$</strong> radionuklidu, natomiast <strong>ROZPADŁO SIĘ $16 - 2 = 14\\text{ g}$</strong>.",
            examinerReason:
              "Wzór $m = m_0 \\cdot (1/2)^k$ wyznacza masę niezmienionego izotopu pozostałą w próbce, a nie ubytek masy.",
          },
          {
            wrongAnswer:
              "Izotopy $^{35}\\text{Cl}$ i $^{37}\\text{Cl}$ mają różne właściwości chemiczne, ponieważ różnią się liczbą masową i liczbą neutronów.",
            correctAnswer:
              "O właściwościach chemicznych decyduje <strong>liczba elektronów walencyjnych</strong> zależna od $Z$, dlatego izotopy wchodzą w <strong>te same reakcje chemiczne</strong> (różnią się masą i gęstością).",
            examinerReason:
              "Przypisywanie różnic chemicznych różnej liczbie neutronów to częsty błąd w pytaniach otwartych typu Wyjaśnij/Oceń.",
          },
          {
            wrongAnswer:
              "W równaniu przemiany jądrowej wystarczy uzgodnić liczbę masową $A$, a symbol pierwiastka dobrać według tej samej grupy.",
            correctAnswer:
              "Należy bezwzględnie uzgodnić <strong>zarówno sumę $A$, jak i sumę $Z$</strong> po obu stronach, ponieważ to wyłącznie liczba protonów $Z$ wyznacza symbol pierwiastka.",
            examinerReason:
              "Niezgodność liczby atomowej $Z$ lub błędna identyfikacja pierwiastka z nowej wartości $Z$ skutkuje 0 pkt za równanie.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m2-l1-tf-1",
            type: "tf",
            statement:
              "W wyniku jednej przemiany α oraz dwóch następujących po niej przemian β⁻ powstaje izotop tego samego pierwiastka, od którego rozpoczął się szereg rozpadu.",
            isTrue: true,
            explanation:
              "Prawda — przemiana α zmniejsza Z o 2 (i A o 4), a dwie przemiany β⁻ zwiększają Z o 2 × 1 = 2. Łączna zmiana liczby atomowej wynosi −2 + 2 = 0, więc powstaje izotop wyjściowego pierwiastka o liczbie masowej mniejszej o 4.",
          },
          {
            id: "chem-m2-l1-tf-2",
            type: "tf",
            statement:
              "Kation chromu(III) ⁵²₂₄Cr³⁺ zawiera w jądrze 24 protony i 28 neutronów, a w chmurze elektronowej znajduje się 27 elektronów.",
            isTrue: false,
            explanation:
              "Fałsz — liczba protonów wynosi Z = 24, liczba neutronów N = 52 − 24 = 28, natomiast kation Cr³⁺ utracił 3 elektrony, więc ma 24 − 3 = 21 elektronów (nie 27).",
          },
          {
            id: "chem-m2-l1-mcq-1",
            type: "mcq",
            question:
              "Pierwiastek gal składa się z dwóch trwałych izotopów: ⁶⁹Ga (masa 68,93 u) oraz ⁷¹Ga (masa 70,92 u). Średnia masa atomowa galu wynosi 69,72 u. Jaki jest przybliżony udział procentowy izotopu ⁶⁹Ga?",
            options: ["39,8%", "50,0%", "60,3%", "72,5%"],
            correctIndex: 2,
            explanation:
              "Z równania 68,93x + 70,92(1 − x) = 69,72 otrzymujemy 1,99x = 1,20, czyli x ≈ 0,603 (60,3% dla izotopu ⁶⁹Ga).",
          },
          {
            id: "chem-m2-l1-open-1",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Nuklid fosforu-30 (Z = 15) ulega rozpadowi β⁺ do krzemu-30 (1 pkt), a próbka zawierająca 24 mg innego izotopu o okresie półtrwania 8 dni ulega rozpadowi przez 24 dni (1 pkt). Zapisz równanie przemiany jądrowej fosforu-30 oraz oblicz masę izotopu, która uległa rozpadowi po 24 dniach.",
            modelAnswer:
              "<strong>Równanie przemiany β⁺</strong>: ³⁰₁₅P → ³⁰₁₄Si + ⁰₊₁e (dopuszczalne dopisanie neutrina elektronowego ν_e). Liczba okresów półtrwania: k = 24 / 8 = 3. Pozostała masa izotopu: m_poz = 24 · (1/2)³ = 3 mg. <strong>Masa izotopu, która uległa rozpadowi</strong>: 24 − 3 = 21 mg.",
            rubricChecklist: [
              "zapisano poprawne równanie rozpadu β⁺ z cząstką ⁰₊₁e (pozytonem) po prawej stronie oraz zgodnym bilansem A = 30 i Z = 15",
              "wyznaczono liczbę okresów półtrwania k = 3 oraz pozostałą masę 3 mg",
              "obliczono masę izotopu, która uległa rozpadowi (21 mg)",
            ],
          },
          {
            id: "chem-m2-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–1 pkt",
            prompt:
              "Izotop manganu-54 (Z = 25) ulega samorzutnie przemianie jądrowej typu wychwytu elektronu K. Zapisz równanie tej przemiany jądrowej, podając pełne liczby masowe i atomowe wszystkich drobin.",
            modelAnswer:
              "<strong>Wychwyt K</strong> oznacza pochłonięcie elektronu przez jądro po stronie substratów: ⁵⁴₂₅Mn + ⁰₋₁e → ⁵⁴₂₄Cr (opcjonalnie z neutrinem elektronowym ν_e).",
            rubricChecklist: [
              "umieszczono elektron ⁰₋₁e po stronie substratów (przed strzałką)",
              "zachowano liczbę masową A = 54 i obniżono liczbę atomową Z = 25 do 24",
              "poprawnie zidentyfikowano powstały pierwiastek jako chrom (Cr)",
            ],
          },
          {
            id: "chem-m2-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Chlor występuje w przyrodzie jako mieszanina izotopów ³⁵Cl (34,97 u) i ³⁷Cl (36,97 u) w stosunku molowym około 3 : 1 (75,8% do 24,2%). Oblicz średnią masę atomową chloru z dokładnością do dwóch miejsc po przecinku oraz podaj liczbę neutronów i elektronów w anionie ³⁷₁₇Cl⁻.",
            modelAnswer:
              "<strong>Średnia masa atomowa</strong>: m_śr = 0,758 × 34,97 + 0,242 × 36,97 = 26,507 + 8,947 = 35,454 u ≈ 35,45 u. W anionie ³⁷₁₇Cl⁻ liczba neutronów wynosi N = 37 − 17 = 20, a liczba elektronów wynosi 17 + 1 = 18.",
            rubricChecklist: [
              "poprawnie obliczono średnią masę atomową chloru (35,45 u)",
              "wyznaczono liczbę neutronów w izotopie ³⁷Cl równą 20",
              "wyznaczono liczbę elektronów w anionie Cl⁻ równą 18",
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
        estimatedMinutes: 20,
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
          "Stan każdego pojedynczego elektronu w atomie opisuje jednoznaczna czwórka <strong>liczb kwantowych $(n, l, m, m_s)$</strong>. <strong>Główna liczba kwantowa $n \\in \\{1, 2, 3, \\dots\\}$</strong> określa numer powłoki (K, L, M, N…) i podstawowy poziom energetyczny oraz rozmiar orbitalu; <strong>poboczna (orbitalna) $l \\in \\{0, 1, \\dots, n - 1\\}$</strong> definiuje podpowłokę, jej symetrię i kształt orbitalu: $l = 0 \\to s$ (kulisty), $l = 1 \\to p$ (hantlowy/podwójnie gruszkowy), $l = 2 \\to d$, $l = 3 \\to f$. Ponieważ zawsze $l \\le n - 1$, nie istnieją podpowłoki $1p$, $2d$ ani $3f$.",
          "<strong>Magnetyczna liczba kwantowa $m \\in \\{-l, \\dots, 0, \\dots, +l\\}$</strong> wskazuje orientację przestrzenną orbitalu (np. $p_x, p_y, p_z$). Liczba orbitali na danej podpowłoce wynosi $2l + 1$ ($1$ orbital $s$, $3$ orbitale $p$, $5$ orbitali $d$, $7$ orbitali $f$), całkowita liczba orbitali na powłoce $n$ to $n^2$, a liczba <strong>płaszczyzn węzłowych (kątowych)</strong> orbitalu jest równa wartości $l$ (orbital $s$ ma $0$ płaszczyzn węzłowych, każdy orbital $p$ ma $1$ płaszczyznę węzłową przechodzącą przez jądro, a orbitale $d$ mają po $2$ powierzchnie węzłowe). <strong>Spinowa liczba kwantowa $m_s$</strong> przyjmuje tylko dwie wartości ($+\\frac{1}{2}$ lub $-\\frac{1}{2}$).",
          "$$[Dozwolone zestawy liczb kwantowych, pojemność i węzły | Klucz CKE]0 \\le l \\le n - 1, \\qquad -l \\le m \\le +l, \\qquad m_s = \\pm\\frac{1}{2}, \\qquad N_{\\text{orb}}(n) = n^2, \\qquad N_{e^-}(n) = 2n^2$$",
          "Rozmieszczeniem elektronów rządzą trzy fundamentalne reguły: (1) <strong>zakaz Pauliego</strong> stwierdza, że w jednym atomie nie istnieją dwa elektrony o identycznych czterech liczbach kwantowych — w jednej klatce orbitalowej mogą przebywać co najwyżej dwa elektrony i muszą mieć przeciwne spiny ($\\uparrow\\downarrow$); (2) <strong>zasada rozbudowy (Aufbau) i reguła $(n + l)$ (Madelunga)</strong> nakazują zapełniać podpowłoki w kolejności rosnącej sumy $(n + l)$, a przy równej sumie pierwszeństwo ma podpowłoka o mniejszym $n$ (dlatego $4s$ o $n+l=4$ zapełnia się przed $3d$ o $n+l=5$); (3) <strong>reguła Hunda</strong> w stanie podstawowym wymaga maksymalnej liczby elektronów niesparowanych o równoległych spinach na orbitalach zdegenerowanych jednej podpowłoki.",
          "$$[Kolejność energetyczna podpowłok i kwalifikacja zapisu klatkowego | CKE]1s \\lt 2s \\lt 2p \\lt 3s \\lt 3p \\lt 4s\\,(4+0=4) \\lt 3d\\,(3+2=5) \\lt 4p\\,(4+1=5) \\lt 5s\\,(5+0=5) \\lt 4d\\,(4+2=6)$$",
        ],
        workedExamples: [
          {
            title:
              "Zliczanie elektronów opisanych zadanymi wartościami liczb kwantowych (n, l, m, ms)",
            taskPrompt:
              "Dla atomu siarki ($_{16}\\text{S}$) w stanie podstawowym podaj całkowitą liczbę elektronów o magnetycznej liczbie kwantowej $m = 0$ oraz maksymalną możliwą liczbę elektronów mogących posiadać jednocześnie spin $m_s = +\\frac{1}{2}$.",
            givenAndEquation:
              "Konfiguracja atomu siarki ($Z = 16$): $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^4$ (na podpowłoce $3p$: jedna para elektronowa + dwa niesparowane elektrony).",
            steps: [
              "1. Zliczamy elektrony o $m = 0$ na każdej obsadzonej podpowłoce: $1s^2$ ma $2$ (jedyny orbital ma $m=0$), $2s^2$ ma $2$, $2p^6$ ma $2$ (jeden z trzech orbitali $p$ ma $m=0$), $3s^2$ ma $2$.",
              "2. Na podpowłoce $3p^4$ mamy 3 orbitale ($m = -1, 0, +1$), obsadzone np. tak: $m=-1$ ma $2\\,e^-$, $m=0$ ma $1\\,e^-$, $m=+1$ ma $1\\,e^-$ (albo $2\\,e^-$ znajduje się na orbitalu $m=0$). Zatem na $3p^4$ jest $1$ lub $2$ elektrony o $m = 0$ (zależy od przypisania pary; w CKE w pytaniu jednoznacznym podpowłoka jest równomiernie zapełniona jak $p^3$ lub zamknięta jak $p^6$). Tutaj łącznie: $2 + 2 + 2 + 2 + (1\\text{ lub }2) = 9\\text{ lub }10$. Dla $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^3$ (fosfor) byłoby jednoznacznie $2+2+2+2+1 = 9$.",
              "3. Obliczamy maksymalną liczbę elektronów o zgodnym spinie $m_s = +\\frac{1}{2}$ w atomie siarki: z 7 całkowicie zapełnionych orbitali ($1s, 2s, 2p_x, 2p_y, 2p_z, 3s$ i jednego $3p$) po dokładnie $1$ elektronie ma $m_s = +\\frac{1}{2}$ (razem $7$), a oba niesparowane elektrony $3p$ mają równoległe spiny zgodnie z regułą Hunda (dodatkowe $2$).",
              "4. Sumujemy maksymalną liczbę elektronów o spinie $+\\frac{1}{2}$: $7 + 2 = 9$ elektronów (pozostałe $7$ ma $m_s = -\\frac{1}{2}$).",
            ],
            finalAnswer:
              "W atomie siarki w stanie podstawowym jest $9$ (lub $10$ przy sparowaniu na $m=0$) elektronów o $m=0$, oraz maksymalnie $9$ elektronów o spinie $m_s = +\\frac{1}{2}$ (a na podpowłoce $l=1$ łącznie $10$ elektronów).",
          },
          {
            title:
              "Rozróżnianie stanu podstawowego, stanu wzbudzonego oraz zapisu niemożliwego",
            taskPrompt:
              "Oceń poniższe zapisy klatkowe konfiguracji walencyjnej atomu azotu ($2s\\;2p$, 5 elektronów walencyjnych): (I) $2s\\,[\\uparrow\\downarrow],\\;2p\\,[\\uparrow][\\uparrow][\\uparrow]$; (II) $2s\\,[\\uparrow\\downarrow],\\;2p\\,[\\uparrow\\downarrow][\\uparrow][\\;]$; (III) $2s\\,[\\uparrow\\uparrow],\\;2p\\,[\\uparrow][\\uparrow][\\uparrow]$; (IV) $2s\\,[\\uparrow],\\;2p\\,[\\uparrow\\downarrow][\\uparrow][\\uparrow]$.",
            givenAndEquation:
              "Kryteria: stan podstawowy = spełnia Pauliego, Aufbau i Hunda; stan wzbudzony = spełnia Pauliego, łamie Aufbau lub Hunda; stan niemożliwy = łamie zakaz Pauliego.",
            steps: [
              "1. Zapis (I): na $2s$ para o przeciwnych spinach, na trzech orbitalach $2p$ trzy niesparowane elektrony o równoległych spinach — spełnione wszystkie trzy reguły → stan podstawowy.",
              "2. Zapis (II): zakaz Pauliego zachowany, lecz dwa elektrony $2p$ sparowano przed obsadzeniem trzeciego orbitalu (złamana reguła Hunda) → stan wzbudzony.",
              "3. Zapis (III): na orbitalu $2s$ umieszczono dwa elektrony o zgodnych spinach ($\\uparrow\\uparrow$), co narusza zakaz Pauliego → zapis niemożliwy w naturze.",
              "4. Zapis (IV): przeniesiono jeden elektron z niższej podpowłoki $2s$ na $2p$ przy zachowaniu przeciwnych spinów w parach (złamana zasada Aufbau) → stan wzbudzony.",
            ],
            finalAnswer:
              "(I) stan podstawowy; (II) i (IV) dopuszczalne stany wzbudzone; (III) konfiguracja niemożliwa (łamie zakaz Pauliego).",
          },
        ],
        comparisonMatrix: {
          title:
            "Zestawienie podpowłok, liczb kwantowych oraz klasyfikacja stanów atomu",
          headers: [
            "Podpowłoka / Stan",
            "Liczba l i wartości m",
            "Liczba orbitali / płaszczyzn węzłowych",
            "Pojemność / Skutek złamania reguły",
          ],
          rows: [
            [
              "Podpowłoka $s$",
              "$l = 0$; $m \\in \\{0\\}$",
              "$1$ orbital; $0$ płaszczyzn węzłowych (symetria kulista)",
              "Maksymalnie $2$ elektrony; występuje od $n = 1$.",
            ],
            [
              "Podpowłoka $p$",
              "$l = 1$; $m \\in \\{-1, 0, +1\\}$",
              "$3$ orbitale; $1$ płaszczyzna węzłowa (kształt hantlowy)",
              "Maksymalnie $6$ elektronów; występuje od $n = 2$.",
            ],
            [
              "Podpowłoka $d$",
              "$l = 2$; $m \\in \\{-2, -1, 0, +1, +2\\}$",
              "$5$ orbitali; $2$ płaszczyzny węzłowe",
              "Maksymalnie $10$ elektronów; występuje od $n = 3$.",
            ],
            [
              "Stan wzbudzony vs Zapis niemożliwy",
              "Różne przypisanie do orbitali lub podpowłok",
              "Złamanie reguły Hunda/Aufbau = stan wzbudzony",
              "Złamanie zakazu Pauliego ($\\uparrow\\uparrow$ w klatce) lub $l \\ge n$ = stan niemożliwy.",
            ],
          ],
          caption:
            "Parametry orbitalowe podpowłok oraz kryteria oceny diagramów klatkowych na maturze CKE.",
        },
        methodologyBox: {
          title:
            "Metodologia doświadczalna CKE: próba płomieniowa jako dowód stanów wzbudzonych atomów",
          scenario:
            "Wyżarzony drucik platynowy zanurzono w nasyconym roztworze chlorku litu (próba 1) i wprowadzono do nieświecącej strefy płomienia palnika gazowego. W próbie 2 wyżarzony drucik zwilżono wyłącznie stężonym kwasem solnym i czystą wodą destylowaną bez soli metalu, po czym ponownie umieszczono w płomieniu.",
          researchProblem:
            "Czy wzbudzenie elektronów walencyjnych atomów litu w wysokiej temperaturze płomienia prowadzi do emisji promieniowania o charakterystycznej barwie?",
          hypothesis:
            "Jony i atomy litu ulegają w płomieniu wzbudzeniu na wyższe poziomy energetyczne, a podczas powrotu elektronów do stanu podstawowego emitują światło o charakterystycznej barwie karminowoczerwonej.",
          independentVariable:
            "Obecność soli litu na druciku platynowym (próba 1) wobec czystego roztworu kwasu i wody na druciku kontrolnym (próba 2).",
          dependentVariable:
            "Barwa płomienia palnika gazowego w strefie kontaktu z wprowadzaną próbką.",
          controlSetup:
            "Próba 2 z czystym wyżarzonym drucikiem platynowym zwilżonym wodą i kwasem solnym potwierdza, że samo szkło, drut czy kwas nie barwią płomienia na karminowo.",
          expectedConclusion:
            "Obserwacje: w próbie 1 płomień zabarwia się intensywnie na kolor karminowoczerwony; w próbie 2 płomień pozostaje blado-niebieski. Wniosek: różnice energii między poziomami kwantowymi są skwantowane i charakterystyczne dla pierwiastka, a powrót ze stanu wzbudzonego emituje określoną długość fali.",
        },
        keyTakeaways: [
          "Dla danej podpowłoki $l$ liczba orbitali wynosi $2l + 1$, liczba płaszczyzn węzłowych jest równa $l$, a maksymalna liczba elektronów to $2(2l + 1)$.",
          "Liczba kwantowa $l$ musi być zawsze ostro mniejsza od $n$ ($0 \\le l \\le n - 1$), więc nie istnieją podpowłoki $1p$, $2d$ ani $3f$.",
          "Kolejność zapełniania wynika z reguły $(n + l)$ — przy tej samej sumie najpierw zapełnia się podpowłoka o mniejszym $n$ ($4s$ przed $3d$, a $3p$ przed $4s$).",
          "Złamanie zakazu Pauliego (dwa zgodne spiny w jednej klatce) jest niemożliwe, natomiast złamanie reguły Hunda lub Aufbau daje dopuszczalny stan wzbudzony.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Dla elektronu z podpowłoki 3d zestaw liczb kwantowych może wynosić n = 3, l = 3, m = −1, ms = +1/2.",
            correctAnswer:
              "Podpowłoka $d$ ma <strong>$l = 2$</strong> (ponieważ dla $n = 3$ dopuszczalne jest tylko $l \\in \\{0, 1, 2\\}$), więc poprawny zestaw to np. <strong>$n = 3, l = 2, m = -1, m_s = +\\frac{1}{2}$</strong>.",
            examinerReason:
              "Mylenie wartości pobocznej liczby kwantowej $l$ z numerem powłoki $n$ lub pominięcie faktu, że $s=0, p=1, d=2, f=3$.",
          },
          {
            wrongAnswer:
              "Zapis klatkowy podpowłoki 2p z dwoma elektronami w jednej klatce (↑↓, pusta, pusta) jest konfiguracją wykluczoną przez zakaz Pauliego.",
            correctAnswer:
              "Ten zapis nie łamie zakazu Pauliego (elektrony mają przeciwne spiny), lecz narusza regułę Hunda — opisuje więc możliwy <strong>stan wzbudzony</strong> atomu węgla, a nie konfigurację niemożliwą.",
            examinerReason:
              "CKE bardzo często sprawdza rozróżnienie między zapisem niemożliwym (złamanie zakazu Pauliego: dwa spiny ↑↑ w jednej klatce) a dopuszczalnym stanem wzbudzonym.",
          },
          {
            wrongAnswer:
              "Podpowłoka $3d$ ma wyższą sumę $(n+l)$ od $4s$, ponieważ znajduje się na powłoce $n=3$, więc ma też niższą energię w neutralnym atomie potasu.",
            correctAnswer:
              "Dla $4s$ suma $n+l = 4+0 = 4$, a dla $3d$ suma $n+l = 3+2 = 5$, więc <strong>niższą energię w atomach potasu i wapnia ma $4s$</strong> i zapełnia się jako pierwsza.",
            examinerReason:
              "Błędne stosowanie reguły Madelunga prowadzi do umieszczania 19. elektronu potasu na podpowłoce $3d$ zamiast $4s$.",
          },
          {
            wrongAnswer:
              "Na powłoce $n = 3$ może zmieścić się maksymalnie 8 elektronów, bo tyle wynosi oktet.",
            correctAnswer:
              "Oktet dotyczy zewnętrznej powłoki walencyjnej z podpowłokami $s$ i $p$, natomiast maksymalna pojemność całej 3. powłoki ($3s, 3p, 3d$) wynosi <strong>$2n^2 = 2 \\cdot 3^2 = 18$ elektronów</strong>.",
            examinerReason:
              "Mylenie reguły oktetu elektronów walencyjnych z całkowitą pojemnością powłoki M.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m2-l2-tf-1",
            type: "tf",
            statement:
              "W atomie fosforu (Z = 15) w stanie podstawowym liczba elektronów walencyjnych opisanych magnetyczną liczbą kwantową m = 0 wynosi dokładnie 3.",
            isTrue: true,
            explanation:
              "Prawda — konfiguracja walencyjna fosforu to 3s² 3p³. Na podpowłoce 3s (l = 0) oba elektrony mają m = 0 (2 elektrony), a na podpowłoce 3p (l = 1) trzy niesparowane elektrony zajmują po jednym orbitalu (m = −1, 0, +1), więc dokładnie 1 elektron ma m = 0. Łącznie daje to 2 + 1 = 3 elektrony walencyjne o m = 0.",
          },
          {
            id: "chem-m2-l2-tf-2",
            type: "tf",
            statement:
              "Wszystkie trzy orbitale podpowłoki 2p mają po dwie płaszczyzny węzłowe przechodzące przez jądro atomowe oraz identyczną energię w izolowanym atomie.",
            isTrue: false,
            explanation:
              "Fałsz — orbitale podpowłoki p są zdegenerowane (mają tę samą energię w izolowanym atomie), ale liczba płaszczyzn węzłowych jest równa wartości pobocznej liczby kwantowej l = 1 (każdy orbital p ma dokładnie jedną płaszczyznę węzłową).",
          },
          {
            id: "chem-m2-l2-mcq-1",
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
            id: "chem-m2-l2-open-1",
            type: "open-rubric",
            operationalVerb: "Podaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "W atomie pewnego pierwiastka w stanie podstawowym elektrony zajmują łącznie 3 powłoki, a na podpowłoce o najwyższej energii (3p) znajdują się dokładnie 3 niesparowane elektrony. Podaj symbol tego pierwiastka (1 pkt) oraz wypisz wszystkie dozwolone wartości liczb kwantowych n, l i m dla elektronów niesparowanych tej podpowłoki (1 pkt).",
            modelAnswer:
              "<strong>Pierwiastek to fosfor (P, Z = 15)</strong> o konfiguracji [Ne] 3s² 3p³. Dla elektronów niesparowanych na podpowłoce 3p: <strong>n = 3, l = 1, a m przyjmuje wartości −1, 0, +1</strong> (po jednym elektronie na każdym orbitalu zgodnie z regułą Hunda).",
            rubricChecklist: [
              "zidentyfikowano fosfor (P) na podstawie konfiguracji walencyjnej 3s² 3p³",
              "podano poprawne wartości głównej i pobocznej liczby kwantowej: n = 3 oraz l = 1",
              "wskazano komplet trzech wartości magnetycznej liczby kwantowej: m ∈ {−1, 0, +1}",
            ],
          },
          {
            id: "chem-m2-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Odwołując się do reguły (n + l), wyjaśnij, dlaczego w atomie potasu (Z = 19) w stanie podstawowym 19. elektron trafia na podpowłokę 4s, a nie 3d.",
            modelAnswer:
              "<strong>Według reguły Madelunga podpowłoki zapełniają się w kolejności rosnącej sumy (n + l)</strong>. Dla podpowłoki 4s suma ta wynosi 4 + 0 = 4, natomiast dla podpowłoki 3d wynosi 3 + 2 = 5. Ponieważ 4 < 5, podpowłoka 4s ma niższą energię w neutralnym atomie potasu i ulega zapełnieniu przed 3d.",
            rubricChecklist: [
              "obliczono poprawną wartość (n + l) = 4 dla podpowłoki 4s",
              "obliczono poprawną wartość (n + l) = 5 dla podpowłoki 3d",
              "powiązano mniejszą wartość (n + l) z niższą energią i wcześniejszym obsadzeniem 4s",
            ],
          },
          {
            id: "chem-m2-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Oceń i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Atom tlenu (Z = 8) opisano diagramem klatkowym walencyjnym: 2s [↑↓], 2p [↑↓][↑↓][ ]. Rozstrzygnij, czy ten zapis przedstawia stan podstawowy, stan wzbudzony czy konfigurację niemożliwą, i uzasadnij swój wybór.",
            modelAnswer:
              "Zapis przedstawia <strong>stan wzbudzony atomu tlenu</strong>. Każdy z obsadzonych orbitali zawiera najwyżej 2 elektrony o przeciwnych spinach, więc <strong>zakaz Pauliego nie został złamany</strong> (konfiguracja jest fizycznie możliwa). Została natomiast naruszona reguła Hunda, ponieważ na podpowłoce 2p sparowano cztery elektrony na dwóch orbitalach zamiast pozostawić dwa niesparowane elektrony na osobnych orbitalach.",
            rubricChecklist: [
              "jednoznacznie zakwalifikowano zapis jako stan wzbudzony",
              "wskazano zachowanie zakazu Pauliego (przeciwne spiny w klatkach, zapis możliwy)",
              "wskazano naruszenie reguły Hunda (brak maksymalizacji liczby niesparowanych elektronów na 2p)",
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
        estimatedMinutes: 22,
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
          "Konfigurację elektronową atomu w stanie podstawowym zapisujesz w jednym z czterech formatów wymaganych przez CKE: jako konfigurację <strong>pełną podpowłokową</strong> ($1s^2\\,2s^2\\,2p^6\\dots$), <strong>skróconą z rdzeniem gazu szlachetnego</strong> (np. $[\\ce{Ar}]$ zastępuje $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6$), <strong>powłokową</strong> (K: 2, L: 8, M: 14, N: 2) albo <strong>klatkową dla elektronów walencyjnych</strong>. W <strong>blokach s i p</strong> elektrony walencyjne to wyłącznie elektrony najwyższej powłoki ($ns, np$). W <strong>bloku d</strong> do elektronów walencyjnych zaliczamy zarówno elektrony $ns$, jak i elektrony niecałkowicie zapełnionej podpowłoki $(n-1)d$ (np. żelazo $[\\ce{Ar}]\\,3d^6\\,4s^2$ ma $8$ elektronów walencyjnych).",
          "U <strong>chromu ($Z = 24$)</strong> oraz <strong>miedzi ($Z = 29$)</strong> w stanie podstawowym zachodzi <strong>promocja elektronowa</strong> jednego elektronu z podpowłoki $4s$ na podpowłokę $3d$. Całkowicie zapełniona ($3d^{10}$) lub dokładnie w połowie zapełniona ($3d^5$) podpowłoka $d$ o maksymalnej liczbie równoległych spinów charakteryzuje się szczególną trwałością (symetryczny rozkład gęstości elektronowej oraz zysk energii wymiany przewyższający koszt przeniesienia elektronu). W efekcie chrom posiada aż $6$ elektronów niesparowanych ($3d^5\\,4s^1$), a miedź $1$ elektron niesparowany ($3d^{10}\\,4s^1$).",
          "$$[Promocje Cr i Cu oraz bezwzględna reguła jonizacji kationów bloku d | Klucz CKE]\\ce{_{24}Cr}: [\\text{Ar}]\\,3d^5\\,4s^1, \\qquad \\ce{_{29}Cu}: [\\text{Ar}]\\,3d^{10}\\,4s^1, \\qquad \\ce{_{26}Fe^2+}: [\\text{Ar}]\\,3d^6, \\qquad \\ce{_{26}Fe^3+}: [\\text{Ar}]\\,3d^5$$",
          "Absolutnym priorytetem egzaminacyjnym jest <strong>reguła jonizacji metali przejściowych bloku d</strong>: choć podczas budowania neutralnego atomu podpowłoka $4s$ zapełnia się przed $3d$, to po obsadzeniu $3d$ energia tej podpowłoki spada poniżej $4s$, a najbardziej zewnętrzną powłoką atomu pozostaje $n = 4$. Dlatego przy tworzeniu KAŻDEGO kationu metalu bloku d <strong>elektrony opuszczają najpierw zewnętrzną podpowłokę $4s$, a dopiero po jej opróżnieniu podpowłokę $3d$</strong>! Stąd $\\ce{Fe^2+}$ ma konfigurację $[\\text{Ar}]\\,3d^6$ ($4$ niesparowane elektrony), $\\ce{Fe^3+}$ ma $[\\text{Ar}]\\,3d^5$ ($5$ niesparowanych elektronów — wyjątkowo trwała konfiguracja $d^5$), a $\\ce{Cu^2+}$ ma $[\\text{Ar}]\\,3d^9$.",
          "Aniony niemetali bloków s i p powstają przez dopisanie elektronów do najniższej dostępnej podpowłoki walencyjnej aż do osiągnięcia konfiguracji najbliższego gazu szlachetnego (np. $\\ce{P^3-}$, $\\ce{S^2-}$, $\\ce{Cl-}$ mają konfigurację $[\\text{Ar}]$). Gdy zadanie podaje konfigurację kationu $\\ce{M^{q+}}$ oraz liczbę niesparowanych elektronów, zawsze najpierw odtwórz całkowitą liczbę elektronów jonu, dodaj ładunek $q$, wyznacz liczbę atomową $Z$ i dopiero sprawdź atom obojętny w układzie okresowym.",
        ],
        workedExamples: [
          {
            title:
              "Zapis konfiguracji z promocją (Cr) i jonizacją (Fe²⁺, Fe³⁺) wraz z diagramami klatkowymi",
            taskPrompt:
              "Zapisz skrócone konfiguracje elektronowe oraz klatkowe konfiguracje walencyjne w stanie podstawowym dla: (a) atomu chromu ($_{24}\\text{Cr}$), (b) kationu żelaza(II) ($_{26}\\text{Fe}^{2+}$) oraz (c) kationu żelaza(III) ($_{26}\\text{Fe}^{3+}$). Porównaj liczbę niesparowanych elektronów w obu jonach żelaza.",
            givenAndEquation:
              "Rdzeń argonu $[\\text{Ar}] = 1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6$ ($18\\,e^-$). Reguła CKE: usunięcie $4s$ przed $3d$ przy jonizacji.",
            steps: [
              "1. Chrom ($Z = 24$): ma $24 - 18 = 6$ elektronów walencyjnych. Wskutek promocji elektronowej jeden elektron przechodzi z $4s$ na $3d$, dając konfigurację $[\\text{Ar}]\\,3d^5\\,4s^1$. Klatkowo: $3d\\;[\\uparrow][\\uparrow][\\uparrow][\\uparrow][\\uparrow]\\;\\;4s\\;[\\uparrow]$ ($6$ niesparowanych elektronów).",
              "2. Neutralne żelazo ($Z = 26$): ma $26 - 18 = 8$ elektronów walencyjnych w konfiguracji $[\\text{Ar}]\\,3d^6\\,4s^2$.",
              "3. Kation $\\ce{Fe^2+}$: odbieramy najpierw $2$ elektrony z zewnętrznej podpowłoki $4s$, uzyskując $[\\text{Ar}]\\,3d^6$. Klatkowo: $3d\\;[\\uparrow\\downarrow][\\uparrow][\\uparrow][\\uparrow][\\uparrow]\\;\\;4s\\;[\\;]$ ($4$ niesparowane elektrony).",
              "4. Kation $\\ce{Fe^3+}$: po opróżnieniu $4s$ odbieramy $1$ elektron z podpowłoki $3d$, uzyskując $[\\text{Ar}]\\,3d^5$. Klatkowo: $3d\\;[\\uparrow][\\uparrow][\\uparrow][\\uparrow][\\uparrow]\\;\\;4s\\;[\\;]$ ($5$ niesparowanych elektronów).",
            ],
            finalAnswer:
              "$\\ce{Cr}: [\\text{Ar}]\\,3d^5\\,4s^1$ ($6$ niesparowanych $e^-$); $\\ce{Fe^2+}: [\\text{Ar}]\\,3d^6$ ($4$ niesparowane $e^-$); $\\ce{Fe^3+}: [\\text{Ar}]\\,3d^5$ ($5$ niesparowanych $e^-$ — jon trwalszy dzięki półwypełnionej podpowłoce $3d^5$).",
          },
          {
            title:
              "Identyfikacja pierwiastka na podstawie konfiguracji kationu bloku d",
            taskPrompt:
              "Dwudodatni kation pewnego metalu 4. okresu ma w stanie podstawowym konfigurację elektronową $[\\text{Ar}]\\,3d^7$. Zidentyfikuj ten pierwiastek, podaj liczbę elektronów niesparowanych jego jonu $\\ce{M^2+}$ oraz zapisz konfigurację jego kationu $\\ce{M^3+}$.",
            givenAndEquation:
              "Konfiguracja jonu $\\ce{M^2+}$: $[\\text{Ar}]\\,3d^7$. Rdzeń $[\\text{Ar}]$ odpowiada $18$ elektronom.",
            steps: [
              "1. Obliczamy liczbę elektronów w kationie $\\ce{M^2+}$: $18 + 7 = 25$ elektronów.",
              "2. Wyznaczamy liczbę atomową $Z$ atomu obojętnego (dodając 2 utracone elektrony, które wracają na opróżnioną podpowłokę $4s$): $Z = 25 + 2 = 27$ — jest to kobalt ($\\ce{Co}$, konfiguracja atomu $[\\text{Ar}]\\,3d^7\\,4s^2$).",
              "3. Wyznaczamy liczbę niesparowanych elektronów w $[\\text{Ar}]\\,3d^7$: na 5 orbitalach $3d$ siedem elektronów tworzy dwie pary i $3$ elektrony niesparowane ($[\\uparrow\\downarrow][\\uparrow\\downarrow][\\uparrow][\\uparrow][\\uparrow]$).",
              "4. Dla kationu $\\ce{Co^3+}$ zabieramy jeszcze jeden elektron z $3d$, otrzymując $[\\text{Ar}]\\,3d^6$ ($4$ elektrony niesparowane).",
            ],
            finalAnswer:
              "Pierwiastek to kobalt ($\\ce{Co}, Z = 27$); jon $\\ce{Co^2+}$ ma $3$ niesparowane elektrony, a kation $\\ce{Co^3+}$ ma konfigurację $[\\text{Ar}]\\,3d^6$.",
          },
        ],
        comparisonMatrix: {
          title:
            "Konfiguracje atomów i jonów bloku d — promocje i kolejność jonizacji",
          headers: [
            "Drobina",
            "Konfiguracja skrócona",
            "Liczba elektronów niesparowanych",
            "Zasada CKE / Uwagi",
          ],
          rows: [
            [
              "Atom chromu ($_{24}\\text{Cr}$)",
              "$[\\text{Ar}]\\,3d^5\\,4s^1$",
              "$6$ ($5$ na $3d$ + $1$ na $4s$)",
              "Promocja elektronowa do półwypełnionej podpowłoki $3d^5$.",
            ],
            [
              "Atom miedzi ($_{29}\\text{Cu}$)",
              "$[\\text{Ar}]\\,3d^{10}\\,4s^1$",
              "$1$ (na $4s$)",
              "Promocja elektronowa do całkowicie wypełnionej podpowłoki $3d^{10}$.",
            ],
            [
              "Kation żelaza(II) ($_{26}\\text{Fe}^{2+}$)",
              "$[\\text{Ar}]\\,3d^6$",
              "$4$ (na $3d$)",
              "Usunięto oba elektrony z powłoki zewnętrznej $4s$ przed $3d$.",
            ],
            [
              "Kation żelaza(III) ($_{26}\\text{Fe}^{3+}$)",
              "$[\\text{Ar}]\\,3d^5$",
              "$5$ (na $3d$)",
              "Usunięto $4s^2$ oraz jeden z $3d^6$ — bardzo trwała konfiguracja $d^5$.",
            ],
            [
              "Kationy $\\text{Cu}^+$ / $\\text{Zn}^{2+}$",
              "$[\\text{Ar}]\\,3d^{10}$",
              "$0$ (wszystkie sparowane)",
              "Układy diamagnetyczne z zamkniętą podpowłoką $3d^{10}$.",
            ],
          ],
          caption:
            "Zestawienie najważniejszych konfiguracji atomów i kationów 4. okresu sprawdzanych w zadaniach CKE.",
        },
        methodologyBox: {
          title:
            "Metodologia doświadczalna CKE: wpływ konfiguracji d⁵ i d⁶ na właściwości redoks jonów żelaza",
          scenario:
            "Do probówki 1 zawierającej wodny roztwór chlorku żelaza(III) ($\\ce{FeCl3}$, jony $\\ce{Fe^3+}$ o konfiguracji $3d^5$) dodano roztwór jodku potasu ($\\ce{KI}$), a następnie kilka kropel roztworu skrobi. W probówce 2 (próba kontrolna) do roztworu $\\ce{FeCl3}$ dodano wyłącznie wodę destylowaną i roztwór skrobi.",
          researchProblem:
            "Czy jony żelaza(III) w roztworze wodnym wykazują właściwości utleniające wobec anionów jodkowych?",
          hypothesis:
            "Kationy żelaza(III) utleniają aniony jodkowe do wolnego jodu, same redukując się do kationów żelaza(II), co uwidacznia się pojawieniem granatowoczarnego kompleksu jodu ze skrobią.",
          independentVariable:
            "Dodatek reduktora w postaci roztworu $\\ce{KI}$ (probówka 1) wobec samej wody destylowanej (probówka 2).",
          dependentVariable:
            "Zmiana barwy roztworu po dodaniu skrobi świadcząca o wydzieleniu wolnego $\\ce{I2}$.",
          controlSetup:
            "Probówka 2 z $\\ce{FeCl3}$ i skrobią bez $\\ce{KI}$ potwierdza, że sama sól żelaza(III) i skrobia nie tworzą granatowego zabarwienia.",
          expectedConclusion:
            "Obserwacje: w probówce 1 pojawia się intensywne granatowoczarne zabarwienie (kompleks $\\ce{I2}$ ze skrobią), w probówce 2 barwa pozostaje bladożółta. Wniosek: zaszła reakcja redoks $2\\,\\ce{Fe^3+} + 2\\,\\ce{I-} \\to 2\\,\\ce{Fe^2+} + \\ce{I2}$, odpowiadająca przejściu konfiguracji $[\\text{Ar}]\\,3d^5 \\to [\\text{Ar}]\\,3d^6$.",
        },
        keyTakeaways: [
          "Kationy metali bloku d ZAWSZE tracą najpierw elektrony z zewnętrznej podpowłoki $ns$ ($4s$), a dopiero potem z $(n-1)d$ ($3d$).",
          "Promocja elektronowa w 4. okresie dotyczy chromu ($3d^5\\,4s^1$, 6 niesparowanych) i miedzi ($3d^{10}\\,4s^1$, 1 niesparowany).",
          "W zapisie skróconym CKE akceptuje zarówno porządek powłokowy ($[\\text{Ar}]\\,3d^6\\,4s^2$), jak i kolejność zapełniania ($[\\text{Ar}]\\,4s^2\\,3d^6$), lecz porządek powłokowy chroni przed pomyłką przy jonizacji.",
          "Aniony bloków s i p tworzą konfigurację najbliższego gazu szlachetnego (np. $\\ce{S^2-}: [\\text{Ar}]$), a izoelektronowe kationy $\\ce{Cu^+}$ i $\\ce{Zn^2+}$ mają zamkniętą podpowłokę $[\\text{Ar}]\\,3d^{10}$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Konfiguracja jonu Mn²⁺ (Z = 25) to [Ar] 4s² 3d³.",
            correctAnswer:
              "Atom manganu ma konfigurację $[\\text{Ar}]\\,3d^5\\,4s^2$. Przy tworzeniu kationu $\\ce{Mn^2+}$ <strong>usuwamy najpierw dwa elektrony z powłoki zewnętrznej $4s$</strong>, otrzymując <strong>$[\\text{Ar}]\\,3d^5$</strong>.",
            examinerReason:
              "Odebranie elektronów z podpowłoki $3d$ przed $4s$ to najczęstszy błąd w Zadaniu 1 matury z chemii (0 pkt).",
          },
          {
            wrongAnswer:
              "Atom chromu w stanie podstawowym ma 4 niesparowane elektrony, bo jego konfiguracja to [Ar] 4s² 3d⁴.",
            correctAnswer:
              "Wskutek <strong>promocji elektronowej</strong> konfiguracja chromu to <strong>$[\\text{Ar}]\\,3d^5\\,4s^1$</strong>, dzięki czemu atom chromu posiada aż <strong>6 niesparowanych elektronów</strong> ($5$ na $3d$ i $1$ na $4s$).",
            examinerReason:
              "Pominięcie promocji elektronowej u chromu lub miedzi zaniża liczbę niesparowanych elektronów i uniemożliwia poprawną identyfikację pierwiastka.",
          },
          {
            wrongAnswer:
              "Kation miedzi(II) ($\\ce{Cu^2+}$) ma konfigurację $[\\text{Ar}]\\,3d^{10}$ i brak niesparowanych elektronów.",
            correctAnswer:
              "Atom miedzi ma konfigurację $[\\text{Ar}]\\,3d^{10}\\,4s^1$, więc przy utworzeniu $\\ce{Cu^2+}$ traci $4s^1$ oraz jeden elektron z $3d$, dając <strong>$[\\text{Ar}]\\,3d^9$</strong> ($1$ niesparowany elektron).",
            examinerReason:
              "Konfigurację $[\\text{Ar}]\\,3d^{10}$ ma kation miedzi(I) $\\ce{Cu^+}$, natomiast $\\ce{Cu^2+}$ ma o jeden elektron mniej na podpowłoce $3d$.",
          },
          {
            wrongAnswer:
              "W atomie wanadu ($_{23}\\text{V}$, $[\\text{Ar}]\\,3d^3\\,4s^2$) znajdują się wyłącznie 2 elektrony walencyjne na powłoce $4s$.",
            correctAnswer:
              "W pierwiastkach <strong>bloku d</strong> do elektronów walencyjnych zaliczamy zarówno elektrony $ns$, jak i elektrony <strong>niecałkowicie zapełnionej podpowłoki $(n-1)d$</strong> — wanad ma $3 + 2 = 5$ elektronów walencyjnych.",
            examinerReason:
              "Utożsamianie elektronów walencyjnych w bloku d wyłącznie z powłoką zewnętrzną $4s$ uniemożliwia poprawne określenie numeru grupy i maksymalnego stopnia utlenienia.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m2-l3-tf-1",
            type: "tf",
            statement:
              "Kation miedzi(I) Cu⁺ oraz atom cynku Zn są układami diamagnetycznymi, ponieważ wszystkie elektrony na ich obsadzonych podpowłokach są sparowane.",
            isTrue: true,
            explanation:
              "Prawda — po oderwaniu jednego elektronu 4s¹ z atomu miedzi ([Ar] 3d¹⁰ 4s¹) kation Cu⁺ ma konfigurację [Ar] 3d¹⁰ (wszystkie orbitale zapełnione parami elektronów), podobnie jak obojętny atom cynku ([Ar] 3d¹⁰ 4s²).",
          },
          {
            id: "chem-m2-l3-tf-2",
            type: "tf",
            statement:
              "W kationie niklu(II) Ni²⁺ (Z = 28) w stanie podstawowym elektrony zajmują podpowłoki 4s² 3d⁶, a liczba niesparowanych elektronów wynosi 4.",
            isTrue: false,
            explanation:
              "Fałsz — atom niklu ma konfigurację [Ar] 3d⁸ 4s². Przy tworzeniu jonu Ni²⁺ usuwamy najpierw dwa elektrony z 4s, otrzymując [Ar] 3d⁸, co daje dokładnie 2 niesparowane elektrony (trzy pary i dwa niesparowane na pięciu orbitalach 3d).",
          },
          {
            id: "chem-m2-l3-mcq-1",
            type: "mcq",
            question:
              "Który z poniższych jonów posiada największą liczbę niesparowanych elektronów w stanie podstawowym?",
            options: [
              "Ti²⁺ (Z = 22)",
              "Cr³⁺ (Z = 24)",
              "Fe³⁺ (Z = 26)",
              "Ni²⁺ (Z = 28)",
            ],
            correctIndex: 2,
            explanation:
              "Po odjęciu elektronów z 4s przed 3d otrzymujemy: Ti²⁺ → [Ar] 3d² (2 niesparowane); Cr³⁺ → [Ar] 3d³ (3 niesparowane); Fe³⁺ → [Ar] 3d⁵ (5 niesparowanych); Ni²⁺ → [Ar] 3d⁸ (2 niesparowane). Najwięcej ma Fe³⁺.",
          },
          {
            id: "chem-m2-l3-open-1",
            type: "open-rubric",
            operationalVerb: "Uzupełnij i wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz skróconą konfigurację elektronową atomu kobaltu (Z = 27) oraz jonu Co³⁺ w stanie podstawowym (1 pkt), a następnie podaj liczbę niesparowanych elektronów w tym jonie oraz numer okresu i grupy kobaltu w układzie okresowym (1 pkt).",
            modelAnswer:
              "Atom Co: <strong>[Ar] 3d⁷ 4s²</strong>. Jon Co³⁺ (odebrano 2 elektrony z 4s i 1 elektron z 3d): <strong>[Ar] 3d⁶</strong>. Na pięciu orbitalach 3d sześć elektronów tworzy jedną parę elektronową i 4 elektrony niesparowane. Kobalt leży w 4. okresie i 9. grupie układu okresowego.",
            rubricChecklist: [
              "zapisano poprawną konfigurację skróconą atomu Co ([Ar] 3d⁷ 4s²) oraz kationu Co³⁺ ([Ar] 3d⁶)",
              "wskazano prawidłową liczbę niesparowanych elektronów w jonie Co³⁺ równą 4",
              "podano poprawne położenie kobaltu: 4. okres, 9. grupa",
            ],
          },
          {
            id: "chem-m2-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Napisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz pełną konfigurację elektronową atomu miedzi (Z = 29) w stanie podstawowym, skróconą konfigurację kationu Cu²⁺ oraz określ, do jakiego bloku energetycznego należy miedź.",
            modelAnswer:
              "Pełna konfiguracja atomu Cu (z promocją elektronową): <strong>1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s¹</strong>. Konfiguracja skrócona jonu Cu²⁺ (odebrano 4s¹ oraz jeden elektron z 3d): <strong>[Ar] 3d⁹</strong>. Miedź należy do bloku d.",
            rubricChecklist: [
              "uwzględniono promocję elektronową w pełnej konfiguracji atomu Cu (...3d¹⁰ 4s¹)",
              "poprawnie zapisano konfigurację jonu Cu²⁺ jako [Ar] 3d⁹",
              "określono przynależność miedzi do bloku energetycznego d",
            ],
          },
          {
            id: "chem-m2-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij w odniesieniu do konfiguracji elektronowej, dlaczego jony żelaza(III) (Fe³⁺) są w wielu warunkach trwalsze termodynamicznie od jonów żelaza(II) (Fe²⁺).",
            modelAnswer:
              "Kation Fe²⁺ ma konfigurację [Ar] 3d⁶, natomiast kation Fe³⁺ ma konfigurację <strong>[Ar] 3d⁵, w której podpowłoka 3d jest dokładnie w połowie zapełniona</strong> (pięć elektronów o równoległych spinach). Półwypełniona podpowłoka d minimalizuje odpychanie międzyelektronowe i zapewnia maksymalną energię wymiany, co dodatkowo stabilizuje kation Fe³⁺.",
            rubricChecklist: [
              "zapisano lub wskazano konfiguracje obu jonów (Fe²⁺: 3d⁶, Fe³⁺: 3d⁵)",
              "powiązano wyższą trwałość jonu Fe³⁺ z półwypełnioną podpowłoką 3d⁵",
              "wskazano rolę równoległych spinów / ograniczenia odpychania między elektronami",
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
        estimatedMinutes: 21,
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
          "W miarę przesuwania się <strong>w okresie od lewej do prawej</strong> liczba powłok elektronowych nie ulega zmianie, natomiast systematycznie rośnie ładunek jądra ($Z$) oraz efektywny ładunek jądrowy działający na elektrony walencyjne. Silniejsze przyciąganie elektrostatyczne powoduje, że <strong>promień atomowy maleje</strong>, natomiast <strong>pierwsza energia jonizacji ($E_{j1}$) oraz elektroujemność rosną</strong> (osiągając maksimum dla fluoru i gazów szlachetnych dla $E_{j1}$). Z kolei <strong>w grupie w dół</strong> przybywa kolejnych powłok elektronowych i wzrasta efekt ekranowania jądra przez elektrony rdzenia — promień atomowy rośnie, $E_{j1}$ i elektroujemność maleją, aktywność chemiczna metali (gr. 1 i 2) rośnie, a aktywność niemetali (gr. 17) maleje.",
          "Porównując <strong>promienie jonowe</strong>, stosuj trzy żelazne reguły: kation jest zawsze mniejszy od atomu macierzystego ($r_{\\ce{Na+}} \\lt r_{\\ce{Na}}$ — utrata zewnętrznej powłoki i wzrost przyciągania na pozostałe elektrony), anion jest większy od atomu macierzystego ($r_{\\ce{Cl-}} \\gt r_{\\ce{Cl}}$ — wzrost wzajemnego odpychania w powłoce walencyjnej), a w <strong>serii izoelektronowej</strong> (drobiny mające tę samą liczbę elektronów, np. 10 lub 18) decyduje wyłącznie ładunek jądra $Z$: <strong>im większa liczba protonów $Z$, tym mniejszy promień</strong>.",
          "$$[Seria izoelektronowa oraz anomalie pierwszej energii jonizacji | Klucz CKE]r(\\ce{N^3-}) \\gt r(\\ce{O^2-}) \\gt r(\\ce{F-}) \\gt r(\\ce{Na+}) \\gt r(\\ce{Mg^2+}) \\gt r(\\ce{Al^3+}), \\qquad E_{j1}(\\ce{Be}) \\gt E_{j1}(\\ce{B}), \\quad E_{j1}(\\ce{N}) \\gt E_{j1}(\\ce{O})$$",
          "W pytaniach CKE na „Wyjaśnij” bezwzględnie pamiętaj o dwóch <strong>anomaliach pierwszej energii jonizacji ($E_{j1}$)</strong> powtarzających się w 2. i 3. okresie: (1) $E_{j1}(\\ce{Be}) \\gt E_{j1}(\\ce{B})$ (oraz $\\ce{Mg} \\gt \\ce{Al}$) — łatwiej oderwać pojedynczy elektron z wyższej energetycznie, słabiej związanej podpowłoki $2p^1$ boru niż z całkowicie zapełnionej podpowłoki $2s^2$ berylu; (2) $E_{j1}(\\ce{N}) \\gt E_{j1}(\\ce{O})$ (oraz $\\ce{P} \\gt \\ce{S}$) — azot ma trwałą, w połowie zapełnioną podpowłokę $2p^3$, natomiast u tlenu ($2p^4$) na jednym z orbitali $2p$ pojawia się para elektronowa, w której odpychanie między elektronami ułatwia oderwanie czwartego elektronu.",
          "W obrębie jednego okresu (np. 3.) <strong>charakter tlenków</strong> zmienia się stopniowo od <strong>zasadowego</strong> ($\\ce{Na2O, MgO}$), przez <strong>amfoteryczny</strong> ($\\ce{Al2O3}$), do <strong>kwasowego</strong> ($\\ce{SiO2, P4O10, SO3, Cl2O7}$). Dla tego samego pierwiastka kwasowość tlenku rośnie wraz ze stopniem utlenienia ($\\ce{CrO}$ zasadowy $\\to$ $\\ce{Cr2O3}$ amfoteryczny $\\to$ $\\ce{CrO3}$ kwasowy). Wśród <strong>wodorków niemetali</strong> charakter kwasowy w okresie rośnie w prawo ($\\ce{CH4}$ obojętny, $\\ce{NH3}$ zasadowy, $\\ce{H2O}$ amfoteryczny, $\\ce{HF}$ kwasowy), natomiast <strong>w 17. i 16. grupie w dół moc kwasowa wodorków rośnie</strong> ($\\ce{HF \\lt HCl \\lt HBr \\lt HI}$), ponieważ wzrost promienia atomu niemetalu wydłuża i osłabia wiązanie $\\ce{H-X}$, ułatwiając odszczepienie protonu $\\ce{H+}$.",
        ],
        workedExamples: [
          {
            title:
              "Szeregowanie serii izoelektronowej i uzasadnienie anomalii energii jonizacji",
            taskPrompt:
              "Uszereguj drobiny $\\ce{K+}$, $\\ce{Cl-}$, $\\ce{Ca^2+}$, $\\ce{S^2-}$ według wzrastającego promienia jonowego (1 pkt) oraz wyjaśnij, dlaczego pierwsza energia jonizacji fosforu ($Z=15$) jest większa niż siarki ($Z=16$) (1 pkt).",
            givenAndEquation:
              "Liczba elektronów w każdej drobinie: $18\\,e^-$ (seria izoelektronowa z argonem). Konfiguracje: $\\ce{P}: [\\text{Ne}]\\,3s^2\\,3p^3$, $\\ce{S}: [\\text{Ne}]\\,3s^2\\,3p^4$.",
            steps: [
              "1. Ustalamy ładunki jąder (liczby protonów $Z$) w serii 18-elektronowej: $\\ce{S^2-}$ ($16$), $\\ce{Cl-}$ ($17$), $\\ce{K+}$ ($19$), $\\ce{Ca^2+}$ ($20$).",
              "2. Im większa liczba protonów przyciąga tę samą chmurę $18$ elektronów, tym mniejszy jest promień jonu, więc rosnąco: $r(\\ce{Ca^2+}) \\lt r(\\ce{K+}) \\lt r(\\ce{Cl-}) \\lt r(\\ce{S^2-})$.",
              "3. Analizujemy podpowłoki walencyjne $\\ce{P}$ i $\\ce{S}$: fosfor ma w połowie zapełnioną podpowłokę $3p^3$ (trzy niesparowane elektrony), a siarka ma konfigurację $3p^4$ (jedna para elektronowa na orbitalu $3p$).",
              "4. Wzajemne odpychanie elektronów w parze na orbitalu $3p$ atomu siarki oraz trwałość półwypełnionej podpowłoki $3p^3$ fosforu sprawiają, że oderwanie elektronu od atomu siarki wymaga mniejszej energii niż od atomu fosforu.",
            ],
            finalAnswer:
              "Wzrastający promień: $\\ce{Ca^2+} \\lt \\ce{K+} \\lt \\ce{Cl-} \\lt \\ce{S^2-}$; $E_{j1}(\\ce{P}) \\gt E_{j1}(\\ce{S})$ wskutek trwałości półwypełnionej podpowłoki $3p^3$ i odpychania w parze elektronowej $3p^4$.",
          },
          {
            title:
              "Amfoteryczny charakter tlenku glinu (Al₂O₃) i porównanie mocy kwasów beztlenowych",
            taskPrompt:
              "Napisz w formie jonowej skróconej dwa równania reakcji potwierdzające amfoteryczny charakter tlenku glinu ($\\ce{Al2O3}$) wobec mocnego kwasu ($\\ce{HCl}$) oraz nadmiaru mocnej zasady ($\\ce{NaOH}$), a następnie wskaż silniejszy kwas w parze $\\ce{H2S}$ i $\\ce{H2Se}$.",
            givenAndEquation:
              "$\\ce{Al2O3(s)}$ jest tlenkiem amfoterycznym (reaguje zarówno z kwasem, jak i z zasadą); w 16. grupie $\\ce{Se}$ leży pod $\\ce{S}$ ($r_{\\ce{Se}} \\gt r_{\\ce{S}}$).",
            steps: [
              "1. Reakcja tlenku glinu z mocnym kwasem (powstawanie uwodnionego kationu $\\ce{Al^3+}$): $\\ce{Al2O3(s) + 6 H+(aq) -> 2 Al^3+(aq) + 3 H2O(l)}$.",
              "2. Reakcja tlenku glinu z mocną zasadą w środowisku wodnym (powstawanie kompleksu hydroksylowego): $\\ce{Al2O3(s) + 2 OH-(aq) + 3 H2O(l) -> 2 [Al(OH)4]-(aq)}$ (lub z liczbą koordynacyjną 6: $[\\text{Al(OH)}_6]^{3-}$ przy $6\\,\\ce{OH-}$).",
              "3. Porównujemy moc kwasową $\\ce{H2S}$ i $\\ce{H2Se}$: atom selenu ma większy promień niż atom siarki, więc wiązanie $\\ce{H-Se}$ jest dłuższe i słabsze niż wiązanie $\\ce{H-S}$, co ułatwia odszczepienie protonu.",
            ],
            finalAnswer:
              "$\\ce{Al2O3 + 6 H+ -> 2 Al^3+ + 3 H2O}$ oraz $\\ce{Al2O3 + 2 OH- + 3 H2O -> 2 [Al(OH)4]-}$; silniejszym kwasem jest $\\ce{H2Se}$ ($K_{a1}(\\ce{H2Se}) \\gt K_{a1}(\\ce{H2S})$).",
          },
        ],
        comparisonMatrix: {
          title: "Trendy okresowe, serie izoelektronowe i anomalie CKE",
          headers: [
            "Właściwość",
            "Zmiana w okresie (→)",
            "Zmiana w grupie (↓)",
            "Kluczowy wyjątek / pułapka CKE",
          ],
          rows: [
            [
              "Promień atomowy",
              "Maleje (stała liczba powłok, rośnie $Z$).",
              "Rośnie (przybywają powłoki, rośnie ekranowanie).",
              "Gazy szlachetne wyłącza się często z prostych porównań promieni kowalencyjnych.",
            ],
            [
              "Promień jonów izoelektronowych",
              "Im większe $Z$, tym mniejszy promień.",
              "W tej samej grupie dla jonów o tym samym ładunku rośnie w dół.",
              "Anion zawsze większy od kationu w tej samej serii (np. $r(\\ce{F-}) \\gt r(\\ce{Na+})$).",
            ],
            [
              "Pierwsza energia jonizacji ($E_{j1}$)",
              "Ogólnie rośnie (silniejsze wiązanie $e^-$ walencyjnych).",
              "Maleje (elektrony walencyjne dalej od jądra).",
              "Dwie anomalie: $E_{j1}(\\ce{Be}) \\gt E_{j1}(\\ce{B})$ oraz $E_{j1}(\\ce{N}) \\gt E_{j1}(\\ce{O})$ (i $\\ce{Mg} \\gt \\ce{Al}, \\ce{P} \\gt \\ce{S}$).",
            ],
            [
              "Charakter chemiczny tlenków",
              "Zasadowy → amfoteryczny → kwasowy.",
              "Rośnie charakter zasadowy (w gr. 1–2 i 13–15).",
              "Dla jednego pierwiastka kwasowość rośnie ze stopniem utlenienia ($\\ce{CrO} \\to \\ce{CrO3}$).",
            ],
            [
              "Moc kwasowa wodorków (gr. 16 i 17)",
              "Rośnie charakter kwasowy (od zasadowego $\\ce{NH3}$ do kwasowego $\\ce{HF}$).",
              "Rośnie w dół grupy ($\\ce{HF \\lt HCl \\lt HBr \\lt HI}$).",
              "Wbrew elektroujemności $\\ce{HF}$ jest słabym kwasem z powodu silnego wiązania $\\ce{H-F}$.",
            ],
          ],
          caption:
            "Synteza zmienności okresowej oraz wyjaśnień przyczynowo-skutkowych wymaganych w zadaniach otwartych CKE.",
        },
        methodologyBox: {
          title:
            "Metodologia doświadczalna CKE: badanie charakteru kwasowo-zasadowego tlenków 3. okresu",
          scenario:
            "Do probówki 1 zawierającej wodę destylowaną z kilkoma kroplami fenoloftaleiny wsypano szczyptę stałego tlenku magnezu ($\\ce{MgO}$) i łagodnie ogrzano. Do probówki 2 zawierającej wodę destylowaną z kilkoma kroplami oranżu metylowego dodano ostrożnie porcję tlenku fosforu(V) ($\\ce{P4O10}$). Przygotowano także probówki kontrolne z samą wodą i odpowiednimi wskaźnikami.",
          researchProblem:
            "Jak zmienia się charakter kwasowo-zasadowy tlenków pierwiastków 3. okresu wraz ze wzrostem liczby atomowej pierwiastka tworzącego tlenek?",
          hypothesis:
            "Tlenek metalu 3. okresu (MgO) reaguje z wodą z wytworzeniem środowiska zasadowego, natomiast tlenek niemetalu 3. okresu (P₄O₁₀) tworzy z wodą kwas i wywołuje odczyn kwasowy roztworu.",
          independentVariable:
            "Rodzaj tlenku pierwiastka 3. okresu dodanego do wody: tlenek magnezu (probówka 1) vs tlenek fosforu(V) (probówka 2).",
          dependentVariable:
            "Zmiana barwy wskaźnika kwasowo-zasadowego w roztworze wodnym (odczyn pH powstałego roztworu).",
          controlSetup:
            "Probówki kontrolne z samą wodą destylowaną i fenoloftaleiną (bezbarwna) oraz oranżem metylowym (pomarańczowy) potwierdzają obojętne pH wody przed dodaniem tlenków.",
          expectedConclusion:
            "Obserwacje: w probówce 1 roztwór zabarwia się na malinowo, a w probówce 2 oranż metylowy zmienia barwę na czerwoną (wobec braku zmian w próbach kontrolnych). Wniosek: wraz ze wzrostem liczby atomowej w 3. okresie charakter tlenków zmienia się z zasadowego ($\\ce{MgO + H2O -> Mg(OH)2}$) na kwasowy ($\\ce{P4O10 + 6 H2O -> 4 H3PO4}$).",
        },
        keyTakeaways: [
          "W uzasadnieniu zmian promienia w okresie zawsze wskaż stałą liczbę powłok i rosnący ładunek jądra (silniejsze przyciąganie elektronów walencyjnych).",
          "W serii izoelektronowej promień maleje ze wzrostem liczby atomowej $Z$, więc jony o największym ładunku ujemnym są największe ($\\ce{N^3-} \\gt \\dots \\gt \\ce{Al^3+}$).",
          "Zapamiętaj oba załamania energii jonizacji w 2. i 3. okresie: $E_{j1}(\\ce{Be}) \\gt E_{j1}(\\ce{B})$ ($2s^2$ vs $2p^1$) oraz $E_{j1}(\\ce{N}) \\gt E_{j1}(\\ce{O})$ ($2p^3$ vs $2p^4$).",
          "Kwasowość tlenków rośnie w okresie w prawo oraz wraz ze stopniem utlenienia pierwiastka (np. $\\ce{CrO}$ zasadowy, $\\ce{Cr2O3}$ amfoteryczny, $\\ce{CrO3}$ kwasowy).",
          "Moc kwasów beztlenowych w 17. i 16. grupie rośnie w dół grupy ($\\ce{HF \\lt HCl \\lt HBr \\lt HI}$) wskutek wzrostu promienia atomu i osłabienia wiązania $\\ce{H-X}$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Pierwsza energia jonizacji boru jest większa niż berylu, a tlenu większa niż azotu, ponieważ energia jonizacji zawsze rośnie monotonicznie w okresie.",
            correctAnswer:
              "Beryl ($2s^2$) ma większą $E_{j1}$ niż bor ($2s^2\\,2p^1$), a azot ($2p^3$) większą niż tlen ($2p^4$) ze względu na <strong>trwałość całkowicie lub w połowie zapełnionych podpowłok</strong> oraz <strong>odpychanie elektronów w parze</strong>.",
            examinerReason:
              "Mechaniczne stosowanie ogólnego trendu bez uwzględnienia struktury podpowłokowej $ns^2$ i $np^3$ prowadzi do błędnego uszeregowania w 2. i 3. okresie.",
          },
          {
            wrongAnswer:
              "Kwas fluorowodorowy HF jest najsilniejszym kwasem beztlenowym w 17. grupie, ponieważ fluor ma największą elektroujemność.",
            correctAnswer:
              "$\\ce{HF}$ jest <strong>jedynym słabym kwasem</strong> w 17. grupie ($\\ce{HF \\lt HCl \\lt HBr \\lt HI}$), ponieważ mały promień fluoru zapewnia <strong>bardzo silne wiązanie $\\ce{H-F}$</strong> oraz tworzą się silne wiązania wodorowe utrudniające dysocjację.",
            examinerReason:
              "Wyciąganie wniosku o mocy kwasu beztlenowego wyłącznie z elektroujemności zamiast z energii wiązania $\\ce{H-X}$ i promienia anionu.",
          },
          {
            wrongAnswer:
              "W serii izoelektronowej $\\ce{O^2-}$, $\\ce{F-}$, $\\ce{Na+}$, $\\ce{Mg^2+}$ największy promień ma kation $\\ce{Mg^2+}$, bo ma największy ładunek jądra.",
            correctAnswer:
              "Wszystkie drobiny mają po $10$ elektronów, więc <strong>większa liczba protonów $Z$ przyciąga chmurę silniej i kurczy jon</strong> — największy jest anion <strong>$\\ce{O^2-}$</strong> ($Z = 8$), a najmniejszy <strong>$\\ce{Mg^2+}$</strong> ($Z = 12$).",
            examinerReason:
              "Odwrócenie zależności elektrostatycznej w serii izoelektronowej to błąd powodujący utratę kompletu punktów.",
          },
          {
            wrongAnswer:
              "W uzasadnieniu mniejszego promienia atomu fluoru niż litu wystarczy napisać: „bo w układzie okresowym promień maleje w prawo”.",
            correctAnswer:
              "CKE wymaga podania przyczyny fizycznej: oba pierwiastki mają <strong>tę samą liczbę powłok elektronowych ($n = 2$)</strong>, lecz fluor ma <strong>większy ładunek jądra ($Z = 9$ wobec $Z = 3$)</strong>, co silniej przyciąga elektrony walencyjne.",
            examinerReason:
              "Sformułowanie samej reguły trendu bez mechanizmu (liczba powłok + ładunek jądra) nie spełnia kryterium czasownika „Wyjaśnij” (0 pkt).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m2-l4-tf-1",
            type: "tf",
            statement:
              "Spośród drobin Ne, F⁻ oraz Na⁺ największy promień ma kation sodu Na⁺, ponieważ ma największą liczbę protonów przy tej samej liczbie elektronów.",
            isTrue: false,
            explanation:
              "Fałsz — wszystkie trzy drobiny mają po 10 elektronów, ale Na⁺ ma 11 protonów, Ne ma 10 protonów, a F⁻ tylko 9 protonów. Najsłabiej 10 elektronów przyciąga jądro F⁻ (największy promień), a najsilniej jądro Na⁺ (najmniejszy promień).",
          },
          {
            id: "chem-m2-l4-tf-2",
            type: "tf",
            statement:
              "Dla pierwiastków 3. okresu pierwsza energia jonizacji magnezu (Z = 12) jest większa niż glinu (Z = 13), co jest analogią do relacji między berylem a borem w 2. okresie.",
            isTrue: true,
            explanation:
              "Prawda — magnez ma całkowicie zapełnioną podpowłokę 3s², natomiast glin ma jeden elektron na wyższej energetycznie i słabiej związanej podpowłoce 3p¹, dlatego łatwiej oderwać pierwszy elektron od atomu glinu.",
          },
          {
            id: "chem-m2-l4-mcq-1",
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
            id: "chem-m2-l4-open-1",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, dlaczego w obrębie jednego okresu (od litu do fluoru) promień atomowy pierwiastków maleje (1 pkt) oraz dlaczego pierwsza energia jonizacji azotu jest większa niż tlenu (1 pkt).",
            modelAnswer:
              "Od litu do fluoru elektrony trafiają na <strong>tę samą powłokę walencyjną (n = 2), natomiast liczba protonów w jądrze rośnie od 3 do 9</strong>, co zwiększa siłę przyciągania elektrostatycznego między jądrem a powłoką walencyjną i zmniejsza promień atomu. Azot ma <strong>trwałą, w połowie zapełnioną podpowłokę 2p³</strong> (trzy niesparowane elektrony), podczas gdy u tlenu (2p⁴) na jednym z orbitali 2p pojawia się para elektronowa — wzajemne odpychanie elektronów w tej parze ułatwia oderwanie czwartego elektronu, obniżając energię jonizacji tlenu względem azotu.",
            rubricChecklist: [
              "wskazano stałą liczbę powłok elektronowych przy jednoczesnym wzroście ładunku jądra (Z) w okresie",
              "powiązano większy ładunek jądra z silniejszym przyciąganiem elektronów walencyjnych i kurczeniem się promienia",
              "wyjaśniono wyższą energię jonizacji azotu trwałością półwypełnionej podpowłoki 2p³ lub odpychaniem pary elektronowej na orbitalu 2p u tlenu (2p⁴)",
            ],
          },
          {
            id: "chem-m2-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Uzasadnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Uzasadnij odwołując się do budowy atomów i wiązań chemicznych, dlaczego moc kwasowa wodorków fluorowców w roztworach wodnych rośnie w szeregu HF < HCl < HBr < HI, mimo że elektroujemność maleje od fluoru do jodu.",
            modelAnswer:
              "W miarę przesuwania się w dół 17. grupy rośnie liczba powłok elektronowych i <strong>promień atomowy halogenu (od F do I)</strong>. Skutkuje to <strong>wydłużeniem i osłabieniem wiązania kowalencyjnego H–X</strong> (oraz mniejszą trwałością wiązań wodorowych z udziałem F⁻), dzięki czemu proton H⁺ najłatwiej odłącza się od cząsteczki HI, a najtrudniej od HF.",
            rubricChecklist: [
              "wskazano wzrost promienia atomu halogenu w dół 17. grupy",
              "powiązano większy promień z osłabieniem / wydłużeniem wiązania H–X",
              "wskazano łatwiejszą dysocjację (odrywanie jonu H⁺) w miarę słabnięcia wiązania H–X",
            ],
          },
          {
            id: "chem-m2-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Porównaj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Spośród tlenków: CrO, Cr₂O₃ i CrO₃ wskaż tlenek o właściwościach amfoterycznych oraz tlenek o silnych właściwościach kwasowych (1 pkt), a następnie zapisz w formie jonowej skróconej równanie reakcji tlenku kwasowego z wodnym roztworem wodorotlenku sodu (1 pkt).",
            modelAnswer:
              "Tlenkiem amfoterycznym jest <strong>Cr₂O₃</strong> (chrom na +III stopniu utlenienia), a tlenkiem o silnym charakterze kwasowym jest <strong>CrO₃</strong> (chrom na +VI stopniu utlenienia). Równanie reakcji CrO₃ z nadmiarem NaOH(aq): <strong>CrO₃(s) + 2 OH⁻(aq) → CrO₄²⁻(aq) + H₂O(l)</strong>.",
            rubricChecklist: [
              "poprawnie wskazano Cr₂O₃ jako tlenek amfoteryczny oraz CrO₃ jako tlenek kwasowy",
              "zapisano w formie jonowej skróconej reakcję CrO₃ z jonami OH⁻ z powstaniem jonów chromianowych(VI) CrO₄²⁻ i H₂O",
              "zachowano poprawny bilans atomów i ładunku (−2 po obu stronach)",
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
